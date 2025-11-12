# Git 저장소 설정 가이드

## 1단계: Git 초기화

프로젝트 루트에서 다음 명령어를 실행하세요:

```bash
# Git 저장소 초기화
git init

# 기본 브랜치를 main으로 설정
git branch -M main
```

## 2단계: .gitignore 확인

프로젝트에 이미 `.gitignore` 파일이 있습니다. 다음 항목들이 포함되어 있는지 확인하세요:

- `node_modules/` - npm 패키지
- `dist/` - 빌드 결과물
- `.env.local` - 환경 변수 (중요!)
- `.DS_Store` - macOS 시스템 파일
- 기타 임시 파일

## 3단계: Git 사용자 정보 설정 (처음 한 번만)

```bash
# 전역 설정 (모든 프로젝트에 적용)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 또는 이 프로젝트에만 적용
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

## 4단계: 파일 추가 및 첫 커밋

```bash
# 모든 파일 추가
git add .

# 첫 커밋
git commit -m "Initial commit: Customer management system with Supabase"
```

## 5단계: GitHub 저장소 생성 및 연결

### GitHub에서 저장소 생성

1. [github.com](https://github.com) 접속 및 로그인
2. 우측 상단 **"+"** 버튼 → **"New repository"** 클릭
3. 저장소 정보 입력:
   - **Repository name**: `mangbboong-crm` (원하는 이름)
   - **Description**: `고객관리 시스템 - React + TypeScript + Supabase`
   - **Visibility**: 
     - **Public**: 누구나 볼 수 있음 (무료)
     - **Private**: 본인만 볼 수 있음 (GitHub Pro 필요, 또는 무료 플랜에서 제한적)
   - **Initialize this repository with**: 체크하지 않음 (이미 로컬에 파일이 있으므로)
4. **"Create repository"** 클릭

### 로컬 저장소와 연결

GitHub에서 생성된 저장소 URL을 복사한 후:

```bash
# 원격 저장소 추가 (YOUR_USERNAME과 YOUR_REPO_NAME을 실제 값으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 또는 SSH 사용 시
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```

### 코드 푸시

```bash
# main 브랜치를 원격 저장소에 푸시
git push -u origin main
```

## 6단계: Git 설정 최적화

### 기본 브랜치 이름 설정

```bash
git config --global init.defaultBranch main
```

### 자동 줄바꿈 처리 (크로스 플랫폼 호환성)

```bash
# Windows와 Mac/Linux 간 호환성 향상
git config --global core.autocrlf input  # Mac/Linux
# 또는
git config --global core.autocrlf true   # Windows
```

### 편집기 설정

```bash
# VS Code를 기본 편집기로 설정
git config --global core.editor "code --wait"

# 또는 다른 편집기
git config --global core.editor "nano"     # nano
git config --global core.editor "vim"     # vim
```

### 커밋 메시지 템플릿 (선택사항)

```bash
# 커밋 메시지 템플릿 파일 생성
echo "# 제목 (50자 이내)

# 본문 (선택사항)
# - 변경 사항 설명
# - 관련 이슈 번호" > ~/.gitmessage

# 템플릿 사용 설정
git config --global commit.template ~/.gitmessage
```

## 7단계: 일반적인 Git 워크플로우

### 일상적인 작업 흐름

```bash
# 1. 변경 사항 확인
git status

# 2. 변경된 파일 확인
git diff

# 3. 파일 추가
git add .                    # 모든 파일
git add src/                 # 특정 디렉토리
git add src/App.tsx         # 특정 파일

# 4. 커밋
git commit -m "Add new feature: customer search"

# 5. 원격 저장소에 푸시
git push
```

### 좋은 커밋 메시지 작성법

커밋 메시지는 명확하고 간결하게 작성하세요:

```bash
# 좋은 예시
git commit -m "Add customer search functionality"
git commit -m "Fix: customer ID generation bug"
git commit -m "Update: improve form validation"
git commit -m "Refactor: optimize database queries"

# 나쁜 예시
git commit -m "update"
git commit -m "fix bug"
git commit -m "changes"
```

### 커밋 메시지 컨벤션 (선택사항)

일관된 커밋 메시지를 위해 다음 접두사를 사용할 수 있습니다:

- `feat:` - 새로운 기능 추가
- `fix:` - 버그 수정
- `docs:` - 문서 수정
- `style:` - 코드 포맷팅, 세미콜론 누락 등
- `refactor:` - 코드 리팩토링
- `test:` - 테스트 코드 추가/수정
- `chore:` - 빌드 업무 수정, 패키지 매니저 설정 등

예시:
```bash
git commit -m "feat: add customer export functionality"
git commit -m "fix: resolve login timeout issue"
git commit -m "docs: update README with Supabase setup"
```

## 8단계: 브랜치 전략 (선택사항)

### 기본 브랜치 구조

```
main          # 프로덕션 배포용 (안정적인 버전)
├── develop   # 개발 브랜치 (선택사항)
└── feature/* # 기능 개발 브랜치
```

### 브랜치 생성 및 사용

```bash
# 새 브랜치 생성 및 이동
git checkout -b feature/new-feature

# 또는 (Git 2.23+)
git switch -c feature/new-feature

# 브랜치 목록 확인
git branch

# 브랜치 전환
git checkout main
# 또는
git switch main

# 브랜치 병합
git checkout main
git merge feature/new-feature

# 브랜치 삭제
git branch -d feature/new-feature
```

## 9단계: 환경 변수 보안

### ⚠️ 중요: .env.local 파일은 절대 커밋하지 마세요!

`.gitignore`에 이미 포함되어 있지만, 확인하세요:

```bash
# .gitignore에 .env.local이 있는지 확인
cat .gitignore | grep env

# 만약 실수로 커밋했다면
git rm --cached .env.local
git commit -m "Remove .env.local from tracking"
```

### 환경 변수 예시 파일 생성

```bash
# .env.example 파일 생성 (이 파일은 커밋해도 됨)
cat > .env.example << EOF
# Supabase 설정
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
EOF
```

## 10단계: GitHub Actions 설정 (선택사항)

자동 빌드 및 배포를 위해 GitHub Actions를 설정할 수 있습니다.

### `.github/workflows/deploy.yml` 생성

```yaml
name: Deploy to Vercel

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
```

## 유용한 Git 명령어 모음

```bash
# 현재 상태 확인
git status
git log                    # 커밋 히스토리
git log --oneline          # 간단한 히스토리
git log --graph --oneline  # 그래프로 보기

# 변경 사항 확인
git diff                   # 수정된 내용 확인
git diff --staged          # 스테이징된 변경 사항

# 되돌리기
git restore <file>         # 파일 변경 사항 취소
git restore --staged <file> # 스테이징 취소
git reset HEAD~1           # 마지막 커밋 취소 (변경 사항은 유지)
git reset --hard HEAD~1    # 마지막 커밋 취소 (변경 사항도 삭제)

# 원격 저장소 관리
git remote -v              # 원격 저장소 확인
git remote set-url origin <new-url>  # 원격 저장소 URL 변경
git pull                   # 원격 저장소에서 가져오기
git fetch                  # 원격 저장소 정보만 가져오기

# 태그 관리
git tag v1.0.0             # 태그 생성
git tag                    # 태그 목록
git push --tags            # 태그 푸시
```

## 문제 해결

### 이미 커밋된 파일을 .gitignore에 추가했을 때

```bash
# 캐시에서 제거 (파일은 유지)
git rm --cached <file>
git commit -m "Remove file from tracking"
```

### 커밋 메시지 수정

```bash
# 마지막 커밋 메시지 수정
git commit --amend -m "New commit message"

# 이미 푸시한 경우 (주의!)
git push --force
```

### 충돌 해결

```bash
# 충돌 발생 시
git status                  # 충돌 파일 확인
# 파일 수정 후
git add <file>
git commit -m "Resolve merge conflict"
```

## 추천 Git 설정

### 전역 설정 파일 (~/.gitconfig)

```ini
[user]
    name = Your Name
    email = your.email@example.com

[init]
    defaultBranch = main

[core]
    autocrlf = input
    editor = code --wait

[alias]
    st = status
    co = checkout
    br = branch
    ci = commit
    unstage = reset HEAD --
    last = log -1 HEAD
    visual = !code
```

## 다음 단계

1. ✅ Git 저장소 초기화
2. ✅ GitHub 저장소 생성 및 연결
3. ✅ 첫 커밋 및 푸시
4. ✅ 환경 변수 보안 확인
5. ✅ Git 설정 최적화

이제 코드를 안전하게 버전 관리할 수 있습니다! 🎉

