import { ArrowIcon } from "@/components/brand"
import { SURVEY_URL } from "@/content/landing"

export function SurveyCta({ id }: { id: string }) {
  return (
    <a
      className="cta"
      id={id}
      href={SURVEY_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="리뷰시그널 베타 설계 설문을 새 탭에서 엽니다"
    >
      <span>설문 참여하기</span>
      <i>
        <ArrowIcon />
      </i>
    </a>
  )
}
