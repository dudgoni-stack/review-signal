export const site = {
  name: "리뷰시그널",
  title: "후기 너머, 근거부터",
  description:
    "후기 리포트 예시 화면입니다. 리포트 요약, 원문 근거, 검토 기준을 오가며 신호와 원문을 확인합니다. 건수와 문장은 예시입니다.",
} as const

export const SURVEY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf3KLLzAEddRndMaey9nP-y7NGn_AtaBh36Zwxm7ZJDP7syDQ/viewform"

export const categories = ["건강기능식품", "이너뷰티", "화장품·기타"] as const

export type Category = (typeof categories)[number]
