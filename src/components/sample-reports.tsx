"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

type ExampleId = "probiotic" | "serum"

export function SampleReports() {
  const [open, setOpen] = useState<ExampleId | null>(null)

  function toggle(next: ExampleId) {
    setOpen((current) => (current === next ? null : next))
  }

  useEffect(() => {
    if (!open) return
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById("example-summary")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    })
  }, [open])

  return (
    <section id="reports" className="sample-stack reveal" aria-labelledby="sample-title">
      <article className="sample-launch">
        <Image
          src="/figma/product-probiotic.png"
          alt="데일리 프로바이오틱스 예시 상품"
          width={1024}
          height={1024}
          sizes="64px"
        />
        <div>
          <p className="example-kicker">예시 · 검토 72건</p>
          <p className="sample-name">
            데일리
            <br />
            프로바이오틱스 30포
          </p>
          <button
            type="button"
            className="text-action"
            aria-expanded={open === "probiotic"}
            aria-controls="example-summary"
            onClick={() => toggle("probiotic")}
          >
            리포트 펼쳐보기 ›
          </button>
        </div>
        <p className="orbit" aria-hidden="true">
          <img src="/figma/orbit-track.svg" alt="" />
          <img src="/figma/orbit-active.svg" alt="" />
          <span>72</span>
        </p>
      </article>
      <div className="section-row">
        <h2 id="sample-title">다른 결과도 살펴보세요</h2>
        <p>예시 리포트</p>
      </div>
      <button
        type="button"
        className="product-tile"
        aria-expanded={open === "serum"}
        aria-controls="example-summary"
        onClick={() => toggle("serum")}
      >
        <Image
          src="/figma/product-serum.png"
          alt="데일리 수분 세럼 예시 상품"
          width={1024}
          height={1024}
          sizes="88px"
        />
        <span>
          <strong>데일리 수분 세럼 30ml</strong>
          <em>예시 리포트 · 유효 후기 72건</em>
          <b>뚜렷한 의심 신호 없음 →</b>
        </span>
      </button>
      {open ? <ExampleSummary id="example-summary" kind={open} /> : null}
    </section>
  )
}

function ExampleSummary({ id, kind }: { id: string; kind: ExampleId }) {
  return (
    <div className="report-summary" id={id} role="region" aria-label="예시 리포트 요약">
      <p className="example-kicker">예시 리포트 · 실제 분석 결과가 아닙니다</p>
      {kind === "probiotic" ? <ProbioticSummary /> : <SerumSummary />}
    </div>
  )
}

function ProbioticSummary() {
  return (
    <>
      <article className="summary-orbit">
        <div>
          <p className="example-kicker">예시 · 검토 완료</p>
          <p className="summary-title">후기 검토 범위</p>
          <div className="coverage-pills">
            <p>
              <span>확보</span>
              <strong>80건</strong>
            </p>
            <p>
              <span>제외</span>
              <strong>8건</strong>
            </p>
          </div>
        </div>
        <p className="summary-ring" aria-hidden="true">
          <img src="/figma/orbit-track.svg" alt="" />
          <img src="/figma/orbit-active.svg" alt="" />
          <span>
            72<small>건</small>
          </span>
        </p>
      </article>
      <div className="summary-heading">
        <p>확인할 신호 2가지</p>
        <span>항목 간 중복 포함</span>
      </div>
      <div className="signal-grid">
        <article className="signal-card signal-warn">
          <p>반복 표현</p>
          <strong>9건</strong>
        </article>
        <article className="signal-card signal-time">
          <p>작성 시점</p>
          <strong>12건</strong>
        </article>
      </div>
      <p className="summary-note">
        작성 시점이 한 주에 몰려 있고, 같은 문장이 여러 후기에 반복됩니다.
      </p>
      <div className="summary-heading">
        <p>참고 정보</p>
        <span>진위 판단과 구분해요</span>
      </div>
      <div className="signal-grid">
        <article className="signal-card signal-plain">
          <p>협찬 표기</p>
          <strong>6건</strong>
        </article>
        <article className="signal-card signal-plain">
          <p>검토 제외</p>
          <strong>8건</strong>
        </article>
      </div>
      <blockquote className="summary-quote">
        <p>
          <span>근거 미리보기</span>
          <span>예시 · 판매처 A</span>
        </p>
        <p>
          매일 챙겨 먹기 편해요.
          <br />
          <mark>포장이 깔끔</mark>해서 만족해요.
        </p>
      </blockquote>
      <p className="summary-hold">
        <strong>보류 이유 · 예시</strong>
        협찬 표기 6건은 참고 정보예요. 표기 자체를 의심 신호로 세지 않고, 근거가 부족하면 판단을 보류해요.
      </p>
    </>
  )
}

function SerumSummary() {
  return (
    <>
      <article className="summary-orbit">
        <div>
          <p className="example-kicker">예시 · 데일리 수분 세럼 30ml</p>
          <p className="summary-title">뚜렷한 의심 신호 없음</p>
        </div>
      </article>
      <p className="summary-hold">
        <strong>보류 이유 · 예시</strong>
        반복 표현이나 작성 시점처럼 살펴볼 신호가 뚜렷하지 않아 판단을 보류해요. 신호 없음은 보증이 아닙니다.
      </p>
    </>
  )
}
