# 리뷰시그널

후기에서 믿을 신호를 원문 근거와 함께 정리하는 서비스의 공개 랜딩이다. 지금은 건강기능식품·이너뷰티 구매 경험을 조사하는 베타 설계 단계다.

## 기술

- Next.js App Router (`src/app`)
- 화면 스타일은 `src/app/review-signal.css`
- shadcn/ui는 `src/components/ui`. 상품 링크 예시에서 입력, 버튼, 카드를 쓴다
- 설문 주소는 `src/content/landing.ts`의 `SURVEY_URL`

## 디자인

- 종이 `#fcfcf8`, 히어로 연두 `#edf3bf`, 글자 `#151d30`, 포인트 `#2c42d4`
- 본문 서체는 Pretendard
- 헤드라인은 크고 굵게, 보조 설명은 한 톤 낮춘다
- 주 행동 문구는 "설문 참여하기" 하나만 유지한다

## 작업 규칙

- 섹션은 `src/components`에서 역할별로 나눈다
- 설문 이동은 링크, 상품 링크 확인 제출은 버튼
- 상품 링크 예시는 분석 API를 호출하지 않는다
- 신호 예시라는 사실을 화면 문구에서 숨기지 않는다
- 색과 간격을 바꿀 때는 `review-signal.css`의 기존 규칙을 먼저 고친다
