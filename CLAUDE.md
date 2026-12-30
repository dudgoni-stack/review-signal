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
- 상품 검토 신청은 서버에서 저장합니다. 리포트의 건수·원문은 체험용 **예시**임을 명확히 안내합니다.
- 사전 신청 및 사용자 설문 CTA는 `src/content/landing.ts`의 `SURVEY_URL`(공식 Google Form)로 연결합니다.
- 페이지/외부 이동은 `<a>`, 상태 전환 및 폼 액션은 `<button>`으로 구분하고 모든 의미 있는 이미지에 한국어 `alt`를 제공합니다.
- 변경 후 반드시 `npm run lint`와 `npm run build` 통과 여부를 확인합니다.

## 미션 6 · 후기 검토 신청

- 저장소 설정이 없는 프리뷰에는 `RequestPreview`로 화면 체험임을 알린다. 신청 화면 내 메모리만 사용한다. 실제 연결 오류 시 체험으로 전환하지 않는다.

- `/`에서 `/requests/new`와 `/requests`로 이동한다. `/explore`의 예시 리포트도 상품명을 채워 신청서를 연다. 리포트 예시와 실제 신청 내역을 구분한다.
- `public.review_requests`는 `id uuid` 기본 키, `product text`, `category text`, `created_at`·`updated_at timestamptz` 필수, `image_path text`는 대표 이미지, `extra_images text[]`는 추가 이미지 최대 두 장의 경로다. 최초 생성 시각은 DB에서, 수정 시각은 서버에서 지정한다.
- 서버 전용 `SUPABASE_URL`, `SUPABASE_SECRET_KEY`를 사용한다. 키는 클라이언트 번들, 로그, 문서, 커밋에 넣지 않는다. 미션 6은 공유 테스트 데이터만 취급한다. 개인정보를 받지 않고 로그인·사용자별 정책은 미션 7에서 다룬다.
- `src/lib/requests.ts`의 입력 검증을 서버에서 반복한다. 쓰기는 `src/app/requests/actions.ts`에서 처리한다. 수정과 삭제 시 기존 수정 시각을 대조한다. 조회는 최신순 8건씩, 분류 필터를 지원한다.
- `review-evidence`는 비공개 버킷이다. JPG·PNG·WebP 최대 3장(장당 2MB, 새 첨부 합계 4MB)을 검증하고 메타데이터를 제거한 WebP만 저장한다. 첨부 조회는 해당 신청의 저장된 경로만 사용한다. 교체·삭제 시 이전 파일을 정리한다. 여러 장 중 일부만 실패하면 새로 올린 파일을 되돌린다.
- `review_request_likes`는 `request_id`와 익명 브라우저 식별자 `visitor_id`를 복합 기본 키로 사용한다. 신청을 삭제하면 좋아요도 함께 삭제한다. `rs_visitor` 쿠키는 좋아요 중복을 막는 용도다.
- 목록은 8건씩 페이지 이동과 스크롤 추가 조회를 지원한다. 상세 공유 이미지는 상품명, 분류, 첨부 수, 대표 이미지를 담는다.
- 배포는 `v2-app` 프리뷰만 대상으로 한다. 실데이터 QA는 별도 테스트 신청을 만든 뒤 해당 신청만 지운다. 결과는 README에 기록한다.
