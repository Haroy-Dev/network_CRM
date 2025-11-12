import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Customer } from '../types/Customer';
import { useCustomers } from '../context/CustomerContext';
import { useAuth } from '../context/AuthContext';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  User, 
  Mail, 
  Phone, 
  CreditCard,
  Package,
  Calendar,
  FileText,
  Info,
  LogOut,
  Users
} from 'lucide-react';

export function CustomerList() {
  const navigate = useNavigate();
  const { getFilteredCustomers, deleteCustomer, setSearchTerm, state } = useCustomers();
  const { user, logout, isAdmin } = useAuth();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const customers = getFilteredCustomers();

  const handleEdit = (customer: Customer) => {
    navigate(`/customer/edit/${customer.id}`);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteCustomer(id);
      setDeleteConfirm(null);
    } catch (error) {
      console.error('Error deleting customer:', error);
      alert('고객 삭제 중 오류가 발생했습니다. 다시 시도해주세요.');
      setDeleteConfirm(null);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  };

  const handleNewCustomer = () => {
    navigate('/customer/new');
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">고객 관리</h1>
          <p className="text-gray-600">총 {customers.length}명의 고객</p>
        </div>
        <div className="flex items-center gap-3">
          {user && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User size={16} />
              <span>{user.name}</span>
            </div>
          )}
          {isAdmin && (
            <button
              onClick={() => navigate('/users')}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              title="사용자 관리"
            >
              <Users size={20} />
              <span className="hidden sm:inline">사용자 관리</span>
            </button>
          )}
          <button
            onClick={handleNewCustomer}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            새 고객 등록
          </button>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            title="로그아웃"
          >
            <LogOut size={20} />
            <span className="hidden sm:inline">로그아웃</span>
          </button>
        </div>
      </div>

      {/* 검색 */}
        <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="고객명, ID, 이메일, 전화번호, 등록번호, 상품, 상태, 등록자로 검색..."
          value={state.searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* 고객 목록 */}
      {customers.length === 0 ? (
        <div className="text-center py-12">
          <User className="mx-auto text-gray-400 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {state.searchTerm ? '검색 결과가 없습니다' : '등록된 고객이 없습니다'}
          </h3>
          <p className="text-gray-500 mb-6">
            {state.searchTerm ? '다른 검색어를 시도해보세요' : '새 고객을 등록해보세요'}
          </p>
          {!state.searchTerm && (
            <button
              onClick={handleNewCustomer}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={20} />
              첫 고객 등록하기
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          {/* 테이블 헤더 */}
          <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
            <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-700">
              <div className="col-span-1">ID</div>
              <div className="col-span-2">고객명</div>
              <div className="col-span-2">상품</div>
              <div className="col-span-1">약정</div>
              <div className="col-span-1">개통상태</div>
              <div className="col-span-2">생성일</div>
              <div className="col-span-2">연락처</div>
              <div className="col-span-1">관리</div>
            </div>
          </div>
          
          {/* 테이블 바디 */}
          <div className="divide-y divide-gray-200">
            {customers.map((customer) => (
              <div key={customer.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="grid grid-cols-12 gap-4 items-center text-sm">
                  <div className="col-span-1">
                    <span className="font-mono text-gray-600">{customer.id}</span>
                  </div>
                  
                  <div className="col-span-2">
                    <div className="font-medium text-gray-900">{customer.name}</div>
                    <div className="text-xs text-gray-500">{customer.type}</div>
                  </div>
                  
                  <div className="col-span-2">
                    {customer.products && customer.products.length > 0 ? (
                      <div className="space-y-1">
                        {customer.products.map((product, index) => (
                          <div key={product.id} className="text-gray-600">
                            <div className="text-sm">{product.productType}</div>
                            {product.productOption && (
                              <div className="text-xs text-gray-500">({product.productOption})</div>
                            )}
                            {index < customer.products.length - 1 && (
                              <div className="text-xs text-gray-400">, </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-gray-400 text-sm">상품 없음</div>
                    )}
                  </div>
                  
                  <div className="col-span-1">
                    {customer.products && customer.products.length > 0 ? (
                      <div className="space-y-1">
                        {customer.products.map((product, index) => (
                          <div key={product.id} className="text-gray-600 text-sm">
                            {product.contractPeriod}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-gray-400 text-sm">-</div>
                    )}
                  </div>
                  
                  <div className="col-span-1">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      customer.status === '접수완료' ? 'bg-blue-100 text-blue-800' :
                      customer.status === '개통' ? 'bg-green-100 text-green-800' :
                      customer.status === '취소' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {customer.status}
                    </span>
                  </div>
                  
                  <div className="col-span-2">
                    <div className="text-gray-600 text-sm">{formatDate(customer.createdAt)}</div>
                    {customer.createdByName && (
                      <div className="text-xs text-gray-500 mt-1">
                        등록자: {customer.createdByName}
                      </div>
                    )}
                  </div>
                  
                  <div className="col-span-2">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Phone size={12} />
                      <span className="text-xs">{customer.phone}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Mail size={12} />
                      <span className="text-xs">{customer.email}</span>
                    </div>
                  </div>
                  
                  <div className="col-span-1">
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleEdit(customer)}
                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                        title="수정"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(customer.id)}
                        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                        title="삭제"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 삭제 확인 모달 */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">고객 삭제</h3>
              <p className="text-gray-600 mb-6">
                이 고객을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  삭제
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
