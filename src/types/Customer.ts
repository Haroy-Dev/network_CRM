export interface Product {
  id: string;
  productType: '인터넷' | '전화' | 'TV' | '부가상품';
  productOption?: string; // 인터넷의 경우에만 (1G, 500Mb, 100Mb)
  contractPeriod: '3년' | '5년';
  reference: string;
}

export interface Customer {
  id: string;
  // 고객정보
  name: string;
  type: '개인' | '개인사업자' | '법인사업자';
  registrationNumber: string; // 주민등록번호 or 사업자번호
  phone: string;
  email: string;
  
  // 납부정보
  paymentMethod: '계좌이체' | '카드';
  paymentDetails: string;
  
  // 상품정보 (배열로 변경)
  products: Product[];
  
  // 상태정보
  status: '접수완료' | '개통' | '취소' | '해지';
  
  // 기타사항
  otherContent: string;
  
  // 등록자 정보
  createdBy?: string; // 등록한 사용자 ID
  createdByName?: string; // 등록한 사용자 이름
  
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomerFormData {
  name: string;
  type: '개인' | '개인사업자' | '법인사업자';
  registrationNumber: string;
  phone: string;
  email: string;
  paymentMethod: '계좌이체' | '카드';
  paymentDetails: string;
  products: Product[];
  status: '접수완료' | '개통' | '취소' | '해지';
  otherContent: string;
}
