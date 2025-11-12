# 빠른 배포 가이드

## 🚀 Vercel로 배포하기 (가장 쉬운 방법)

### 1단계: GitHub에 코드 업로드

터미널에서 다음 명령어를 실행하세요:

```bash
# Git 초기화 (아직 안 했다면)
git init

# 모든 파일 추가
git add .

# 커밋
git commit -m "Ready for deployment"

# GitHub에 새 저장소 생성 후 아래 명령어 실행
# (YOUR_USERNAME과 YOUR_REPO_NAME을 실제 값으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2단계: Vercel에 배포

1. **Vercel 가입/로그인**
   - [vercel.com](https://vercel.com) 접속
   - GitHub 계정으로 로그인

2. **프로젝트 추가**
   - 대시보드에서 "Add New Project" 클릭
   - 방금 업로드한 GitHub 저장소 선택
   - "Import" 클릭

3. **빌드 설정** (자동으로 감지됨)
   - Framework Preset: **Vite** (자동 감지)
   - Build Command: `npm run build` (자동 설정)
   - Output Directory: `dist` (자동 설정)
   - Root Directory: `./` (기본값)

4. **배포**
   - "Deploy" 버튼 클릭
   - 약 1-2분 후 배포 완료!

5. **배포 완료**
   - 배포된 URL이 생성됩니다 (예: `your-project.vercel.app`)
   - 이제 전 세계 어디서나 접속 가능합니다!

### 3단계: 자동 배포 설정

- 이후 GitHub에 코드를 push하면 자동으로 재배포됩니다
- Pull Request마다 미리보기 URL도 자동 생성됩니다

---

## 🌐 Netlify로 배포하기

### 1단계: GitHub에 코드 업로드 (위와 동일)

### 2단계: Netlify에 배포

1. **Netlify 가입/로그인**
   - [netlify.com](https://netlify.com) 접속
   - GitHub 계정으로 로그인

2. **프로젝트 추가**
   - "Add new site" → "Import an existing project"
   - GitHub 저장소 선택

3. **빌드 설정**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - "Deploy site" 클릭

4. **배포 완료**
   - 배포된 URL이 생성됩니다 (예: `your-project.netlify.app`)

---

## 📦 로컬 빌드 확인

배포 전에 로컬에서 빌드가 제대로 되는지 확인:

```bash
npm run build
npm run preview
```

`http://localhost:4173`에서 빌드 결과를 확인할 수 있습니다.

---

## ✅ 배포 체크리스트

- [ ] `npm run build` 성공 확인
- [ ] `npm run preview`로 로컬에서 테스트
- [ ] GitHub에 코드 업로드
- [ ] Vercel 또는 Netlify에 배포
- [ ] 배포된 사이트에서 로그인 테스트
- [ ] 모든 기능이 정상 작동하는지 확인

---

## 🔧 문제 해결

### 빌드 오류
```bash
# 의존성 재설치
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 라우팅 문제
- `vercel.json` 또는 `netlify.toml` 파일이 있는지 확인
- SPA 리다이렉트 설정이 포함되어 있는지 확인

### 환경 변수
- 현재는 로컬 스토리지만 사용하므로 추가 설정 불필요
- 나중에 백엔드 API를 추가하면 환경 변수로 관리

---

## 💡 팁

1. **커스텀 도메인**: Vercel과 Netlify 모두 무료로 커스텀 도메인 연결 가능
2. **자동 HTTPS**: 두 플랫폼 모두 자동으로 HTTPS 제공
3. **CI/CD**: GitHub에 push하면 자동으로 재배포
4. **미리보기**: Pull Request마다 미리보기 URL 생성

