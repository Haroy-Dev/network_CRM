# 도메인 구매 및 연결 가이드

## 🌐 도메인 구매

### 추천 도메인 등록업체

1. **Namecheap** (추천)
   - URL: [namecheap.com](https://namecheap.com)
   - 가격: 연간 $8-15 (약 10,000-20,000원)
   - 장점: 저렴하고 사용하기 쉬움
   - 인기 도메인: `.com`, `.net`, `.org`

2. **Google Domains**
   - URL: [domains.google](https://domains.google)
   - 가격: 연간 $12-15
   - 장점: Google 서비스와 통합

3. **GoDaddy**
   - URL: [godaddy.com](https://godaddy.com)
   - 가격: 연간 $10-20
   - 장점: 한국어 지원

4. **국내 업체**
   - 가비아: [gabia.com](https://gabia.com)
   - 후이즈: [whois.co.kr](https://whois.co.kr)
   - 가격: 연간 15,000-30,000원

### 도메인 구매 방법

1. **도메인 검색**
   - 원하는 도메인 이름 입력 (예: `mycustomer.com`)
   - 사용 가능 여부 확인

2. **구매**
   - 장바구니에 추가
   - 결제 정보 입력
   - 구매 완료

3. **도메인 관리**
   - 구매한 도메인의 DNS 설정에 접근 가능

---

## 🔗 Vercel에 도메인 연결하기

### 1단계: Vercel 프로젝트 배포

먼저 Vercel에 프로젝트를 배포해야 합니다.

### 2단계: 도메인 추가

1. **Vercel 대시보드 접속**
   - [vercel.com/dashboard](https://vercel.com/dashboard)
   - 배포된 프로젝트 선택

2. **Settings → Domains**
   - "Add Domain" 클릭
   - 구매한 도메인 입력 (예: `mycustomer.com`)
   - "Add" 클릭

3. **DNS 설정 안내 확인**
   - Vercel이 DNS 설정 방법을 안내합니다
   - 보통 다음과 같은 레코드가 필요합니다:
     ```
     Type: A
     Name: @
     Value: 76.76.21.21
     
     Type: CNAME
     Name: www
     Value: cname.vercel-dns.com
     ```

### 3단계: 도메인 등록업체에서 DNS 설정

**Namecheap 예시:**

1. **Namecheap 로그인**
   - [namecheap.com](https://namecheap.com) 접속
   - "Domain List" → 구매한 도메인 선택

2. **Advanced DNS 설정**
   - "Advanced DNS" 탭 클릭
   - Vercel에서 제공한 DNS 레코드 추가:
     - A Record: `@` → `76.76.21.21`
     - CNAME Record: `www` → `cname.vercel-dns.com`

3. **저장**
   - 변경사항 저장
   - DNS 전파까지 24-48시간 소요 (보통 몇 분~몇 시간)

### 4단계: SSL 인증서 (자동)

- Vercel이 자동으로 SSL 인증서를 발급합니다
- HTTPS가 자동으로 활성화됩니다
- 인증서 발급까지 몇 분 소요될 수 있습니다

---

## 🔗 Netlify에 도메인 연결하기

### 1단계: Netlify 프로젝트 배포

먼저 Netlify에 프로젝트를 배포해야 합니다.

### 2단계: 도메인 추가

1. **Netlify 대시보드 접속**
   - [app.netlify.com](https://app.netlify.com)
   - 배포된 사이트 선택

2. **Domain settings**
   - "Domain settings" 클릭
   - "Add custom domain" 클릭
   - 도메인 입력 (예: `mycustomer.com`)

3. **DNS 설정 안내 확인**
   - Netlify가 DNS 설정 방법을 안내합니다

### 3단계: DNS 설정

도메인 등록업체에서 Netlify가 제공한 DNS 레코드를 추가합니다.

---

## 📝 DNS 설정 예시

### Vercel DNS 설정

```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     cname.vercel-dns.com
```

### Netlify DNS 설정

```
Type    Name    Value
A       @       75.2.60.5
CNAME   www     your-site.netlify.app
```

**참고:** 실제 값은 Vercel/Netlify 대시보드에서 확인하세요.

---

## ✅ 도메인 연결 확인

### DNS 전파 확인

1. **온라인 도구 사용**
   - [whatsmydns.net](https://whatsmydns.net)
   - 도메인 입력하여 DNS 전파 상태 확인

2. **터미널에서 확인**
   ```bash
   # A 레코드 확인
   dig your-domain.com
   
   # 또는
   nslookup your-domain.com
   ```

### 연결 완료 확인

- DNS 전파가 완료되면 (보통 몇 분~24시간)
- 브라우저에서 `https://your-domain.com` 접속
- 사이트가 정상적으로 표시되면 성공!

---

## 💡 도메인 선택 팁

### 좋은 도메인 이름

- ✅ 짧고 기억하기 쉬운 이름
- ✅ 브랜드와 관련된 이름
- ✅ `.com` 확장자 (가장 인기)
- ✅ 하이픈 없는 이름 (예: `mycustomer.com` ✅, `my-customer.com` ❌)

### 도메인 확장자

- **.com**: 가장 인기, 비즈니스용
- **.net**: 네트워크/기술 관련
- **.org**: 비영리 조직
- **.co.kr**: 한국 도메인
- **.io**: 기술 스타트업

---

## 🔒 SSL 인증서

### 자동 SSL

- **Vercel**: 자동으로 Let's Encrypt SSL 발급
- **Netlify**: 자동으로 Let's Encrypt SSL 발급
- **무료**: 두 플랫폼 모두 무료로 제공

### HTTPS 강제

- 두 플랫폼 모두 자동으로 HTTP → HTTPS 리다이렉트
- 추가 설정 불필요

---

## 💰 예상 비용

### 도메인 구매
- `.com` 도메인: 연간 $8-15 (약 10,000-20,000원)
- `.co.kr` 도메인: 연간 15,000-30,000원

### 호스팅
- **Vercel**: 무료 (개인 프로젝트)
- **Netlify**: 무료 (개인 프로젝트)
- **SSL 인증서**: 무료 (자동 발급)

**총 비용**: 연간 약 10,000-30,000원 (도메인만)

---

## 🚀 빠른 시작 (Namecheap + Vercel)

1. **도메인 구매**
   - [namecheap.com](https://namecheap.com)에서 도메인 구매

2. **Vercel에 배포**
   - GitHub에 코드 업로드
   - Vercel에 배포

3. **도메인 연결**
   - Vercel 대시보드 → Settings → Domains
   - 도메인 추가
   - DNS 설정 복사

4. **DNS 설정**
   - Namecheap → Domain List → Advanced DNS
   - Vercel에서 제공한 레코드 추가

5. **완료!**
   - 몇 분 후 `https://your-domain.com` 접속 가능

---

## 📞 문제 해결

### 도메인이 연결되지 않는 경우

1. **DNS 전파 확인**
   - [whatsmydns.net](https://whatsmydns.net)에서 확인
   - 24시간까지 기다려보세요

2. **DNS 레코드 확인**
   - 도메인 등록업체에서 레코드가 올바르게 설정되었는지 확인
   - 오타가 없는지 확인

3. **Vercel/Netlify 설정 확인**
   - 대시보드에서 도메인 상태 확인
   - SSL 인증서 발급 상태 확인

### SSL 인증서 발급 실패

- DNS가 완전히 전파될 때까지 기다리기
- Vercel/Netlify에서 "Retry" 버튼 클릭
- 보통 몇 시간 내에 자동으로 해결됩니다

