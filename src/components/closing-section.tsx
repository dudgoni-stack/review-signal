import { SurveyCta } from "@/components/survey-cta"

export function ClosingSection() {
  return (
    <section className="closing" id="apply" aria-labelledby="closing-heading">
      <div className="closing-arc arc-one" aria-hidden="true" />
      <div className="closing-arc arc-two" aria-hidden="true" />
      <div className="wrap closing-inner reveal">
        <p className="section-label">
          YOUR SIGNAL <span /> 첫 베타를 함께 설계해요
        </p>
        <h2 id="closing-heading">
          후기를 믿는 방식부터 <br />
          <em>바꾸고 싶다면.</em>
        </h2>
        <p>당신의 가장 최근 구매 경험이 리뷰시그널의 첫 기능을 결정합니다.</p>
        <SurveyCta id="cta-final" />
        <p className="micro">건강기능식품·이너뷰티 구매 경험 조사 · 최대 8문항</p>
      </div>
    </section>
  )
}
