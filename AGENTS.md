# 리뷰시그널 작업 지침

이 저장소는 미션 5의 반응형 랜딩과 미션 6의 **리뷰시그널 후기 검토 신청 MVP**를 함께 제공한다. 상세 규칙은 `CLAUDE.md`, `.cursor/rules/review-signal.mdc`, `src/app/review-signal.css`, 데이터 상수는 `src/content/landing.ts`를 따른다.

- 데스크톱과 모바일 모두 자연스럽게 읽히는 반응형 웹 랜딩 구조를 유지한다(화면을 430px 단일 앱 열로 가두지 않는다).
- `문제 → 해결(3단계 이용 안내) → 기대효과 → 리포트 직접 체험 → 무료 신청·조회 및 사전 신청 설문` 흐름을 유지한다.
- 신청 내역은 Supabase에 저장한다. 원문 하이라이트와 유용성 피드백은 예시 리포트 체험이다.
- 모든 수치와 원문이 **예시**임을 투명하게 고지하고 **`신호 없음 ≠ 보증 · 근거 부족 시 판단 보류`** 원칙을 지킨다.
- 사전 신청 및 의견 남기기 외부 CTA는 `src/content/landing.ts`의 `SURVEY_URL`과 연결한다.

## 미션 6 · 후기 검토 신청

- 저장소 설정이 없는 프리뷰에는 `RequestPreview`로 화면 체험임을 알린다. 신청 화면 내 메모리만 사용한다. 실제 연결 오류 시 체험으로 전환하지 않는다.

- `/`에서 `/requests/new`와 `/requests`로 이동한다. `/explore`의 예시 리포트도 상품명을 채워 신청서를 연다. 리포트 예시와 실제 신청 내역을 구분한다.
- `public.review_requests`는 `id uuid` 기본 키, `product text`, `category text`, `created_at`·`updated_at timestamptz` 필수, `image_path text`는 대표 이미지, `extra_images text[]`는 추가 이미지 최대 두 장의 경로다. 최초 생성 시각은 DB에서, 수정 시각은 서버에서 지정한다.
- 서버 전용 `SUPABASE_URL`, `SUPABASE_SECRET_KEY`를 사용한다. 키는 클라이언트 번들, 로그, 문서, 커밋에 넣지 않는다. 미션 6은 공유 테스트 데이터만 취급한다. 개인정보를 받지 않고 로그인·사용자별 정책은 미션 7에서 다룬다.
- `src/lib/requests.ts`의 입력 검증을 서버에서 반복한다. 쓰기는 `src/app/requests/actions.ts`에서 처리한다. 수정과 삭제 시 기존 수정 시각을 대조한다. 조회는 8건씩, 상품명·링크 검색과 분류 필터, 최신순·오래된 순 정렬을 지원한다. 목록 조건은 `src/lib/request-filters.ts`에서 검증하고 상세·수정·삭제 링크에 유지한다.
- `review-evidence`는 비공개 버킷이다. JPG·PNG·WebP 최대 3장(장당 2MB, 새 첨부 합계 4MB)을 검증하고 메타데이터를 제거한 WebP만 저장한다. 첨부 조회는 해당 신청의 저장된 경로만 사용한다. 교체·삭제 시 이전 파일을 정리한다. 여러 장 중 일부만 실패하면 새로 올린 파일을 되돌린다.
- `review_request_likes`는 `request_id`와 익명 브라우저 식별자 `visitor_id`를 복합 기본 키로 사용한다. 신청을 삭제하면 좋아요도 함께 삭제한다. `rs_visitor` 쿠키는 좋아요 중복을 막는 용도다.
- 목록은 8건씩 페이지 이동과 스크롤 추가 조회를 지원한다. 상세 공유 이미지는 상품명, 분류, 첨부 수, 대표 이미지를 담는다.
- 배포는 `v2-app` 프리뷰만 대상으로 한다. 실데이터 QA는 별도 테스트 신청을 만든 뒤 해당 신청만 지운다. 결과는 README에 기록한다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
