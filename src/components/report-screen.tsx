"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronRight, Info } from "lucide-react"

import type { ReportTab } from "@/components/app-types"

const quotes = [
  {
    n: "01",
    meta: "예시 · 판매처 A · 2026.10.20",
    lines: [
      [{ text: "매일 챙겨 먹기 편해요." }],
      [{ text: "포장이 깔끔", hit: true }, { text: "해서 만족해요." }],
    ],
  },
  {
    n: "02",
    meta: "예시 · 판매처 A · 2026.10.21",
    lines: [
      [{ text: "매일 챙겨 먹기 편하고" }],
      [{ text: "포장이 깔끔", hit: true }, { text: "해요." }],
    ],
  },
  {
    n: "03",
    meta: "예시 · 판매처 A · 2026.10.23",
    lines: [
      [{ text: "포장이 깔끔", hit: true }, { text: "해서 만족해요." }],
      [{ text: "챙겨 먹기도 편해요." }],
    ],
  },
] as const

export function ReportScreen({
  tab,
  onTab,
}: {
  tab: ReportTab
  onTab: (tab: ReportTab) => void
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [marked, setMarked] = useState(false)
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null)
  const [openQuote, setOpenQuote] = useState<string | null>(null)
  const [correction, setCorrection] = useState("")

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0)
  }, [tab])

  function openEvidence(highlight: boolean) {
    if (highlight) setMarked(true)
    onTab("evidence")
  }

  return (
    <>
      <div className="report-context">
        <div className="identity">
          <img src="/figma/product-probiotic.png" alt="" width={36} height={36} />
          <div>
            <p>데일리 프로바이오틱스 30포</p>
            <p>건강기능식품 · 판매처 A · 예시 리포트</p>
          </div>
        </div>
        <div className="tabs" role="tablist" aria-label="예시 리포트">
          {(
            [
              ["summary", "리포트 요약"],
              ["evidence", "원문 근거"],
              ["criteria", "검토 기준"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls="report-panel"
              onClick={() => onTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="app-scroll" id="report-panel" role="tabpanel" ref={scrollRef} aria-labelledby={`tab-${tab}`}>
        {tab === "summary" ? (
          <div className="screen-pad stack">
            <section className="orbit-card">
              <div className="orbit-copy">
                <div className="status-row">
                  <span className="status-pill">검토 완료</span>
                  <button type="button" className="text-button" onClick={() => onTab("criteria")}>
                    다시 보기
                  </button>
                </div>
                <h2>후기 검토 범위</h2>
                <div className="coverage">
                  <div>
                    <p>확보</p>
                    <strong>80건</strong>
                  </div>
                  <div>
                    <p>제외</p>
                    <strong>8건</strong>
                  </div>
                </div>
              </div>
              <div className="orbit">
                <img src="/figma/orbit-track.svg" alt="" width={128} height={128} />
                <img src="/figma/orbit-active.svg" alt="" width={128} height={128} />
                <p className="orbit-count">
                  <strong>72</strong>
                  <span>건</span>
                </p>
              </div>
            </section>

            <div className="signal-head">
              <h2>확인할 신호 2가지</h2>
              <p>항목 간 중복 포함</p>
            </div>
            <div className="signal-row">
              <button type="button" className="signal-card warm" onClick={() => openEvidence(true)}>
                <span className="signal-title">
                  <span className="signal-art">
                    <img src="/figma/signal-repeat.png" alt="" width={40} height={40} />
                  </span>
                  반복 표현
                </span>
                <span className="signal-count">
                  <strong>9건</strong>
                  <span>›</span>
                </span>
              </button>
              <button type="button" className="signal-card cool" onClick={() => openEvidence(false)}>
                <span className="signal-title">
                  <span className="signal-art">
                    <img src="/figma/signal-timing.png" alt="" width={40} height={40} />
                  </span>
                  작성 시점
                </span>
                <span className="signal-count">
                  <strong>12건</strong>
                  <span>›</span>
                </span>
              </button>
            </div>
            <div className="signal-head is-reference">
              <h2>참고 정보</h2>
              <p>진위 판단과 구분해요</p>
            </div>
            <div className="signal-row">
              <button type="button" className="signal-card plain" onClick={() => onTab("criteria")}>
                <span className="signal-title">
                  <span className="signal-art">
                    <img src="/figma/signal-tag.png" alt="" width={40} height={40} />
                  </span>
                  협찬 표기
                </span>
                <span className="signal-count">
                  <strong>6건</strong>
                  <span>›</span>
                </span>
              </button>
              <button type="button" className="signal-card plain" onClick={() => onTab("criteria")}>
                <span className="signal-title">
                  <span className="signal-art">
                    <img src="/figma/signal-filter.png" alt="" width={40} height={40} />
                  </span>
                  검토 제외
                </span>
                <span className="signal-count">
                  <strong>8건</strong>
                  <span>›</span>
                </span>
              </button>
            </div>

            <p className="trust">
              <Info aria-hidden="true" />
              <span>
                <strong>신호 없음 ≠ 보증</strong> · 근거 부족 시 판단 보류
              </span>
            </p>

            <button type="button" className="preview-card" onClick={() => openEvidence(true)}>
              <span className="preview-meta">
                <span>근거 미리보기</span>
                <span>예시 · 판매처 A</span>
              </span>
              <span className="quote">
                매일 챙겨 먹기 편해요.
                <br />
                <strong>포장이 깔끔</strong>해서 만족해요.
              </span>
              <span className="preview-link">
                원문 3건 비교하기
                <ChevronRight aria-hidden="true" />
              </span>
            </button>

            <button type="button" className="sponsor-note" onClick={() => onTab("criteria")}>
              <span>
                <strong>협찬 표기 6건 · 참고 정보</strong>
                <span>협찬 표기 자체를 의심 신호로 세지 않아요.</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>

            <section className="plan-card">
              <h2>다음 상품도 같은 기준으로</h2>
              <div className="plan-grid">
                <div className="plan-free">
                  <p>첫 상품 1건</p>
                  <strong>무료</strong>
                  <p>동일한 검토 범위</p>
                </div>
                <div className="plan-next">
                  <p>다음 다른 상품</p>
                  <strong>1,900원</strong>
                  <p>동일한 검토 범위</p>
                </div>
              </div>
              <p className="help">
                신호 요약 · 원문 근거 · 보류 이유
                <br />
                현재는 결제 없이 사전 신청만 받아요.
              </p>
            </section>
          </div>
        ) : null}

        {tab === "evidence" ? (
          <div className={`screen-pad stack ${marked ? "is-marked" : ""}`}>
            <section className="phrase-card">
              <div className="phrase-intro">
                <span className="signal-art">
                  <img src="/figma/phrase-lens.png" alt="" width={40} height={40} />
                </span>
                <span>
                  <strong>같은 표현이 보이나요?</strong>
                  <span>반복 표현 9건 중 대표 예시 3건</span>
                </span>
              </div>
              <button type="button" className="primary-button" aria-pressed={marked} onClick={() => setMarked((value) => !value)}>
                {marked ? "전체 문장으로 되돌리기" : "겹치는 표현 찾기 →"}
              </button>
              <p className="help">같은 표현만으로 조작을 단정하지 않아요.</p>
            </section>

            {quotes.map((quote) => (
              <article key={quote.n} className="evidence-card">
                <div className="evidence-meta">
                  <span>{quote.n}</span>
                  <p>{quote.meta}</p>
                </div>
                <div className="quote">
                  {quote.lines.map((line, index) => (
                    <p key={index}>
                      {line.map((part) =>
                        "hit" in part && part.hit ? (
                          <span key={part.text} className="phrase">
                            {part.text}
                          </span>
                        ) : (
                          <span key={part.text}>{part.text}</span>
                        )
                      )}
                    </p>
                  ))}
                </div>
                <button
                  type="button"
                  className="evidence-more"
                  aria-expanded={openQuote === quote.n}
                  onClick={() => setOpenQuote((value) => (value === quote.n ? null : quote.n))}
                >
                  전체 원문과 맥락 보기
                  <ChevronRight aria-hidden="true" />
                </button>
                {openQuote === quote.n ? (
                  <p className="help" role="status">
                    예시로 펼친 맥락입니다. 이 문장 밖 원문은 연결되어 있지 않습니다.
                  </p>
                ) : null}
              </article>
            ))}

            <section className="limit-note">
              <p>반복 표현은 확인할 신호예요.</p>
              <p>흔한 표현·같은 구매 조건 때문일 수도 있어요. 작성자 관계나 조작 여부는 확인하지 못했어요.</p>
            </section>
            <button type="button" className="text-action" onClick={() => setCorrection("예시 요청입니다. 내용을 전송하지 않습니다.")}>
              잘못된 내용 정정 요청
            </button>
            {correction ? (
              <p className="example-result" role="status">
                {correction}
              </p>
            ) : null}
            <p className="trust">
              <Info aria-hidden="true" />
              <span>
                <strong>신호 없음 ≠ 보증</strong> · 근거 부족 시 판단 보류
              </span>
            </p>
          </div>
        ) : null}

        {tab === "criteria" ? (
          <div className="screen-pad stack">
            <h2 className="scope-title">이 리포트가 확인한 범위</h2>
            <section className="scope-card">
              <p className="scope-seller">예시 판매처 A</p>
              <p className="help">
                후기 기간 2026.09.01–10.31
                <br />
                검토일 2026.11.03 · 운영자 원문 확인
              </p>
              <div className="scope-counts">
                <div>
                  <strong>80</strong>
                  <p>확보 후기</p>
                </div>
                <div>
                  <strong className="blue">72</strong>
                  <p>유효 후기</p>
                </div>
                <div>
                  <strong className="muted">8</strong>
                  <p>제외 후기</p>
                </div>
              </div>
              <p className="help">중복·범위 밖 후기 8건을 제외했어요.</p>
            </section>
            <article className="policy teal">
              <span className="policy-art">
                <img src="/figma/signal-tag.png" alt="" width={52} height={52} />
              </span>
              <span>
                <strong>협찬 표기 6건 · 참고</strong>
                <span>
                  표기했다는 이유만으로
                  <br />
                  조작·의심 신호로 세지 않아요.
                </span>
              </span>
            </article>
            <article className="policy warn">
              <span className="policy-art">
                <img src="/figma/signal-filter.png" alt="" width={52} height={52} />
              </span>
              <span>
                <strong>근거가 부족하면 판단 보류</strong>
                <span>
                  유효 후기 30건 미만
                  <br />
                  원문 접근 제한 · 상품 식별 어려움
                  <br />
                  사유와 확인 범위를 안내해요.
                </span>
              </span>
            </article>
            <p className="help">
              신호 항목은 서로 겹칠 수 있어
              <br />
              합계로 해석하지 않아요.
            </p>
            <p className="trust">
              <Info aria-hidden="true" />
              <span>
                <strong>신호 없음 ≠ 보증</strong> · 근거 부족 시 판단 보류
              </span>
            </p>
          </div>
        ) : null}
      </div>

      <div className="app-action">
        {tab === "summary" ? (
          <button type="button" className="primary-button" onClick={() => openEvidence(true)}>
            원문에서 공통 표현 찾기 →
          </button>
        ) : null}
        {tab === "evidence" ? (
          <div className="feedback">
            <p>구매 판단에 도움이 됐나요?</p>
            <div className="feedback-row">
              <button
                type="button"
                className="primary-button"
                aria-pressed={feedback === "yes"}
                onClick={() => setFeedback("yes")}
              >
                도움이 됐어요
              </button>
              <button
                type="button"
                className="secondary-button"
                aria-pressed={feedback === "no"}
                onClick={() => setFeedback("no")}
              >
                아쉬워요
              </button>
            </div>
            {feedback ? (
              <p className="feedback-status" role="status">
                {feedback === "yes"
                  ? "예시로 도움이 됐어요를 골랐습니다. 저장된 응답이 아닙니다."
                  : "예시로 아쉬워요를 골랐습니다. 저장된 응답이 아닙니다."}
              </p>
            ) : null}
          </div>
        ) : null}
        {tab === "criteria" ? (
          <button type="button" className="secondary-button" onClick={() => onTab("summary")}>
            리포트 요약으로 돌아가기
          </button>
        ) : null}
      </div>
    </>
  )
}
