# 카페24 배포 가이드

카페24에 React SPA 애플리케이션을 배포하는 방법입니다.

## ⚠️ 주의사항

카페24는 React SPA 배포에 **추천하지 않습니다**. 이유:

1. **비용**: 월 5,000-20,000원 (Vercel/Netlify는 무료)
2. **복잡한 설정**: SPA 라우팅을 위한 추가 설정 필요
3. **수동 배포**: FTP로 매번 수동 업로드 필요
4. **HTTPS**: 추가 비용이 발생할 수 있음

**대안**: Vercel이나 Netlify를 사용하는 것을 강력히 추천합니다.

---

## 카페24 배포 방법 (필요한 경우)

### 1단계: 프로젝트 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

### 2단계: 카페24 호스팅 준비

1. **카페24 호스팅 계정 확인**
   - FTP 접속 정보 확인
   - 웹 루트 디렉토리 경로 확인 (보통 `public_html` 또는 `www`)

2. **FTP 클라이언트 설치**
   - FileZilla (무료): [filezilla-project.org](https://filezilla-project.org)
   - Cyberduck (무료): [cyberduck.io](https://cyberduck.io)

### 3단계: 파일 업로드

1. **FTP 접속**
   - FTP 호스트: 카페24에서 제공한 FTP 주소
   - 사용자명: 카페24 FTP 계정
   - 비밀번호: 카페24 FTP 비밀번호
   - 포트: 21 (일반 FTP) 또는 22 (SFTP)

2. **파일 업로드**
   - `dist` 폴더의 **모든 파일과 폴더**를 웹 루트 디렉토리에 업로드
   - `index.html`이 루트에 있어야 합니다
   - `assets` 폴더도 함께 업로드

3. **`.htaccess` 파일 확인**
   - `dist` 폴더에 `.htaccess` 파일이 있는지 확인
   - 없으면 `public/.htaccess` 파일을 복사하여 `dist`에 추가
   - `.htaccess` 파일도 함께 업로드

### 4단계: SPA 라우팅 설정

카페24가 Apache 서버를 사용하는 경우, `.htaccess` 파일이 자동으로 작동합니다.

**`.htaccess` 파일 내용:**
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

**Nginx 서버인 경우:**
카페24 관리자에서 리다이렉트 규칙을 설정해야 합니다.

### 5단계: HTTPS 설정 (선택사항)

1. **카페24 관리자 접속**
2. **SSL 인증서 설정**
   - 무료 Let's Encrypt 인증서 사용 가능 여부 확인
   - 또는 유료 SSL 인증서 구매

### 6단계: 확인

1. 브라우저에서 도메인 접속
2. 로그인 페이지가 표시되는지 확인
3. 라우팅이 정상 작동하는지 확인 (새로고침 테스트)

---

## 업데이트 배포

코드를 수정한 후 다시 배포:

1. **로컬에서 빌드**
   ```bash
   npm run build
   ```

2. **기존 파일 삭제**
   - FTP로 웹 루트 디렉토리의 기존 파일 삭제
   - 주의: `.htaccess` 파일은 유지

3. **새 파일 업로드**
   - `dist` 폴더의 새 파일 업로드

---

## 문제 해결

### 라우팅이 작동하지 않는 경우

1. **`.htaccess` 파일 확인**
   - 웹 루트에 `.htaccess` 파일이 있는지 확인
   - 파일 내용이 올바른지 확인

2. **서버 타입 확인**
   - Apache 서버: `.htaccess` 파일 사용
   - Nginx 서버: 카페24 관리자에서 설정 필요

3. **파일 권한 확인**
   - `.htaccess` 파일 권한이 644인지 확인

### 404 오류가 발생하는 경우

- 모든 경로가 `index.html`로 리다이렉트되도록 설정되어 있는지 확인
- `.htaccess` 파일이 올바르게 작동하는지 확인

### HTTPS 연결 오류

- SSL 인증서가 올바르게 설정되었는지 확인
- 카페24 관리자에서 SSL 설정 확인

---

## 비용 비교

| 항목 | 카페24 | Vercel/Netlify |
|------|--------|----------------|
| 호스팅 | 월 5,000-20,000원 | 무료 |
| SSL 인증서 | 추가 비용 가능 | 무료 (자동) |
| 도메인 | 별도 구매 | 별도 구매 |
| 배포 | 수동 (FTP) | 자동 (Git) |
| 설정 | 복잡 | 간단 |

**연간 비용:**
- 카페24: 약 60,000-240,000원
- Vercel/Netlify: 0원 (무료 플랜)

---

## 추천

React SPA 프로젝트의 경우:

✅ **Vercel 또는 Netlify 추천**
- 무료
- 자동 배포
- 자동 HTTPS
- SPA 라우팅 자동 설정
- 전 세계 CDN

❌ **카페24는 다음 경우에만 고려**
- 기존 카페24 계정이 있는 경우
- 한국 서버가 반드시 필요한 경우
- 다른 서비스와 통합이 필요한 경우

---

## 결론

카페24에 배포하는 것도 가능하지만, **Vercel이나 Netlify를 사용하는 것을 강력히 추천**합니다. 더 쉽고, 빠르고, 무료이며, 자동화된 배포를 제공합니다.

