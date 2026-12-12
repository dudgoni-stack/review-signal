import { Info, Sparkles } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { painPoints, processSteps } from "@/content/landing"

export function ProblemSolutionSection() {
  return (
    <section id="problem" className="rs-section reveal" aria-labelledby="problem-heading">
      <div className="rs-container">
        <div className="rs-section-header">
          <span className="rs-kicker">WHY REVIEW SIGNAL</span>
          <h2 id="problem-heading" className="rs-section-title">
            별점은 높은데 막상 사려니 불안했던 이유,
            <br className="hidden sm:inline" /> 원문 근거로 해결합니다
          </h2>
          <p className="rs-section-desc">
            탭을 열 개씩 띄워놓고 후기 진위를 추측하던 시간을 줄이고, 확인된 사실과 판단의
            한계만 깔끔하게 정리해 드립니다.
          </p>
        </div>

        <div className="rs-grid-3">
          {painPoints.map((item) => (
            <Card key={item.title} className="rs-surface-card">
              <CardHeader className="pb-2">
                <span className="rs-card-badge">{item.badge}</span>
                <CardTitle className="rs-card-heading">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between gap-4">
                <p className="rs-card-body">{item.description}</p>
                <div className="rs-stat-pill">{item.stat}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div id="how" className="rs-solution-box reveal">
          <div className="rs-solution-head">
            <div>
              <span className="rs-kicker">HOW IT WORKS · 이용 안내</span>
              <h3 className="rs-solution-title">별점보다, 판단의 근거를. 리포트는 이렇게 받아요</h3>
            </div>
            <span className="rs-goal-chip">
              <Sparkles aria-hidden="true" />
              첫 리포트 무료 · 48시간 이내 목표
            </span>
          </div>

          <div className="rs-steps-grid">
            {processSteps.map((item) => (
              <article key={item.step} className="rs-step-card">
                <div className="rs-step-top">
                  <span className="rs-step-num">{item.step}</span>
                  <span className="rs-step-sub">{item.subtitle}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="rs-principle-banner">
            <Info aria-hidden="true" />
            <p>
              <strong>기대효과와 검토 원칙 — 신호 없음 ≠ 보증 · 근거 부족 시 판단 보류:</strong>{" "}
              리뷰시그널은 조작 여부를 단정하거나 품질을 대신 보증하지 않습니다. 소비자가 3분 안에
              스스로 납득하고 결정할 수 있도록 확인된 원문 근거와 표본 한계를 정직하게 남깁니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
