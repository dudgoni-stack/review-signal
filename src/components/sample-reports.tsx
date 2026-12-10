"use client"

import { useState } from "react"
import Image from "next/image"

export function SampleReports() {
  const [open, setOpen] = useState(false)

  return (
    <section id="reports" className="sample-stack" aria-labelledby="sample-title">
      <article className="sample-launch">
        <Image
          src="/figma/product-probiotic.png"
          alt="데일리 프로바이오틱스 예시 상품"
          width={1024}
          height={1024}
        />
        <div>
          <p className="example-kicker">예시 · 검토 72건</p>
          <p className="sample-name">
            데일리
            <br />
            프로바이오틱스 30포
          </p>
          <button type="button" className="text-action" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            리포트 펼쳐보기 ›
          </button>
        </div>
        <p className="orbit" aria-hidden="true">
          <img src="/figma/orbit-track.svg" alt="" />
          <img src="/figma/orbit-active.svg" alt="" />
          <span>72</span>
        </p>
      </article>
      {open ? (
        <div className="example-result" role="region" aria-label="예시 리포트">
          <p className="example-kicker">예시 신호 · 실제 분석 결과가 아닙니다</p>
          <p>작성 시점이 한 주에 몰려 있고, 같은 문장이 여러 후기에 반복됩니다.</p>
          <blockquote>“일주일 먹고 속이 편해졌어요.”</blockquote>
        </div>
      ) : null}
      <div className="section-row">
        <h2 id="sample-title">다른 결과도 살펴보세요</h2>
        <p>예시 리포트</p>
      </div>
      <button type="button" className="product-tile" onClick={() => setOpen(true)}>
        <Image
          src="/figma/product-serum.png"
          alt="데일리 수분 세럼 예시 상품"
          width={1024}
          height={1024}
        />
        <span>
          <strong>데일리 수분 세럼 30ml</strong>
          <em>예시 리포트 · 유효 후기 72건</em>
          <b>뚜렷한 의심 신호 없음 →</b>
        </span>
      </button>
    </section>
  )
}
