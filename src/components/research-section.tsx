const steps = [
  {
    index: "01",
    current: true,
    title: "구매 경험 조사",
    body: (
      <>
        후기를 어떻게 확인하고 <br />
        결정했는지 듣습니다.
      </>
    ),
  },
  {
    index: "02",
    current: false,
    title: "핵심 신호 선정",
    body: (
      <>
        실제 판단에 필요한 신호와 <br />
        원문 근거를 우선합니다.
      </>
    ),
  },
  {
    index: "03",
    current: false,
    title: "첫 베타 공개",
    body: (
      <>
        검증된 기능부터 작게 만들어 <br />
        직접 사용해 봅니다.
      </>
    ),
  },
]

export function ResearchSection() {
  return (
    <section className="research" id="research" aria-labelledby="research-heading">
      <div className="research-rings" aria-hidden="true" />
      <div className="wrap">
        <div className="research-heading reveal">
          <div>
            <p className="section-label">
              03 <span /> BUILDING THE BETA
            </p>
            <h2 id="research-heading">
              좋은 기능보다 먼저, <br />
              필요한 근거부터 <br />
              찾고 있습니다.
            </h2>
            <p className="research-intro">
              리뷰시그널은 아직 완성된 서비스가 아닙니다. 건강기능식품·이너뷰티 구매 경험부터
              시작해, 사람들이 실제로 어떤 후기를 확인하고 무엇 때문에 판단을 망설이는지 검증하고
              있습니다.
            </p>
          </div>
          <div className="quote-sculpture" aria-hidden="true">
            <svg viewBox="0 0 38 32" fill="none">
              <path
                d="M2 3h14v12c0 7-4 12-10 15l-3-5c4-2 6-5 6-9H2V3Zm20 0h14v12c0 7-4 12-10 15l-3-5c4-2 6-5 6-9h-7V3Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
        <div className="timeline">
          {steps.map((step) => (
            <div className="timeline-item reveal" key={step.index}>
              <span className="timeline-index">{step.index}</span>
              <i className="timeline-dot" />
              {step.current ? <span className="current-step">지금</span> : null}
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
        <div className="privacy-note">
          <span>최대 8문항</span>
          <span>이름·전화번호 미수집</span>
          <span>인터뷰 이메일은 선택</span>
        </div>
      </div>
    </section>
  )
}
