# 🎫 Give Me Ticket NOL

인터파크 티켓 예매를 위한 고속 자동화 도구입니다. 서버 시간과 정확히 동기화하여 정각에 예매 요청을 보내는 시스템입니다.

## 🚀 주요 기능

- **정밀한 시간 동기화**: 인터파크 서버 시간과 로컬 시간을 실시간 동기화
- **고속 예매 실행**: 정확히 15:00:00에 예매 요청을 보내는 자동화 시스템
- **최적화된 성능**: 불필요한 코드 제거로 최대한 빠른 실행 속도
- **선제 공격 전략**: 정각 전 1.2초 미리 요청하여 네트워크 지연 보상

## 📁 프로젝트 구조

```
give-me-ticket-nol/
├── promotion/
│   ├── promotion.js          # 메인 예매 자동화 스크립트
│   ├── interpark_promotion.html  # 인터파크 프로모션 페이지
│   └── assets/               # 정적 리소스
│       ├── css/              # 스타일시트
│       ├── js/               # JavaScript 파일들
│       ├── images/           # 이미지 리소스
│       └── icons/            # 아이콘 파일
└── README.md
```

## ⚡ 핵심 알고리즘

### 1. 서버 시간 동기화
```javascript
async function st() {
  const r = await fetch("https://api-ticketfront.interpark.com/v1/getServerTime?type=1&ts="+Date.now(), {
    cache: "no-store"
  });
  const t = Number((await r.text()).trim());
  off = t - Date.now();
}
```

### 2. 정밀 타이밍 제어
- **초기 동기화**: 3회 반복하여 정확한 시간 오프셋 계산
- **대기 시간 계산**: 정각까지 남은 시간 - 1.2초 (네트워크 지연 보상)
- **정확한 실행**: 정각에 도달하는 순간 예매 요청 실행

### 3. 예매 요청
```javascript
async function req() {
  const r = await fetch("https://api-ticketfront.interpark.com/v1/goods/25013127/waiting?channelCode=sp&preSales=N&playDate=20251021&playSeq=001", {
    credentials: "include",
    cache: "no-store"
  });
  const j = await r.json();
  if (j?.data) window.open(j.data, "popup", "width=900,height=682");
}
```

## 🎯 사용법

### 1. 브라우저에서 실행
```bash
# 프로모션 페이지 열기
open promotion/interpark_promotion.html

# 개발자 도구 콘솔에서 스크립트 실행
# 또는 promotion.js 파일을 직접 실행
```

### 2. 스크립트 실행
```javascript
// promotion.js 파일을 브라우저 콘솔에서 실행
// 또는 HTML 페이지에 스크립트 태그로 포함
```

## ⚙️ 설정 정보

- **예매 대상**: KBO 포스트시즌 4차전 (2025.10.21)
- **예매 시간**: 매일 15:00:00
- **상품 ID**: 25013127
- **채널 코드**: sp (스포츠)

## 🔧 기술 스택

- **JavaScript (ES6+)**: 메인 로직
- **Fetch API**: HTTP 요청 처리
- **Date API**: 정밀한 시간 제어
- **Promise/Async-Await**: 비동기 처리

## 📊 성능 최적화

- **최소한의 코드**: 불필요한 로그 및 에러 처리 제거
- **캐시 비활성화**: `cache: "no-store"`로 최신 데이터 보장
- **선제 공격**: 정각 전 1.2초 미리 요청
- **정밀 동기화**: 서버 시간과 실시간 동기화

## ⚠️ 주의사항

- 인터파크 서비스 이용약관을 준수하여 사용하세요
- 과도한 요청으로 서버에 부하를 주지 않도록 주의하세요
- 개인정보 보호를 위해 안전한 환경에서만 사용하세요

## 📝 라이선스

이 프로젝트는 개인 학습 및 연구 목적으로 제작되었습니다.

---

**⚡ 빠르고 정확한 티켓 예매를 위한 최적화된 솔루션**
