# 웹 호스팅 배포 가이드

이 프로젝트를 웹에 배포하는 방법을 안내합니다.

## 배포 옵션

### 1. Vercel (추천) - 가장 쉬운 방법

**장점:**
- 무료 플랜 제공
- 자동 배포 (GitHub 연동)
- 빠른 배포 속도
- 자동 HTTPS

**배포 방법:**

1. **GitHub에 코드 업로드**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Vercel에 배포**
   - [vercel.com](https://vercel.com) 접속
   - "Add New Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - "Deploy" 클릭

3. **자동 배포**
   - 이후 GitHub에 push할 때마다 자동으로 배포됩니다.

---

### 2. Netlify

**배포 방법:**

1. **GitHub에 코드 업로드** (위와 동일)

2. **Netlify에 배포**
   - [netlify.com](https://netlify.com) 접속
   - "Add new site" → "Import an existing project"
   - GitHub 저장소 선택
   - 빌드 설정:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - "Deploy site" 클릭

3. **SPA 라우팅 설정**
   - `netlify.toml` 파일이 이미 생성되어 있습니다.
   - React Router를 위한 리다이렉트 설정이 포함되어 있습니다.

---

### 3. 카페24 (한국 호스팅)

**특징:**
- 한국 웹호스팅 서비스
- FTP를 통한 파일 업로드
- 정적 파일 호스팅 가능
- 한국 서버 (빠른 속도)

**단점:**
- 유료 (월 5,000-20,000원)
- SPA 라우팅 설정이 복잡할 수 있음
- 수동 배포 (FTP 업로드)
- HTTPS 설정이 추가 비용일 수 있음

**배포 방법:**

1. **로컬에서 빌드**
   ```bash
   npm run build
   ```

2. **FTP로 파일 업로드**
   - 카페24 FTP 정보 확인
   - `dist` 폴더의 모든 파일을 웹 루트 디렉토리에 업로드
   - FTP 클라이언트 사용 (FileZilla, Cyberduck 등)

3. **SPA 라우팅 설정**
   - `.htaccess` 파일 생성 필요 (Apache 서버인 경우)
   - 또는 카페24 관리자에서 리다이렉트 규칙 설정

**`.htaccess` 파일 예시:**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**비교:**
- **Vercel/Netlify**: 무료, 자동 배포, 자동 HTTPS, SPA 라우팅 자동 설정
- **카페24**: 유료, 수동 배포, 한국 서버 (빠른 속도), 추가 설정 필요

**추천:**
- React SPA 프로젝트는 **Vercel이나 Netlify가 더 적합**합니다
- 한국 서버가 꼭 필요하거나 기존 카페24 계정이 있다면 카페24도 가능합니다

---

### 4. GitHub Pages

**배포 방법:**

1. **vite.config.ts 수정** (이미 완료됨)
   - base 경로 설정이 필요할 수 있습니다.

2. **GitHub Actions 설정**
   - `.github/workflows/deploy.yml` 파일 생성 (아래 참고)

3. **GitHub 저장소 설정**
   - Settings → Pages → Source: GitHub Actions 선택

---

## 로컬 빌드 테스트

배포 전에 로컬에서 빌드가 제대로 되는지 확인하세요:

```bash
# 의존성 설치
npm install

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

---

## 주의사항

1. **환경 변수**: 현재는 로컬 스토리지만 사용하므로 추가 설정 불필요
2. **API 엔드포인트**: 나중에 백엔드를 추가하면 환경 변수로 관리하세요
3. **HTTPS**: Vercel과 Netlify는 자동으로 HTTPS를 제공합니다

---

## 문제 해결

### 빌드 오류가 발생하는 경우
- `npm run build` 명령어로 로컬에서 먼저 확인
- TypeScript 오류 확인
- 의존성 설치 확인: `npm install`

### 라우팅이 작동하지 않는 경우
- SPA 리다이렉트 설정 확인
- `netlify.toml` 또는 Vercel 설정 확인

