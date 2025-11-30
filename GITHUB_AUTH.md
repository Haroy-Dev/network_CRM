# GitHub 인증 설정 가이드

## 문제
GitHub는 2021년부터 비밀번호 인증을 중단했습니다. Personal Access Token (PAT) 또는 SSH 키를 사용해야 합니다.

## 해결 방법 1: Personal Access Token 사용 (추천 ⭐)

### 1단계: Personal Access Token 생성

1. **GitHub 로그인** → 우측 상단 프로필 클릭 → **Settings**
2. 좌측 메뉴에서 **Developer settings** 클릭
3. **Personal access tokens** → **Tokens (classic)** 클릭
4. **Generate new token** → **Generate new token (classic)** 클릭
5. 토큰 정보 입력:
   - **Note**: `Mangbboong CRM Project` (설명)
   - **Expiration**: `90 days` 또는 `No expiration` (선택)
   - **Select scopes**: 다음 항목 체크
     - ✅ `repo` (전체 체크) - 저장소 접근 권한
6. **Generate token** 클릭
7. **⚠️ 중요**: 생성된 토큰을 복사하세요! (한 번만 보여줍니다)
   - 예: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### 2단계: 토큰으로 푸시

터미널에서:

```bash
# 원격 저장소 URL 확인
git remote -v

# HTTPS URL이면 그대로 사용, 푸시 시 토큰 입력
git push -u origin main
```

**Username**: GitHub 사용자명 입력  
**Password**: 비밀번호 대신 **생성한 Personal Access Token** 입력

### 3단계: 토큰을 자동으로 저장 (선택사항)

```bash
# macOS Keychain에 저장 (한 번만 입력하면 됨)
git config --global credential.helper osxkeychain

# 이후 푸시 시 토큰 입력하면 자동 저장됨
git push -u origin main
```

---

## 해결 방법 2: SSH 키 사용

### 1단계: SSH 키 생성

터미널에서:

```bash
# 이메일을 GitHub 계정 이메일로 변경
ssh-keygen -t ed25519 -C "your.email@example.com"

# 엔터 3번 (기본 경로 사용, 비밀번호 없음)
# 또는 비밀번호 설정 원하면 입력
```

### 2단계: SSH 키를 GitHub에 등록

```bash
# 공개 키 복사
cat ~/.ssh/id_ed25519.pub
# 또는
pbcopy < ~/.ssh/id_ed25519.pub  # macOS에서 클립보드로 복사
```

1. **GitHub** → **Settings** → **SSH and GPG keys**
2. **New SSH key** 클릭
3. **Title**: `MacBook` (설명)
4. **Key**: 복사한 공개 키 붙여넣기
5. **Add SSH key** 클릭

### 3단계: 원격 저장소를 SSH로 변경

```bash
# 현재 원격 저장소 확인
git remote -v

# HTTPS를 SSH로 변경
git remote set-url origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git

# 확인
git remote -v

# 푸시
git push -u origin main
```

---

## 해결 방법 3: GitHub CLI 사용 (가장 쉬움)

### 1단계: GitHub CLI 설치

```bash
# Homebrew로 설치
brew install gh

# 또는 공식 사이트에서 다운로드
# https://cli.github.com/
```

### 2단계: 로그인

```bash
gh auth login

# 다음 선택:
# - GitHub.com
# - HTTPS
# - Yes (Git credential helper)
# - Login with a web browser
# - 브라우저에서 인증 코드 입력
```

### 3단계: 푸시

```bash
git push -u origin main
```

---

## 추천 방법 비교

| 방법 | 장점 | 단점 |
|------|------|------|
| **Personal Access Token** | 간단, 빠름 | 토큰 만료 시 재생성 필요 |
| **SSH 키** | 한 번 설정하면 계속 사용 | 초기 설정이 약간 복잡 |
| **GitHub CLI** | 가장 편리, 자동 인증 | 설치 필요 |

---

## 문제 해결

### 토큰이 만료되었을 때

1. GitHub → Settings → Developer settings → Personal access tokens
2. 새 토큰 생성
3. 푸시 시 새 토큰 입력

### SSH 연결 테스트

```bash
ssh -T git@github.com
# "Hi username! You've successfully authenticated..." 메시지가 나오면 성공
```

### 자격 증명 캐시 삭제 (문제 발생 시)

```bash
# macOS Keychain에서 삭제
git credential-osxkeychain erase
host=github.com
protocol=https
# (엔터 2번)

# 또는
git config --global --unset credential.helper
```

---

## 빠른 해결 (가장 간단)

1. **Personal Access Token 생성** (위 방법 1 참고)
2. 푸시 시:
   - Username: GitHub 사용자명
   - Password: 생성한 토큰
3. 완료!

---

## 보안 팁

- ✅ Personal Access Token은 비밀번호처럼 관리하세요
- ✅ 토큰을 코드에 하드코딩하지 마세요
- ✅ 만료 기간을 설정하세요 (90일 권장)
- ✅ 사용하지 않는 토큰은 삭제하세요

