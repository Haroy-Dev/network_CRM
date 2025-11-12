import React, { createContext, useContext, useReducer, ReactNode, useEffect, useState } from 'react';
import { Customer, CustomerFormData, Product } from '../types/Customer';
import { supabase } from '../lib/supabase';

interface CustomerState {
  customers: Customer[];
  searchTerm: string;
  nextCustomerId: number;
}

type CustomerAction =
  | { type: 'ADD_CUSTOMER'; payload: Customer }
  | { type: 'UPDATE_CUSTOMER'; payload: Customer }
  | { type: 'DELETE_CUSTOMER'; payload: string }
  | { type: 'SET_SEARCH_TERM'; payload: string }
  | { type: 'LOAD_CUSTOMERS'; payload: Customer[] }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: CustomerState = {
  customers: [],
  searchTerm: '',
  nextCustomerId: 1, // 8자리 숫자 시작 (00000001)
};

function customerReducer(state: CustomerState, action: CustomerAction): CustomerState {
  switch (action.type) {
    case 'ADD_CUSTOMER':
      return {
        ...state,
        customers: [...state.customers, action.payload],
        nextCustomerId: state.nextCustomerId + 1,
      };
    case 'UPDATE_CUSTOMER':
      return {
        ...state,
        customers: state.customers.map(customer =>
          customer.id === action.payload.id ? action.payload : customer
        ),
      };
    case 'DELETE_CUSTOMER':
      return {
        ...state,
        customers: state.customers.filter(customer => customer.id !== action.payload),
      };
    case 'SET_SEARCH_TERM':
      return {
        ...state,
        searchTerm: action.payload,
      };
    case 'LOAD_CUSTOMERS':
      // nextCustomerId 계산 (가장 큰 ID + 1)
      const maxId = action.payload.length > 0
        ? Math.max(...action.payload.map(c => parseInt(c.id, 10) || 0))
        : 0;
      return {
        ...state,
        customers: action.payload,
        nextCustomerId: maxId + 1,
      };
    default:
      return state;
  }
}

interface CustomerContextType {
  state: CustomerState;
  addCustomer: (customerData: CustomerFormData, createdBy: string, createdByName: string) => Promise<void>;
  updateCustomer: (id: string, customerData: CustomerFormData) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;
  setSearchTerm: (term: string) => void;
  getFilteredCustomers: () => Customer[];
  isLoading: boolean;
}

const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

// DB 스키마 변환 헬퍼 함수
function dbToCustomer(dbCustomer: any, products: any[]): Customer {
  return {
    id: dbCustomer.id,
    name: dbCustomer.name,
    type: dbCustomer.type,
    registrationNumber: dbCustomer.registration_number || '',
    phone: dbCustomer.phone || '',
    email: dbCustomer.email || '',
    paymentMethod: dbCustomer.payment_method,
    paymentDetails: dbCustomer.payment_details || '',
    products: products.map((p: any) => ({
      id: p.id,
      productType: p.product_type,
      productOption: p.product_option || undefined,
      contractPeriod: p.contract_period,
      reference: p.reference || '',
    })),
    status: dbCustomer.status,
    otherContent: dbCustomer.other_content || '',
    createdBy: dbCustomer.created_by || '',
    createdByName: dbCustomer.created_by_name || '',
    createdAt: new Date(dbCustomer.created_at),
    updatedAt: new Date(dbCustomer.updated_at),
  };
}

export function CustomerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(customerReducer, initialState);
  const [isLoading, setIsLoading] = useState(true);

  // 초기 로드: Supabase에서 고객 데이터 불러오기
  useEffect(() => {
    const loadCustomers = async () => {
      try {
        setIsLoading(true);
        
        // 고객 데이터 가져오기
        const { data: customers, error: customersError } = await supabase
          .from('customers')
          .select('*')
          .order('created_at', { ascending: false });

        if (customersError) {
          console.error('Error loading customers:', customersError);
          setIsLoading(false);
          return;
        }

        if (!customers || customers.length === 0) {
          dispatch({ type: 'LOAD_CUSTOMERS', payload: [] });
          setIsLoading(false);
          return;
        }

        // 각 고객의 상품 데이터 가져오기
        const customersWithProducts = await Promise.all(
          customers.map(async (customer) => {
            const { data: products, error: productsError } = await supabase
              .from('products')
              .select('*')
              .eq('customer_id', customer.id)
              .order('created_at', { ascending: true });

            if (productsError) {
              console.error(`Error loading products for customer ${customer.id}:`, productsError);
              return dbToCustomer(customer, []);
            }

            return dbToCustomer(customer, products || []);
          })
        );

        dispatch({ type: 'LOAD_CUSTOMERS', payload: customersWithProducts });
      } catch (error) {
        console.error('Unexpected error loading customers:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCustomers();
  }, []);

  const addCustomer = async (customerData: CustomerFormData, createdBy: string, createdByName: string) => {
    try {
      const customerId = state.nextCustomerId.toString().padStart(8, '0');
      const now = new Date().toISOString();

      // 고객 정보 저장
      const { data: customer, error: customerError } = await supabase
        .from('customers')
        .insert({
          id: customerId,
          name: customerData.name,
          type: customerData.type,
          registration_number: customerData.registrationNumber,
          phone: customerData.phone,
          email: customerData.email,
          payment_method: customerData.paymentMethod,
          payment_details: customerData.paymentDetails,
          status: customerData.status,
          other_content: customerData.otherContent,
          created_by: createdBy,
          created_by_name: createdByName,
          created_at: now,
          updated_at: now,
        })
        .select()
        .single();

      if (customerError) {
        console.error('Error adding customer:', customerError);
        throw customerError;
      }

      // 상품 정보 저장
      if (customerData.products && customerData.products.length > 0) {
        const productsToInsert = customerData.products.map((product) => ({
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          customer_id: customerId,
          product_type: product.productType,
          product_option: product.productOption || null,
          contract_period: product.contractPeriod,
          reference: product.reference || '',
          created_at: now,
        }));

        const { error: productsError } = await supabase
          .from('products')
          .insert(productsToInsert);

        if (productsError) {
          console.error('Error adding products:', productsError);
          // 고객은 저장되었지만 상품 저장 실패 - 고객 삭제
          await supabase.from('customers').delete().eq('id', customerId);
          throw productsError;
        }
      }

      // 로컬 상태 업데이트
      const newCustomer: Customer = {
        id: customerId,
        ...customerData,
        createdBy,
        createdByName,
        createdAt: new Date(now),
        updatedAt: new Date(now),
      };
      dispatch({ type: 'ADD_CUSTOMER', payload: newCustomer });
    } catch (error) {
      console.error('Error in addCustomer:', error);
      throw error;
    }
  };

  const updateCustomer = async (id: string, customerData: CustomerFormData) => {
    try {
      const existingCustomer = state.customers.find(c => c.id === id);
      if (!existingCustomer) {
        throw new Error('Customer not found');
      }

      const now = new Date().toISOString();

      // 고객 정보 업데이트
      const { error: customerError } = await supabase
        .from('customers')
        .update({
          name: customerData.name,
          type: customerData.type,
          registration_number: customerData.registrationNumber,
          phone: customerData.phone,
          email: customerData.email,
          payment_method: customerData.paymentMethod,
          payment_details: customerData.paymentDetails,
          status: customerData.status,
          other_content: customerData.otherContent,
          updated_at: now,
        })
        .eq('id', id);

      if (customerError) {
        console.error('Error updating customer:', customerError);
        throw customerError;
      }

      // 기존 상품 삭제 후 새로 추가
      const { error: deleteProductsError } = await supabase
        .from('products')
        .delete()
        .eq('customer_id', id);

      if (deleteProductsError) {
        console.error('Error deleting old products:', deleteProductsError);
        throw deleteProductsError;
      }

      // 새 상품 정보 저장
      if (customerData.products && customerData.products.length > 0) {
        const productsToInsert = customerData.products.map((product) => ({
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          customer_id: id,
          product_type: product.productType,
          product_option: product.productOption || null,
          contract_period: product.contractPeriod,
          reference: product.reference || '',
          created_at: now,
        }));

        const { error: productsError } = await supabase
          .from('products')
          .insert(productsToInsert);

        if (productsError) {
          console.error('Error adding products:', productsError);
          throw productsError;
        }
      }

      // 로컬 상태 업데이트
      const updatedCustomer: Customer = {
        id,
        ...customerData,
        createdBy: existingCustomer.createdBy || '',
        createdByName: existingCustomer.createdByName || '',
        createdAt: existingCustomer.createdAt,
        updatedAt: new Date(now),
      };
      dispatch({ type: 'UPDATE_CUSTOMER', payload: updatedCustomer });
    } catch (error) {
      console.error('Error in updateCustomer:', error);
      throw error;
    }
  };

  const deleteCustomer = async (id: string) => {
    try {
      // Supabase에서 삭제 (CASCADE로 products도 자동 삭제됨)
      const { error } = await supabase
        .from('customers')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting customer:', error);
        throw error;
      }

      // 로컬 상태 업데이트
      dispatch({ type: 'DELETE_CUSTOMER', payload: id });
    } catch (error) {
      console.error('Error in deleteCustomer:', error);
      throw error;
    }
  };

  const setSearchTerm = (term: string) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: term });
  };

  const getFilteredCustomers = () => {
    if (!state.searchTerm) return state.customers;
    
    return state.customers.filter(customer => {
      const searchLower = state.searchTerm.toLowerCase();
      const matchesName = customer.name.toLowerCase().includes(searchLower);
      const matchesEmail = customer.email.toLowerCase().includes(searchLower);
      const matchesPhone = customer.phone.includes(state.searchTerm);
      const matchesRegistration = customer.registrationNumber.includes(state.searchTerm);
      const matchesId = customer.id.includes(state.searchTerm);
      const matchesStatus = customer.status.includes(state.searchTerm);
      const matchesCreatedBy = customer.createdByName?.toLowerCase().includes(searchLower) || false;
      const matchesProduct = customer.products?.some(product => 
        product.productType.toLowerCase().includes(searchLower) ||
        product.productOption?.toLowerCase().includes(searchLower)
      ) || false;
      
      return matchesName || matchesEmail || matchesPhone || matchesRegistration || 
             matchesId || matchesStatus || matchesCreatedBy || matchesProduct;
    });
  };

  return (
    <CustomerContext.Provider
      value={{
        state,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        setSearchTerm,
        getFilteredCustomers,
        isLoading,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomers() {
  const context = useContext(CustomerContext);
  if (context === undefined) {
    throw new Error('useCustomers must be used within a CustomerProvider');
  }
  return context;
}
