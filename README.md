# 리뷰시그널 (Review Signal)

> **"후기 너머, 근거부터."**  
> 별점만으로는 알기 어려운 **반복 표현**과 **작성 시점 집중** 신호를 판매처 **원문 근거**와 함께 대조해 주는 후기 신뢰 신호 리포트 서비스 홍보 랜딩 페이지입니다.

- **배포 URL**: https://review-signal-landing.vercel.app
- **GitHub 저장소**: https://github.com/dudgoni-stack/review-signal

## 1. 서비스 기획 및 섹션 구성 (`문제 → 해결 → 기대효과`)

1. **히어로 (`HeroSection`)**: 서비스 핵심 가치(`후기 너머, 근거부터.`), 3대 검토 원칙(최대 100건 원문 검토 · 30건 미만 판단 보류 · 48시간 내 전달 목표), 대표 리포트 요약 프리뷰 및 주요 CTA 배치
2. **문제 정의와 3단계 해결 (`ProblemSolutionSection`)**: 높은 별점 속 반복 칭찬·협찬 혼재로 인한 탐색 피로를 정의하고, `01 상품 보내기 → 02 운영자 원문 검토 → 03 근거와 한계 확인` 흐름과 **`신호 없음 ≠ 보증 · 근거 부족 시 판단 보류`** 원칙 제시
3. **인터랙티브 리포트 쇼케이스 (`ReportShowcaseSection`)**: 미션 4 Figma Hi-Fi 시안의 3탭(`리포트 요약` · `원문 근거` · `검토 기준`)과 3가지 판정 시나리오(`신호 발견` / `뚜렷한 신호 없음` / `판단 보류 18/30건`)를 직접 전환하며 체험
4. **무료 신청 체험 및 진행 조회 (`ApplyLookupSection`)**: 첫 상품 무료 1건 데모 접수(`RS-EX-1103` 발급) 및 4단계 진행 현황 조회 연동
5. **요금 안내 · 사전 신청 설문 · FAQ (`PricingFaqSection`)**: 첫 상품 무료 vs 다음 상품 1,900원(예정) 사전 신청 안내, 공식 Google Form 설문 연결, `shadcn/ui Accordion` 기반 핵심 기준 FAQ

## 2. 기술 스택

- **Framework**: Next.js 16.5.1 (App Router), React 19.3.1, TypeScript 5
- **Styling & UI**: Tailwind CSS 4.3.3, `shadcn/ui` (`Button`, `Card`, `Input`, `Label`, `Accordion`), `lucide-react`, Pretendard 웹폰트
- **SEO & Analytics**: Next.js Metadata API, 동적 OpenGraph 이미지(`src/app/opengraph-image.tsx`), `@vercel/analytics`

## 3. 구현한 주요 JavaScript 인터랙션

- **3종 리포트 시나리오 & 3탭 뷰어 전환**: `신호 발견` · `뚜렷한 신호 없음` · `판단 보류(30건 미달)` 시나리오 전환과 `리포트 요약 / 원문 근거 / 검토 기준` 탭 연동, 유효 후기 도넛 게이지 카운트업(`0 → 72건`) 및 `다시 보기` 리플레이
- **원문 공통 표현 하이라이트 & 맥락 펼치기**: `겹치는 표현 찾기 →` 토글 시 대표 원문 3건 내 공통 구절(`포장이 깔끔`) 강조 표시, 개별 원문 맥락 펼치기, 작성 시점 집중(`10.20 7건 · 10.21 5건`) 비교 막대, 유용성 피드백(`도움이 됐어요` / `아쉬워요` 사유 선택)
- **무료 리포트 신청 데모 → 진행 상태 조회 연결**: 상품명/링크 형식 검증 후 예시 접수번호(`RS-EX-1103`)를 발급하고, 원클릭으로 우측 조회 카드의 4단계 진행 타임라인 및 미등록 번호(`RS-EX-9999`) 오류 상태를 확인
- **스크롤 등장 모션**: `IntersectionObserver` 기반으로 `prefers-reduced-motion` 설정을 존중하는 섹션 등장 효과 적용

> **안내**: 본 랜딩 페이지의 검토 건수, 원문 문장, 접수번호는 서비스 이해를 돕기 위한 **예시**이며 실제 외부 후기 분석 API를 호출하거나 개인정보를 저장하지 않습니다.

## 4. 로컬 실행 및 빌드 검증 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속 후 화면을 확인합니다.

```bash
npm run lint
npm run build
```
