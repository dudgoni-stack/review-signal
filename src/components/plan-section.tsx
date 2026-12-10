import { Info } from "lucide-react"

import { SurveyCta } from "@/components/survey-cta"
import { Card } from "@/components/ui/card"

export function PlanSection() {
  return (
    <section id="guide" className="guide-stack reveal">
      <Card className="surface">
        <h2>다음 상품도 같은 기준으로</h2>
        <div className="plans">
          <article className="plan plan-free">
            <p>첫 상품 1건</p>
            <strong>무료</strong>
            <p>동일한 검토 범위</p>
          </article>
          <article className="plan plan-next">
            <p>다음 다른 상품</p>
            <strong>1,900원</strong>
            <p>동일한 검토 범위</p>
          </article>
        </div>
        <p className="form-note">
          신호 요약 · 원문 근거 · 보류 이유
          <br />
          현재는 결제 없이 사전 신청만 받아요.
        </p>
        <SurveyCta id="survey-plan" />
      </Card>
      <div className="trust">
        <Info aria-hidden="true" />
        <p>
          <strong>신호 없음 ≠ 보증</strong> · 근거 부족 시 판단 보류
        </p>
      </div>
    </section>
  )
}
