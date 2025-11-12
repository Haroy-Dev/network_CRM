# 데이터베이스 관리 가이드

## 📊 현재 상황

현재 프로젝트는 **로컬 스토리지(localStorage)**를 사용하여 데이터를 저장하고 있습니다.

### 문제점
- ❌ 각 사용자의 브라우저에만 데이터 저장 (공유 불가)
- ❌ 브라우저 캐시 삭제 시 데이터 손실
- ❌ 여러 사용자가 동일한 데이터를 볼 수 없음
- ❌ 실제 프로덕션 환경에 부적합

---

## 🎯 추천 솔루션

### 1. **Supabase** (가장 추천 ⭐)

**장점:**
- ✅ 무료 플랜 제공 (월 500MB DB, 2GB 대역폭)
- ✅ PostgreSQL 데이터베이스 (강력하고 안정적)
- ✅ 실시간 동기화 지원
- ✅ 인증 시스템 내장
- ✅ REST API 자동 생성
- ✅ Vercel과 완벽 호환
- ✅ 한국어 문서 및 커뮤니티 지원

**단점:**
- 초기 설정이 약간 필요함

**가격:** 무료 플랜으로 시작 가능

---

### 2. **Firebase (Firestore)**

**장점:**
- ✅ Google 제공 (안정적)
- ✅ 실시간 동기화
- ✅ 인증 시스템 내장
- ✅ 무료 플랜 제공

**단점:**
- NoSQL (쿼리가 제한적)
- 비용이 데이터 사용량에 따라 증가

**가격:** 무료 플랜 (제한적)

---

### 3. **MongoDB Atlas**

**장점:**
- ✅ 무료 플랜 제공
- ✅ NoSQL (유연한 스키마)
- ✅ 클라우드 호스팅

**단점:**
- 백엔드 API를 별도로 구축해야 함
- 초기 설정이 복잡함

**가격:** 무료 플랜 (512MB)

---

### 4. **PlanetScale** (MySQL)

**장점:**
- ✅ MySQL 호환
- ✅ 무료 플랜 제공
- ✅ 브랜칭 기능 (데이터베이스 버전 관리)

**단점:**
- 초기 설정이 필요함

**가격:** 무료 플랜 (5GB)

---

## 🚀 Supabase로 마이그레이션하기 (추천)

### 1단계: Supabase 프로젝트 생성

1. [supabase.com](https://supabase.com) 접속
2. GitHub 계정으로 가입/로그인
3. "New Project" 클릭
4. 프로젝트 정보 입력:
   - **Name**: `mangbboong-crm` (원하는 이름)
   - **Database Password**: 강력한 비밀번호 설정 (저장해두세요!)
   - **Region**: `Northeast Asia (Seoul)` 선택 (한국 서버)
5. "Create new project" 클릭
6. 약 2분 대기 (DB 생성 중)

### 2단계: 데이터베이스 스키마 생성

Supabase 대시보드에서 SQL Editor로 이동하여 다음 SQL 실행:

```sql
-- 사용자 테이블
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  department TEXT,
  role TEXT NOT NULL CHECK (role IN ('어드민', '일반')),
  email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 고객 테이블
CREATE TABLE customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('개인', '개인사업자', '법인사업자')),
  registration_number TEXT,
  phone TEXT,
  email TEXT,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('계좌이체', '카드')),
  payment_details TEXT,
  status TEXT NOT NULL CHECK (status IN ('접수완료', '개통', '취소', '해지')),
  other_content TEXT,
  created_by TEXT,
  created_by_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 상품 테이블 (고객과 1:N 관계)
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  product_type TEXT NOT NULL CHECK (product_type IN ('인터넷', '전화', 'TV', '부가상품')),
  product_option TEXT,
  contract_period TEXT NOT NULL CHECK (contract_period IN ('3년', '5년')),
  reference TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 인덱스 생성 (검색 성능 향상)
CREATE INDEX idx_customers_name ON customers(name);
CREATE INDEX idx_customers_phone ON customers(phone);
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_products_customer_id ON products(customer_id);
```

### 3단계: Row Level Security (RLS) 설정

보안을 위해 RLS 활성화:

```sql
-- RLS 활성화
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 정책 생성 (모든 사용자가 읽기/쓰기 가능 - 나중에 수정 가능)
CREATE POLICY "Users are viewable by everyone" ON users FOR SELECT USING (true);
CREATE POLICY "Users are insertable by everyone" ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Users are updatable by everyone" ON users FOR UPDATE USING (true);
CREATE POLICY "Users are deletable by everyone" ON users FOR DELETE USING (true);

CREATE POLICY "Customers are viewable by everyone" ON customers FOR SELECT USING (true);
CREATE POLICY "Customers are insertable by everyone" ON customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Customers are updatable by everyone" ON customers FOR UPDATE USING (true);
CREATE POLICY "Customers are deletable by everyone" ON customers FOR DELETE USING (true);

CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);
CREATE POLICY "Products are insertable by everyone" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Products are updatable by everyone" ON products FOR UPDATE USING (true);
CREATE POLICY "Products are deletable by everyone" ON products FOR DELETE USING (true);
```

### 4단계: API 키 확인

1. Supabase 대시보드 → Settings → API
2. 다음 정보 복사:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 5단계: 프로젝트에 Supabase 클라이언트 추가

```bash
npm install @supabase/supabase-js
```

### 6단계: 환경 변수 설정

`.env.local` 파일 생성:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

`.gitignore`에 추가 확인:

```
.env.local
```

### 7단계: Supabase 클라이언트 생성

`src/lib/supabase.ts` 파일 생성:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### 8단계: Context 수정

`CustomerContext.tsx`와 `UserContext.tsx`를 수정하여 Supabase를 사용하도록 변경합니다.

---

## 📝 간단한 마이그레이션 예시

### CustomerContext 수정 예시

```typescript
import { supabase } from '../lib/supabase';

// 고객 목록 불러오기
useEffect(() => {
  const loadCustomers = async () => {
    const { data: customers, error } = await supabase
      .from('customers')
      .select('*, products(*)')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error loading customers:', error);
      return;
    }
    
    // products 배열로 변환
    const formattedCustomers = customers.map(customer => ({
      ...customer,
      products: customer.products || [],
      createdAt: new Date(customer.created_at),
      updatedAt: new Date(customer.updated_at),
    }));
    
    dispatch({ type: 'LOAD_CUSTOMERS', payload: formattedCustomers });
  };
  
  loadCustomers();
}, []);

// 고객 추가
const addCustomer = async (customerData: CustomerFormData, createdBy: string, createdByName: string) => {
  const customerId = state.nextCustomerId.toString().padStart(8, '0');
  
  // 고객 정보 저장
  const { data: customer, error: customerError } = await supabase
    .from('customers')
    .insert({
      id: customerId,
      ...customerData,
      created_by: createdBy,
      created_by_name: createdByName,
    })
    .select()
    .single();
  
  if (customerError) {
    console.error('Error adding customer:', customerError);
    return;
  }
  
  // 상품 정보 저장
  if (customerData.products && customerData.products.length > 0) {
    const productsToInsert = customerData.products.map(product => ({
      id: `${Date.now()}-${Math.random()}`,
      customer_id: customerId,
      product_type: product.productType,
      product_option: product.productOption,
      contract_period: product.contractPeriod,
      reference: product.reference,
    }));
    
    const { error: productsError } = await supabase
      .from('products')
      .insert(productsToInsert);
    
    if (productsError) {
      console.error('Error adding products:', productsError);
    }
  }
  
  // 로컬 상태 업데이트
  const newCustomer: Customer = {
    id: customerId,
    ...customerData,
    createdBy,
    createdByName,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  dispatch({ type: 'ADD_CUSTOMER', payload: newCustomer });
};
```

---

## 🔄 단계별 마이그레이션 전략

### Phase 1: 준비 단계
1. Supabase 프로젝트 생성
2. 데이터베이스 스키마 생성
3. 테스트 데이터 입력

### Phase 2: 점진적 마이그레이션
1. Supabase 클라이언트 추가
2. Context에 Supabase 연동 (localStorage와 병행)
3. 점진적으로 localStorage 제거

### Phase 3: 완전 전환
1. 모든 localStorage 코드 제거
2. Supabase만 사용
3. 테스트 및 배포

---

## 💡 다른 옵션들

### Firebase Firestore 사용 시

```typescript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  // ...
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

### MongoDB Atlas 사용 시

백엔드 API를 별도로 구축해야 합니다 (Node.js + Express 등).

---

## ✅ 체크리스트

- [ ] 데이터베이스 서비스 선택 (Supabase 추천)
- [ ] 프로젝트 생성 및 설정
- [ ] 데이터베이스 스키마 생성
- [ ] API 키 확인 및 환경 변수 설정
- [ ] Supabase 클라이언트 설치 및 설정
- [ ] Context 파일 수정 (localStorage → DB)
- [ ] 테스트 데이터로 검증
- [ ] 기존 데이터 마이그레이션 (필요 시)
- [ ] 배포 환경 변수 설정
- [ ] 프로덕션 테스트

---

## 🆘 문제 해결

### 환경 변수가 인식되지 않을 때
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- 변수명이 `VITE_`로 시작하는지 확인
- 개발 서버 재시작

### RLS 정책 오류
- Supabase 대시보드 → Authentication → Policies 확인
- 필요시 정책 수정

### 데이터 타입 오류
- Date 객체는 ISO 문자열로 변환하여 저장
- 불러올 때 다시 Date 객체로 변환

---

## 📚 참고 자료

- [Supabase 공식 문서](https://supabase.com/docs)
- [Supabase JavaScript 클라이언트](https://supabase.com/docs/reference/javascript/introduction)
- [Supabase 한국어 커뮤니티](https://github.com/supabase-community/supabase-kr)

---

## 🎯 다음 단계

1. **Supabase 프로젝트 생성** (5분)
2. **스키마 생성** (10분)
3. **코드 마이그레이션** (1-2시간)
4. **테스트 및 배포** (30분)

자세한 마이그레이션 코드는 필요하시면 알려주세요!

