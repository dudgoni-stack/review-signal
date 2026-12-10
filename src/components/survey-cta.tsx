import { SURVEY_URL } from "@/content/landing"

export function SurveyCta({ id }: { id: string }) {
  return (
    <a
      className="survey-link"
      id={id}
      href={SURVEY_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      설문 참여하기
    </a>
  )
}
