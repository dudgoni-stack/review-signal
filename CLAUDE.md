# 리뷰시그널 (Review Signal) — AI 작업 컨텍스트

## 서비스 개요
**리뷰시그널**은 구매 전 흩어진 후기 속 **반복 표현**과 **작성 시점 집중** 신호를 판매처 **원문 근거**와 함께 정리해 주는 후기 신뢰 신호 리포트 서비스입니다.
이 프로젝트는 미션 4 Figma Hi-Fi 시안(`IF_6기_장영곤_미션4_리뷰시그널_UXUI`)의 디자인 언어와 핵심 인터랙션을 데스크톱·모바일 **반응형 웹 홍보 랜딩 페이지**로 확장 구현한 저장소입니다.

## 핵심 기획 흐름 (`문제 → 해결 → 기대효과`)
1. **문제 정의**: 높은 별점만 믿기 불안해 여러 탭을 오가며 광고·복붙 후기를 직접 걸러내느라 10~30분씩 소모하는 탐색 피로
2. **해결 방식**: 상품 링크 또는 상품명만 보내면 최근 후기 최대 100건을 검토해 신호 요약·원문 근거·검토 기준을 3탭 리포트로 제공
3. **기대효과 및 윤리 원칙**: **`신호 없음 ≠ 보증 · 근거 부족 시 판단 보류`** 원칙 아래 조작 단정이나 무리한 보증 없이 소비자가 스스로 빠르게 판단할 수 있는 근거만 제시

## 기술 스택
- **Next.js 16 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4** + `src/app/review-signal.css` 디자인 토큰 + **Pretendard** 웹폰트
- **shadcn/ui** (`Button`, `Card`, `Input`, `Label`, `Accordion`) 및 `lucide-react`
- **Vercel Analytics** (`@vercel/analytics`) 및 `next/og` 동적 OpenGraph 이미지(`src/app/opengraph-image.tsx`)

## 디자인 시스템 토큰
- **Surface**: 배경 `#f5f6fb`, 카드 `#ffffff`, 입력창 `#fcfcf8`, 보더 `#e5e9f3`
- **Brand & Accent**: 다크 네이비 그라데이션 `#192b46` → `#1d2e9f`, 강조 `#e3f2d6`, 로열 블루 `#2c42d4`, 소프트 블루 `#e8edff`, 라벤더 `#edf0fc`
- **Semantic**: 주의·반복 표현·판단 보류 `#fff5e5` / `#925411`, 협찬 참고·무료 혜택 `#e7f6f1` / `#176d60`
- **3D Assets**: `public/figma/` (`art-signal-lens.png`, `phrase-lens.png`, `product-probiotic.png`, `product-serum.png`, `signal-repeat.png`, `signal-timing.png`, `signal-tag.png`, `signal-filter.png`)

## 작업 및 검수 규칙
- 전체 화면을 430px 모바일 앱 열로 고정하지 않으며, 데스크톱(`max-width: 1140px` 2~3단 그리드)과 모바일(`360px+` 1단 스택) 모두에서 깨짐 없이 반응형으로 동작해야 합니다.
- 실제 백엔드 분석 API를 호출하는 척하지 않고, 모든 건수·원문·접수번호(`RS-EX-1103`)가 체험용 **예시**임을 명확히 안내합니다.
- 사전 신청 및 사용자 설문 CTA는 `src/content/landing.ts`의 `SURVEY_URL`(공식 Google Form)로 연결합니다.
- 페이지/외부 이동은 `<a>`, 상태 전환 및 폼 액션은 `<button>`으로 구분하고 모든 의미 있는 이미지에 한국어 `alt`를 제공합니다.
- 변경 후 반드시 `npm run lint`와 `npm run build` 통과 여부를 확인합니다.
