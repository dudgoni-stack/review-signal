"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { CalendarClock, CheckCircle2, ChevronDown, ChevronRight, Info, RotateCcw } from "lucide-react"

import { reportScenarios, type ScenarioId } from "@/content/landing"

type ReportTab = "summary" | "evidence" | "criteria"

const CIRCUMFERENCE = 2 * Math.PI * 50

export function ReportShowcaseSection() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("signal")
  const [tab, setTab] = useState<ReportTab>("summary")
  const [marked, setMarked] = useState(false)
  const [openQuote, setOpenQuote] = useState<string | null>("01")
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null)
  const [dislikeReason, setDislikeReason] = useState<string | null>(null)
  const [correctionNote, setCorrectionNote] = useState(false)
  const [displayCount, setDisplayCount] = useState(72)
  const [isCounting, setIsCounting] = useState(false)
  const [replayTick, setReplayTick] = useState(0)
  const timingRef = useRef<HTMLDivElement>(null)

  const scenario =
    reportScenarios.find((item) => item.id === scenarioId) ?? reportScenarios[0]

  useEffect(() => {
    const target = scenario.validCount
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let rafId = 0
    const duration = 680
    let startTime: number | null = null

    const tick = (now: number) => {
      if (reduceMotion) {
        setDisplayCount(target)
        setIsCounting(false)
        return
      }
      if (startTime === null) {
        startTime = now
        setIsCounting(true)
        setDisplayCount(0)
      }
      const progress = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayCount(Math.round(target * eased))
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setDisplayCount(target)
        setIsCounting(false)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [scenario.validCount, replayTick])

  function selectScenario(nextId: ScenarioId) {
    setScenarioId(nextId)
    setTab("summary")
    setMarked(nextId === "signal")
    setOpenQuote("01")
    setFeedback(null)
    setDislikeReason(null)
    setCorrectionNote(false)
  }

  function jumpToEvidence(options?: { highlight?: boolean; scrollTiming?: boolean }) {
    if (options?.highlight !== undefined) {
      setMarked(options.highlight)
    }
    setTab("evidence")
    if (options?.scrollTiming) {
      window.setTimeout(() => {
        timingRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
      }, 80)
    }
  }

  const ratio = Math.min(1, displayCount / Math.max(scenario.totalCount, 30))
  const dashOffset = CIRCUMFERENCE * (1 - ratio)

  return (
    <section id="showcase" className="rs-section reveal" aria-labelledby="showcase-heading">
      <div className="rs-container">
        <div className="rs-showcase-layout">
          <div className="rs-showcase-aside">
            <span className="rs-kicker">INTERACTIVE REPORT DEMO</span>
            <h2 id="showcase-heading" className="rs-section-title text-left">
              전달받는 리포트 화면을
              <br />
              시나리오별로 직접 눌러보세요
            </h2>
            <p className="rs-section-desc text-left">
              피그마 Hi-Fi 시안의 <strong>리포트 요약 · 원문 근거 · 검토 기준</strong> 3탭 흐름과
              판단 보류 기준을 그대로 옮겼습니다. 건수와 문장은 이해를 돕기 위한 예시입니다.
            </p>

            <div className="rs-scenario-list" role="group" aria-label="예시 리포트 시나리오 선택">
              {reportScenarios.map((item) => {
                const active = item.id === scenarioId
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`rs-scenario-btn ${active ? "is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => selectScenario(item.id)}
                  >
                    <Image
                      src={item.thumbnail}
                      alt={item.thumbnailAlt}
                      width={48}
                      height={56}
                      className="rs-scenario-thumb"
                    />
                    <div className="rs-scenario-copy">
                      <div className="rs-scenario-row">
                        <strong>{item.tabLabel}</strong>
                        <span className={`rs-tone-pill tone-${item.statusTone}`}>
                          {item.statusBadge}
                        </span>
                      </div>
                      <span className="rs-scenario-product">{item.productName}</span>
                      <span className="rs-scenario-sub">{item.tabSub}</span>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="rs-guide-callout" role="note">
              <p className="rs-guide-title">{scenario.headline}</p>
              <p className="rs-guide-body">{scenario.guideNote}</p>
            </div>
          </div>

          <div className="rs-viewer-shell">
            <div className="rs-viewer-top">
              <div className="rs-product-bar">
                <Image
                  src={scenario.thumbnail}
                  alt={scenario.thumbnailAlt}
                  width={44}
                  height={44}
                />
                <div className="min-w-0 flex-1">
                  <p className="rs-product-name">{scenario.productName}</p>
                  <p className="rs-product-sub">
                    {scenario.category} · {scenario.seller} · 예시 리포트
                  </p>
                </div>
                <span className={`rs-tone-pill tone-${scenario.statusTone}`}>
                  {isCounting ? "펼치는 중" : scenario.statusBadge}
                </span>
              </div>

              <div className="rs-tabs" role="tablist" aria-label="리포트 상세 탭">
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
                    id={`showcase-tab-${id}`}
                    aria-selected={tab === id}
                    aria-controls="showcase-panel"
                    onClick={() => setTab(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div
              id="showcase-panel"
              role="tabpanel"
              aria-labelledby={`showcase-tab-${tab}`}
              className="rs-viewer-body"
            >
              {tab === "summary" ? (
                <div className="rs-stack">
                  <div className="rs-orbit-card">
                    <div className="rs-orbit-info">
                      <div className="rs-orbit-head">
                        <span className={`rs-tone-pill tone-${scenario.statusTone}`}>
                          {isCounting ? "펼치는 중" : scenario.statusBadge}
                        </span>
                        <button
                          type="button"
                          className="rs-replay-btn"
                          onClick={() => setReplayTick((v) => v + 1)}
                        >
                          <RotateCcw aria-hidden="true" />
                          다시 보기
                        </button>
                      </div>
                      <h3>후기 검토 범위</h3>
                      <div className="rs-coverage-boxes">
                        <div>
                          <span>확보</span>
                          <strong>{scenario.totalCount}건</strong>
                        </div>
                        <div>
                          <span>제외</span>
                          <strong>{scenario.excludedCount}건</strong>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`rs-donut-box tone-${scenario.statusTone}`}
                      aria-label={`유효 후기 ${scenario.validCount}건`}
                    >
                      <svg viewBox="0 0 120 120" className="rs-donut-svg" aria-hidden="true">
                        <circle cx="60" cy="60" r="50" className="rs-donut-track" />
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          className="rs-donut-arc"
                          strokeDasharray={CIRCUMFERENCE}
                          strokeDashoffset={dashOffset}
                        />
                      </svg>
                      <div className="rs-donut-center">
                        <strong>{displayCount}</strong>
                        <span>건</span>
                      </div>
                    </div>
                  </div>

                  {scenario.id === "signal" ? (
                    <>
                      <div className="rs-group-head">
                        <h4>확인할 신호 2가지</h4>
                        <span>항목 간 중복 포함</span>
                      </div>
                      <div className="rs-signal-grid">
                        <button
                          type="button"
                          className="rs-signal-tile warm"
                          onClick={() => jumpToEvidence({ highlight: true })}
                        >
                          <div className="rs-signal-label">
                            <Image src="/figma/signal-repeat.png" alt="" width={40} height={40} />
                            <span>반복 표현</span>
                          </div>
                          <div className="rs-signal-val">
                            <strong>{scenario.repeatCount}건</strong>
                            <span aria-hidden="true">›</span>
                          </div>
                        </button>

                        <button
                          type="button"
                          className="rs-signal-tile cool"
                          onClick={() => jumpToEvidence({ highlight: false, scrollTiming: true })}
                        >
                          <div className="rs-signal-label">
                            <Image src="/figma/signal-timing.png" alt="" width={40} height={40} />
                            <span>작성 시점</span>
                          </div>
                          <div className="rs-signal-val">
                            <strong>{scenario.timingCount}건</strong>
                            <span aria-hidden="true">›</span>
                          </div>
                        </button>
                      </div>

                      <div className="rs-group-head">
                        <h4>참고 정보</h4>
                        <span>진위 판단과 구분해요</span>
                      </div>
                      <div className="rs-signal-grid">
                        <button
                          type="button"
                          className="rs-signal-tile plain"
                          onClick={() => setTab("criteria")}
                        >
                          <div className="rs-signal-label">
                            <Image src="/figma/signal-tag.png" alt="" width={40} height={40} />
                            <span>협찬 표기</span>
                          </div>
                          <div className="rs-signal-val">
                            <strong>{scenario.sponsorCount}건</strong>
                            <span aria-hidden="true">›</span>
                          </div>
                        </button>

                        <button
                          type="button"
                          className="rs-signal-tile plain"
                          onClick={() => setTab("criteria")}
                        >
                          <div className="rs-signal-label">
                            <Image src="/figma/signal-filter.png" alt="" width={40} height={40} />
                            <span>검토 제외</span>
                          </div>
                          <div className="rs-signal-val">
                            <strong>{scenario.excludedCount}건</strong>
                            <span aria-hidden="true">›</span>
                          </div>
                        </button>
                      </div>

                      <button
                        type="button"
                        className="rs-quote-preview"
                        onClick={() => jumpToEvidence({ highlight: true })}
                      >
                        <div className="rs-quote-preview-head">
                          <span>근거 미리보기</span>
                          <span>예시 · 판매처 A</span>
                        </div>
                        <p>
                          매일 챙겨 먹기 편해요. <strong>포장이 깔끔</strong>해서 만족해요.
                        </p>
                        <span className="rs-quote-preview-cta">
                          원문 3건 비교하기
                          <ChevronRight aria-hidden="true" />
                        </span>
                      </button>
                    </>
                  ) : null}

                  {scenario.id === "clean" ? (
                    <div className="rs-state-panel teal">
                      <div className="rs-state-head">
                        <CheckCircle2 aria-hidden="true" />
                        <div>
                          <h4>뚜렷한 신호를 못 찾았어요</h4>
                          <p>
                            유효 후기 72건 중 특정 구절 반복이나 단기 작성 시점 쏠림이 기준치
                            이상으로 나타나지 않았습니다.
                          </p>
                        </div>
                      </div>
                      <div className="rs-clean-metrics">
                        <div>
                          <span>반복 표현</span>
                          <strong>0건</strong>
                        </div>
                        <div>
                          <span>작성 시점 집중</span>
                          <strong>0건</strong>
                        </div>
                        <div>
                          <span>협찬 표기(참고)</span>
                          <strong>4건</strong>
                        </div>
                      </div>
                      <p className="rs-state-footnote">
                        &lsquo;신호 없음&rsquo;이 제품의 실제 효능이나 품질 보증을 뜻하지는 않아요.
                        원문 근거 탭에서 실제 사용 맥락을 함께 확인해 보세요.
                      </p>
                    </div>
                  ) : null}

                  {scenario.id === "hold" ? (
                    <div className="rs-state-panel amber">
                      <div className="rs-hold-top">
                        <Image src="/figma/signal-filter.png" alt="" width={48} height={48} />
                        <div>
                          <h4>판단할 근거가 더 필요해요</h4>
                          <p>유효 후기가 최소 검토 기준(30건)보다 적어 신호 판정을 보류했어요.</p>
                        </div>
                      </div>
                      <div className="rs-hold-meter">
                        <div className="rs-hold-meter-labels">
                          <span>현재 유효 후기 {scenario.validCount}건</span>
                          <span>최소 검토 기준 {scenario.minCriteriaCount}건</span>
                        </div>
                        <div className="rs-hold-bar" aria-hidden="true">
                          <span
                            style={{
                              width: `${Math.round(
                                (scenario.validCount / scenario.minCriteriaCount) * 100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                      <p className="rs-state-footnote">
                        확보 24건 중 중복 6건을 제외했어요. 표본이 부족할 때 억지로 &lsquo;신호
                        없음&rsquo;으로 표시하면 보증처럼 오해될 수 있어 보류 사유만 전달합니다.
                      </p>
                    </div>
                  ) : null}

                  <div className="rs-trust-strip">
                    <Info aria-hidden="true" />
                    <span>
                      <strong>신호 없음 ≠ 보증</strong> · 근거 부족 시 판단 보류
                    </span>
                  </div>

                  <button
                    type="button"
                    className="rs-primary-btn"
                    onClick={() =>
                      jumpToEvidence({ highlight: scenario.id === "signal" ? true : false })
                    }
                  >
                    {scenario.id === "signal"
                      ? "원문에서 공통 표현 찾기 →"
                      : "원문 근거와 검토 맥락 보기 →"}
                  </button>
                </div>
              ) : null}

              {tab === "evidence" ? (
                <div className="rs-stack">
                  {scenario.commonPhrase ? (
                    <div className="rs-phrase-box">
                      <div className="rs-phrase-head">
                        <Image
                          src="/figma/phrase-lens.png"
                          alt=""
                          width={44}
                          height={44}
                          className="rs-phrase-icon"
                        />
                        <div>
                          <h4>
                            {marked ? "공통 표현을 찾았어요" : "같은 표현이 보이나요?"}
                          </h4>
                          <p>
                            반복 표현 {scenario.repeatCount}건 중 대표 예시{" "}
                            {scenario.quotes.length}건 · 키워드 &lsquo;{scenario.commonPhrase}
                            &rsquo;
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        className={marked ? "rs-secondary-btn" : "rs-primary-btn"}
                        aria-pressed={marked}
                        onClick={() => setMarked((prev) => !prev)}
                      >
                        {marked ? "강조 끄고 원문 보기" : "겹치는 표현 찾기 →"}
                      </button>
                      <p className="rs-caption">
                        같은 표현이 반복된다는 사실만으로 조작을 단정하지 않아요.
                      </p>
                    </div>
                  ) : null}

                  {scenario.quotes.map((quote) => {
                    const expanded = openQuote === quote.n
                    return (
                      <article key={quote.n} className="rs-quote-card">
                        <div className="rs-quote-meta">
                          <span className="rs-quote-num">{quote.n}</span>
                          <span>{quote.meta}</span>
                        </div>
                        <p className="rs-quote-text">
                          {quote.segments.map((seg, idx) =>
                            seg.highlight && marked ? (
                              <mark key={idx} className="rs-phrase-mark">
                                {seg.text}
                              </mark>
                            ) : (
                              <span key={idx}>{seg.text}</span>
                            )
                          )}
                        </p>
                        <button
                          type="button"
                          className="rs-quote-expand"
                          aria-expanded={expanded}
                          onClick={() =>
                            setOpenQuote((curr) => (curr === quote.n ? null : quote.n))
                          }
                        >
                          <span>전체 원문과 맥락 보기</span>
                          <ChevronDown
                            aria-hidden="true"
                            className={
                              expanded
                                ? "rotate-180 transition-transform"
                                : "transition-transform"
                            }
                          />
                        </button>
                        {expanded ? (
                          <p className="rs-quote-context">{quote.context}</p>
                        ) : null}
                      </article>
                    )
                  })}

                  {scenario.timingSpike ? (
                    <div ref={timingRef} className="rs-timing-card">
                      <div className="rs-timing-head">
                        <CalendarClock aria-hidden="true" />
                        <div>
                          <h4>{scenario.timingSpike.title}</h4>
                          <p>{scenario.timingSpike.summary}</p>
                        </div>
                      </div>
                      <div className="rs-timing-bars">
                        {scenario.timingSpike.days.map((bar) => (
                          <div key={bar.label} className="rs-bar-row">
                            <div className="rs-bar-labels">
                              <span>{bar.label}</span>
                              <strong>
                                {bar.accent ? `${bar.count}건` : `약 ${bar.count}건/일`}
                              </strong>
                            </div>
                            <div className="rs-bar-track" aria-hidden="true">
                              <span
                                className={bar.accent ? "is-accent" : ""}
                                style={{ width: `${bar.ratio}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="rs-caption">{scenario.timingSpike.caveat}</p>
                    </div>
                  ) : null}

                  <div className="rs-feedback-box">
                    <div className="rs-feedback-head">
                      <p>구매 판단에 도움이 됐나요?</p>
                      <button
                        type="button"
                        className="rs-text-link"
                        onClick={() => setCorrectionNote((v) => !v)}
                      >
                        잘못된 내용 정정 요청
                      </button>
                    </div>

                    <div className="rs-feedback-actions">
                      <button
                        type="button"
                        className={feedback === "yes" ? "rs-primary-btn" : "rs-secondary-btn"}
                        aria-pressed={feedback === "yes"}
                        onClick={() => {
                          setFeedback("yes")
                          setDislikeReason(null)
                        }}
                      >
                        도움이 됐어요
                      </button>
                      <button
                        type="button"
                        className={feedback === "no" ? "rs-primary-btn" : "rs-secondary-btn"}
                        aria-pressed={feedback === "no"}
                        onClick={() => setFeedback("no")}
                      >
                        아쉬워요
                      </button>
                    </div>

                    {feedback === "yes" ? (
                      <p className="rs-feedback-msg" role="status">
                        의견을 주셔서 고마워요! (예시 인터랙션이며 서버로 저장되지 않습니다.)
                      </p>
                    ) : null}

                    {feedback === "no" ? (
                      <div className="rs-reason-box" role="status">
                        <p>아쉬웠던 점을 골라 주세요 (예시 선택):</p>
                        <div className="rs-reason-chips">
                          {["원문 수 부족", "설명 기준이 어려움", "다른 신호도 궁금함"].map(
                            (reason) => (
                              <button
                                key={reason}
                                type="button"
                                className={`rs-mini-chip ${
                                  dislikeReason === reason ? "is-selected" : ""
                                }`}
                                aria-pressed={dislikeReason === reason}
                                onClick={() => setDislikeReason(reason)}
                              >
                                {reason}
                              </button>
                            )
                          )}
                        </div>
                        {dislikeReason ? (
                          <p className="rs-feedback-msg">
                            &lsquo;{dislikeReason}&rsquo; 의견을 반영해 리포트 기준을 다듬을게요.
                            (예시 응답)
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {correctionNote ? (
                      <p className="rs-feedback-msg" role="status">
                        실제 리포트에서는 판매처 원문 대조 후 오류 확인 시 정정 내역을 반영합니다.
                        (현재는 예시 안내입니다.)
                      </p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {tab === "criteria" ? (
                <div className="rs-stack">
                  <div className="rs-scope-panel">
                    <div className="rs-scope-meta">
                      <strong>{scenario.seller}</strong>
                      <span>
                        후기 기간 {scenario.period} · 검토일 {scenario.reviewDate} · 운영자 원문
                        확인
                      </span>
                    </div>

                    <div className="rs-scope-stats">
                      <div>
                        <strong>{scenario.totalCount}</strong>
                        <span>확보 후기</span>
                      </div>
                      <div>
                        <strong className="is-blue">{scenario.validCount}</strong>
                        <span>유효 후기</span>
                      </div>
                      <div>
                        <strong className="is-muted">{scenario.excludedCount}</strong>
                        <span>제외 후기</span>
                      </div>
                    </div>

                    <p className="rs-caption">{scenario.excludedReason}</p>
                  </div>

                  <div className="rs-policy-card teal">
                    <Image src="/figma/signal-tag.png" alt="" width={48} height={48} />
                    <div>
                      <h4>협찬 표기 {scenario.sponsorCount}건 · 참고 정보</h4>
                      <p>
                        대가성을 투명하게 밝힌 협찬 표기 자체를 조작·의심 신호로 세지 않아요.
                        실구매 후기 비중을 가늠할 수 있도록 별도 표기합니다.
                      </p>
                    </div>
                  </div>

                  <div className="rs-policy-card amber">
                    <Image src="/figma/signal-filter.png" alt="" width={48} height={48} />
                    <div>
                      <h4>근거가 부족하면 판단 보류</h4>
                      <p>
                        유효 후기 {scenario.minCriteriaCount}건 미만 · 원문 접근 제한 · 상품 식별
                        어려움 시 억지로 판정하지 않고 사유와 확인 범위만 안내해요.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="rs-secondary-btn"
                    onClick={() => setTab("summary")}
                  >
                    리포트 요약으로 돌아가기
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
