# 리뷰시그널 작업 지침

이 저장소는 미션 4 Figma Hi-Fi 디자인 시스템을 기반으로 구현한 **리뷰시그널(Review Signal) 반응형 웹 홍보 랜딩 페이지**다. 상세 규칙은 `CLAUDE.md`, `.cursor/rules/review-signal.mdc`, `src/app/review-signal.css`, 데이터 상수는 `src/content/landing.ts`를 따른다.

- 데스크톱과 모바일 모두 자연스럽게 읽히는 반응형 웹 랜딩 구조를 유지한다(화면을 430px 단일 앱 열로 가두지 않는다).
- `문제 → 해결(3단계 이용 안내) → 기대효과 → 리포트 직접 체험 → 무료 신청·조회 및 사전 신청 설문` 흐름을 유지한다.
- 상품 신청과 접수번호 조회(`RS-EX-1103`), 원문 공통 표현 하이라이트, 유용성 피드백은 브라우저 내 데모 인터랙션으로 동작하며 실제 분석 API를 호출하지 않는다.
- 모든 수치와 원문이 **예시**임을 투명하게 고지하고 **`신호 없음 ≠ 보증 · 근거 부족 시 판단 보류`** 원칙을 지킨다.
- 사전 신청 및 의견 남기기 외부 CTA는 `src/content/landing.ts`의 `SURVEY_URL`과 연결한다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
