export const site = {
  name: "리뷰시그널",
  title: "후기 너머, 근거부터",
  description:
    "상품 링크나 상품명으로 첫 리포트를 신청하고, 후기 속 신호를 원문 근거와 함께 확인하는 리뷰시그널 홈입니다. 화면의 검토 건수와 신호는 예시입니다.",
} as const

export const SURVEY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf3KLLzAEddRndMaey9nP-y7NGn_AtaBh36Zwxm7ZJDP7syDQ/viewform"

export const categories = ["건강기능식품", "이너뷰티", "화장품·기타"] as const

export type Category = (typeof categories)[number]
