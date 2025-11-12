# 고객관리 시스템

간단하고 직관적인 고객관리 프로그램입니다. React, TypeScript, Tailwind CSS를 사용하여 구축되었습니다.

## 주요 기능

- ✅ **고객 관리**: 고객 등록, 수정, 삭제, 검색
- ✅ **상품 관리**: 한 고객에 여러 상품 등록 가능
- ✅ **상태 관리**: 접수완료, 개통, 취소, 해지 상태 관리
- ✅ **사용자 관리**: 어드민 권한으로 계정 생성/삭제
- ✅ **로그인 시스템**: 사용자 인증 및 권한 관리
- ✅ **자동 로그인**: 24시간 자동 로그인 유지
- ✅ **자동 포맷팅**: 전화번호, 주민등록번호, 사업자등록번호 자동 하이픈 입력
- ✅ **등록자 추적**: 고객 등록 시 등록자 정보 자동 기록
- ✅ **반응형 디자인**: 모바일과 데스크톱에서 모두 최적화된 UI

## 기술 스택

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Routing**: React Router
- **State Management**: React Context API + useReducer
- **Database**: Supabase (PostgreSQL)

## 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. Supabase 설정

1. [Supabase 프로젝트 생성](https://supabase.com)
2. 데이터베이스 스키마 생성 (자세한 내용은 `SUPABASE_SETUP.md` 참고)
3. 환경 변수 설정:
   - 프로젝트 루트에 `.env.local` 파일 생성
   - 다음 내용 추가:
     ```env
     VITE_SUPABASE_URL=https://your-project.supabase.co
     VITE_SUPABASE_ANON_KEY=your-anon-key-here
     ```

### 3. 개발 서버 실행
```bash
npm run dev
```

### 4. 빌드
```bash
npm run build
```

### 5. 미리보기
```bash
npm run preview
```

## 데이터베이스 설정

이 프로젝트는 **Supabase**를 데이터베이스로 사용합니다.

### Supabase 설정 가이드

자세한 설정 방법은 **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** 파일을 참고하세요.

### 주요 단계

1. Supabase 프로젝트 생성
2. 데이터베이스 스키마 생성 (SQL 실행)
3. RLS 정책 설정
4. API 키 확인 및 환경 변수 설정
5. 배포 시 환경 변수 설정

## 웹 호스팅 배포

### 빠른 배포 (Vercel 추천)

1. **GitHub에 코드 업로드**
   ```bash
   git init
   git add .
   git commit -m "Ready for deployment"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Vercel에 배포**
   - [vercel.com](https://vercel.com) 접속
   - GitHub 계정으로 로그인
   - "Add New Project" → 저장소 선택
   - 자동으로 설정 감지됨 (Vite)
   - "Deploy" 클릭
   - 약 1-2분 후 배포 완료!

자세한 배포 가이드는 [QUICK_DEPLOY.md](./QUICK_DEPLOY.md)를 참고하세요.

### 다른 배포 옵션

- **Netlify**: [netlify.com](https://netlify.com) - `netlify.toml` 파일 포함됨
- **GitHub Pages**: `.github/workflows` 설정 필요

### 커스텀 도메인 연결

배포 후 커스텀 도메인을 연결할 수 있습니다:

1. **도메인 구매**: Namecheap, Google Domains 등에서 구매
2. **Vercel/Netlify에 도메인 추가**: 대시보드에서 도메인 설정
3. **DNS 설정**: 도메인 등록업체에서 DNS 레코드 추가
4. **자동 SSL**: HTTPS 인증서 자동 발급

자세한 가이드는 [DOMAIN_SETUP.md](./DOMAIN_SETUP.md)를 참고하세요.

## 프로젝트 구조

```
src/
├── components/          # React 컴포넌트
│   ├── CustomerList.tsx    # 고객 목록 및 검색
│   ├── ProtectedRoute.tsx  # 인증 보호 라우트
│   └── AdminRoute.tsx      # 어드민 전용 라우트
├── context/            # React Context
│   ├── CustomerContext.tsx # 고객 데이터 관리
│   ├── AuthContext.tsx     # 인증 관리
│   └── UserContext.tsx    # 사용자 관리
├── pages/              # 페이지 컴포넌트
│   ├── CustomerFormPage.tsx  # 고객 등록 페이지
│   ├── CustomerEditPage.tsx  # 고객 수정 페이지
│   ├── UserManagementPage.tsx # 사용자 관리 페이지
│   └── LoginPage.tsx         # 로그인 페이지
├── types/              # TypeScript 타입 정의
│   ├── Customer.ts         # 고객 관련 타입
│   └── User.ts            # 사용자 관련 타입
├── utils/              # 유틸리티 함수
│   └── formatUtils.ts     # 포맷팅 함수
├── App.tsx             # 메인 앱 컴포넌트
└── main.tsx           # 앱 진입점
```

## 사용법

### 로그인
- 기본 계정: `admin` / `admin123` (어드민)
- 일반 계정: `user` / `user123` (일반 사용자)

### 고객 관리
1. **고객 등록**: "새 고객 등록" 버튼 클릭 → 정보 입력 → 등록
2. **고객 검색**: 검색창에 고객명, ID, 이메일, 전화번호, 등록번호, 상품, 상태, 등록자로 검색
3. **고객 수정**: 고객 목록에서 수정 버튼 클릭 → 정보 수정 → 저장
4. **고객 삭제**: 고객 목록에서 삭제 버튼 클릭 → 확인

### 상품 관리
- 고객 등록/수정 시 "상품 추가" 버튼으로 여러 상품 등록 가능
- 각 상품마다 독립적인 옵션, 약정, 참고사항 설정

### 사용자 관리 (어드민만)
- 어드민으로 로그인하면 "사용자 관리" 메뉴 표시
- 계정 생성, 삭제 가능

## 특징

- **직관적인 UI**: 깔끔하고 사용하기 쉬운 인터페이스
- **실시간 검색**: 타이핑과 동시에 결과가 필터링됩니다
- **반응형 디자인**: 모든 디바이스에서 최적화된 경험
- **타입 안전성**: TypeScript로 개발하여 런타임 오류를 방지
- **모던한 스택**: 최신 React와 개발 도구를 사용

## 라이선스

MIT License
