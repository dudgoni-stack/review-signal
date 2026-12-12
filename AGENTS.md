# 리뷰시그널 작업 지침

이 저장소는 리뷰시그널 Hi-Fi 앱을 약 430px 열로 보여주는 페이지다. 홍보 랜딩이 아니다. 문구는 `src/content/landing.ts`, 화면 규칙은 `CLAUDE.md`와 `src/app/review-signal.css`를 따른다.

- 산책, 매칭, 다른 서비스 카피로 바꾸지 않는다.
- 본 화면은 리포트 요약, 원문 근거, 검토 기준이다. 리포트 신청은 홈 화면으로만 둔다.
- 상품 링크 입력은 형식 검사와 예시 접수만 보여 준다. 분석 API는 호출하지 않는다.
- 프레임에 없는 설문 홍보 블록을 페이지에 추가하지 않는다. 설문 주소 상수는 `SURVEY_URL`에 남겨 둔다.
- 배포 주소가 바뀌면 `README.md`의 배포 URL을 같이 고친다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
