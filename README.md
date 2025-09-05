# 내 테슬라 라이프 도우미 (웹 버전)

테슬라 차량 오너를 위한 목적지 전송 도우미 웹 애플리케이션입니다. 웹에서 목적지를 입력하고 테슬라 차량으로 전송하는 기능을 시뮬레이션합니다.

⚠️ **주의**: 이 앱은 연습용 프로젝트이며, 실제 테슬라 API와 연동되지 않습니다. 모든 전송 기능은 시뮬레이션입니다.

## 주요 기능

- 🚗 **목적지 전송**: 웹에서 입력한 목적지를 테슬라로 전송 (Mock)
- ⭐ **즐겨찾기**: 자주 가는 장소를 저장하고 빠르게 재사용
- 📍 **최근 목적지**: 최근에 전송한 목적지 3개를 자동 저장
- 📱 **반응형 디자인**: 모바일과 데스크톱에서 최적화된 UX
- 🌙 **다크 모드**: 시스템 설정에 따른 자동 테마 전환

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Storage**: LocalStorage (브라우저 로컬 저장소)

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 애플리케이션을 확인하세요.

### 3. 빌드

```bash
npm run build
```

## 페이지 구조

- **홈** (`/`): 프로젝트 소개 및 빠른 목적지 전송
- **목적지** (`/destinations`): 목적지 입력 및 최근 목적지 관리
- **즐겨찾기** (`/favorites`): 즐겨찾기 목록 관리
- **소개** (`/about`): 프로젝트 정보 및 사용법

## 프로젝트 구조

```
├── app/                    # Next.js App Router 페이지
│   ├── page.tsx           # 홈 페이지
│   ├── destinations/      # 목적지 관리 페이지
│   ├── favorites/         # 즐겨찾기 페이지
│   └── about/            # 소개 페이지
├── components/            # 재사용 가능한 컴포넌트
│   ├── ui/               # shadcn/ui 컴포넌트
│   └── navigation.tsx    # 네비게이션 컴포넌트
└── lib/                  # 유틸리티 및 서비스
    ├── storage.ts        # LocalStorage 관리 서비스
    └── utils.ts          # 유틸리티 함수
```

## 데이터 저장

이 애플리케이션은 서버 없이 브라우저의 LocalStorage를 사용하여 데이터를 저장합니다:

- **최근 목적지**: 최대 3개까지 저장
- **즐겨찾기**: 무제한 저장 (브라우저 용량 한도 내)

## 개발자

**홍은호** - 웹 개발자

---

이 프로젝트는 Next.js 학습 및 포트폴리오 목적으로 제작되었습니다.