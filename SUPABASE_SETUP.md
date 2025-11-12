# Supabase 설정 가이드

## 1단계: Supabase 프로젝트 생성

1. [supabase.com](https://supabase.com) 접속
2. GitHub 계정으로 가입/로그인
3. "New Project" 클릭
4. 프로젝트 정보 입력:
   - **Name**: `mangbboong-crm` (원하는 이름)
   - **Database Password**: 강력한 비밀번호 설정 (저장해두세요!)
   - **Region**: `Northeast Asia (Seoul)` 선택 (한국 서버)
5. "Create new project" 클릭
6. 약 2분 대기 (DB 생성 중)

## 2단계: 데이터베이스 스키마 생성

Supabase 대시보드에서 **SQL Editor**로 이동하여 다음 SQL을 실행하세요:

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

## 3단계: Row Level Security (RLS) 설정

보안을 위해 RLS를 활성화하고 정책을 생성합니다:

```sql
-- RLS 활성화
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 정책 생성 (모든 사용자가 읽기/쓰기 가능)
-- ⚠️ 프로덕션 환경에서는 더 엄격한 정책을 설정하세요!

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

## 4단계: API 키 확인

1. Supabase 대시보드 → **Settings** → **API**
2. 다음 정보를 복사하세요:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## 5단계: 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

⚠️ **중요**: `.env.local` 파일은 `.gitignore`에 포함되어 있어 Git에 커밋되지 않습니다.

## 6단계: 개발 서버 재시작

환경 변수를 추가한 후 개발 서버를 재시작하세요:

```bash
npm run dev
```

## 7단계: 테스트

1. 애플리케이션 실행
2. 기본 계정으로 로그인:
   - 사용자명: `admin` / 비밀번호: `admin123`
   - 사용자명: `user` / 비밀번호: `user123`
3. 고객 등록/수정/삭제 테스트
4. Supabase 대시보드 → **Table Editor**에서 데이터 확인

## 배포 시 환경 변수 설정

### Vercel 배포 시

1. Vercel 대시보드 → 프로젝트 선택
2. **Settings** → **Environment Variables**
3. 다음 변수 추가:
   - `VITE_SUPABASE_URL`: Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY`: Supabase anon key
4. **Redeploy** 클릭

### Netlify 배포 시

1. Netlify 대시보드 → 프로젝트 선택
2. **Site settings** → **Environment variables**
3. 다음 변수 추가:
   - `VITE_SUPABASE_URL`: Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY`: Supabase anon key
4. **Deploys** → **Trigger deploy** → **Clear cache and deploy site**

## 문제 해결

### 환경 변수가 인식되지 않을 때
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- 변수명이 `VITE_`로 시작하는지 확인
- 개발 서버 재시작

### RLS 정책 오류
- Supabase 대시보드 → **Authentication** → **Policies** 확인
- 필요시 정책 수정

### 데이터 타입 오류
- Date 객체는 ISO 문자열로 변환하여 저장
- 불러올 때 다시 Date 객체로 변환

### 테이블이 보이지 않을 때
- Supabase 대시보드 → **Table Editor** 확인
- SQL Editor에서 테이블 생성 쿼리가 성공했는지 확인

## 다음 단계

- [ ] Supabase 프로젝트 생성 완료
- [ ] 데이터베이스 스키마 생성 완료
- [ ] RLS 정책 설정 완료
- [ ] API 키 확인 및 환경 변수 설정 완료
- [ ] 로컬에서 테스트 완료
- [ ] 배포 환경 변수 설정 완료

