import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CustomerFormData, Product } from '../types/Customer';
import { useCustomers } from '../context/CustomerContext';
import { formatPhoneNumber, formatResidentNumber, formatBusinessNumber } from '../utils/formatUtils';
import { ArrowLeft, User, Mail, Phone, CreditCard, Package, FileText, Info, Plus, Trash2, Copy } from 'lucide-react';

export function CustomerEditPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { state, updateCustomer } = useCustomers();
  const [formData, setFormData] = useState<CustomerFormData>({
    name: '',
    type: '개인',
    registrationNumber: '',
    phone: '',
    email: '',
    paymentMethod: '계좌이체',
    paymentDetails: '',
    products: [],
    status: '접수완료',
    otherContent: '',
  });

  const [errors, setErrors] = useState<Partial<CustomerFormData>>({});

  useEffect(() => {
    if (id) {
      const customer = state.customers.find(c => c.id === id);
      if (customer) {
        setFormData({
          name: customer.name,
          type: customer.type,
          registrationNumber: customer.registrationNumber,
          phone: customer.phone,
          email: customer.email,
          paymentMethod: customer.paymentMethod,
          paymentDetails: customer.paymentDetails,
          products: customer.products || [],
          status: customer.status,
          otherContent: customer.otherContent,
        });
      }
    }
  }, [id, state.customers]);

  const validateForm = (): boolean => {
    const newErrors: Partial<CustomerFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = '고객명을 입력해주세요.';
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '올바른 이메일 형식을 입력해주세요.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    if (id) {
      setIsSubmitting(true);
      try {
        await updateCustomer(id, formData);
        navigate('/');
      } catch (error) {
        console.error('Error updating customer:', error);
        alert('고객 정보 수정 중 오류가 발생했습니다. 다시 시도해주세요.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (field: keyof CustomerFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    let value = e.target.value;
    
    // 포맷팅 적용
    if (field === 'phone') {
      value = formatPhoneNumber(value);
    } else if (field === 'registrationNumber') {
      if (formData.type === '개인') {
        value = formatResidentNumber(value);
      } else {
        value = formatBusinessNumber(value);
      }
    }
    
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      productType: '인터넷',
      productOption: '',
      contractPeriod: '3년',
      reference: '',
    };
    setFormData(prev => ({
      ...prev,
      products: [...prev.products, newProduct]
    }));
  };

  const removeProduct = (productId: string) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.filter(p => p.id !== productId)
    }));
  };

  const updateProduct = (productId: string, field: keyof Product, value: string) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.map(p => 
        p.id === productId ? { ...p, [field]: value } : p
      )
    }));
  };

  const copyProduct = (productId: string) => {
    const productToCopy = formData.products.find(p => p.id === productId);
    if (productToCopy) {
      const copiedProduct: Product = {
        id: Date.now().toString(),
        productType: productToCopy.productType,
        productOption: productToCopy.productOption,
        contractPeriod: productToCopy.contractPeriod,
        reference: productToCopy.reference,
      };
      setFormData(prev => ({
        ...prev,
        products: [...prev.products, copiedProduct]
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* 헤더 */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={20} />
              목록으로 돌아가기
            </button>
            <h1 className="text-2xl font-bold text-gray-900">고객 정보 수정</h1>
          </div>

          {/* 폼 */}
          <div className="bg-white rounded-lg shadow-sm border">
            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              {/* 고객정보 섹션 */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 border-b pb-3">고객정보</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <User size={16} />
                      고객명 *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={handleChange('name')}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="고객명을 입력하세요"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      종류
                    </label>
                    <div className="flex gap-6">
                      {(['개인', '개인사업자', '법인사업자'] as const).map((type) => (
                        <label key={type} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="type"
                            value={type}
                            checked={formData.type === type}
                            onChange={(e) => {
                              const newType = e.target.value as any;
                              setFormData(prev => {
                                // 타입 변경 시 등록번호 포맷팅 재적용
                                let registrationNumber = prev.registrationNumber.replace(/[^\d]/g, '');
                                if (newType === '개인') {
                                  registrationNumber = formatResidentNumber(registrationNumber);
                                } else {
                                  registrationNumber = formatBusinessNumber(registrationNumber);
                                }
                                return { ...prev, type: newType, registrationNumber };
                              });
                            }}
                            className="text-blue-600"
                          />
                          <span className="text-sm">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    {formData.type === '개인' ? '주민등록번호' : '사업자번호'}
                  </label>
                  <input
                    type="text"
                    value={formData.registrationNumber}
                    onChange={handleChange('registrationNumber')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={formData.type === '개인' ? '123456-1234567' : '123-45-67890'}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Phone size={16} />
                      전화번호
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange('phone')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="010-1234-5678"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Mail size={16} />
                      이메일
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={handleChange('email')}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="example@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>
              </div>

              {/* 납부정보 섹션 */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 border-b pb-3">납부정보</h3>
                
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                    <CreditCard size={16} />
                    납부정보
                  </label>
                  <div className="flex gap-6">
                    {(['계좌이체', '카드'] as const).map((method) => (
                      <label key={method} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={formData.paymentMethod === method}
                          onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value as any }))}
                          className="text-blue-600"
                        />
                        <span className="text-sm">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    납부상세
                  </label>
                  <input
                    type="text"
                    value={formData.paymentDetails}
                    onChange={handleChange('paymentDetails')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="계좌번호 또는 카드번호를 입력하세요"
                  />
                </div>
              </div>

              {/* 상품정보 섹션 */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-900 border-b pb-3">상품정보</h3>
                  <button
                    type="button"
                    onClick={addProduct}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Plus size={16} />
                    상품 추가
                  </button>
                </div>
                
                {formData.products.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Package size={48} className="mx-auto mb-4 text-gray-300" />
                    <p>등록된 상품이 없습니다.</p>
                    <p className="text-sm">상품 추가 버튼을 클릭하여 상품을 등록하세요.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {formData.products.map((product, index) => (
                      <div key={product.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-gray-900">상품 {index + 1}</h4>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => copyProduct(product.id)}
                              className="p-1 text-blue-500 hover:text-blue-700 transition-colors"
                              title="상품 복사"
                            >
                              <Copy size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeProduct(product.id)}
                              className="p-1 text-red-500 hover:text-red-700 transition-colors"
                              title="상품 삭제"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                              <Package size={16} />
                              상품 선택
                            </label>
                            <select
                              value={product.productType}
                              onChange={(e) => updateProduct(product.id, 'productType', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="인터넷">인터넷</option>
                              <option value="전화">전화</option>
                              <option value="TV">TV</option>
                              <option value="부가상품">부가상품</option>
                            </select>
                          </div>

                          {product.productType === '인터넷' && (
                            <div>
                              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                                상품 옵션
                              </label>
                              <select
                                value={product.productOption || ''}
                                onChange={(e) => updateProduct(product.id, 'productOption', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="">옵션을 선택하세요</option>
                                <option value="1G">1G</option>
                                <option value="500Mb">500Mb</option>
                                <option value="100Mb">100Mb</option>
                              </select>
                            </div>
                          )}

                          <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                              약정 선택
                            </label>
                            <select
                              value={product.contractPeriod}
                              onChange={(e) => updateProduct(product.id, 'contractPeriod', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="3년">3년</option>
                              <option value="5년">5년</option>
                            </select>
                          </div>
                        </div>

                        <div className="mt-4">
                          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <FileText size={16} />
                            참고
                          </label>
                          <textarea
                            value={product.reference}
                            onChange={(e) => updateProduct(product.id, 'reference', e.target.value)}
                            rows={2}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="상품별 참고사항을 입력하세요"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 상태정보 섹션 */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 border-b pb-3">상태정보</h3>
                
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    고객 상태
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as any }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="접수완료">접수완료</option>
                    <option value="개통">개통</option>
                    <option value="취소">취소</option>
                    <option value="해지">해지</option>
                  </select>
                </div>
              </div>

              {/* 기타사항 섹션 */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 border-b pb-3">기타사항</h3>
                
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Info size={16} />
                    기타 내용
                  </label>
                  <textarea
                    value={formData.otherContent}
                    onChange={handleChange('otherContent')}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="기타 내용을 입력하세요"
                  />
                </div>
              </div>

              {/* 버튼 */}
              <div className="flex gap-4 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="flex-1 px-6 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '수정 중...' : '수정 완료'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
