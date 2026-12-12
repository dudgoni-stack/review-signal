"use client"

import { useState } from "react"
import { Info, Link2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { categories, type Category } from "@/content/landing"

export function HomeScreen({ onOpenReport }: { onOpenReport: () => void }) {
  const [product, setProduct] = useState("데일리 프로바이오틱스 30포")
  const [category, setCategory] = useState<Category>("건강기능식품")
  const [error, setError] = useState("")
  const [receipt, setReceipt] = useState("")
  const [planNote, setPlanNote] = useState("")

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = product.trim()
    if (!value) {
      setReceipt("")
      setError("링크 또는 상품명을 입력해 주세요.")
      return
    }
    if (value.includes("://") && /^https?:\/\//i.test(value) === false) {
      setReceipt("")
      setError("링크는 http 또는 https로 시작해 주세요.")
      return
    }
    setError("")
    setReceipt("RS-예시-2048")
  }

  return (
    <div className="screen-pad home-screen">
      <section className="editorial" aria-label="후기 너머, 근거부터">
        <div className="editorial-copy">
          <p>후기를 읽는 새로운 기준</p>
          <h2>
            후기 너머,
            <br />
            <span>근거부터.</span>
          </h2>
          <p>
            흩어진 후기 속 신호를
            <br />
            원문과 함께 확인해요.
          </p>
        </div>
        <div className="editorial-art">
          <img src="/figma/art-signal-lens.png" alt="" width={156} height={176} />
        </div>
      </section>

      <Card className="apply-card">
        <div className="form-head">
          <span className="step-badge">01</span>
          <h2>상품 보내기</h2>
          <span className="free-pill">무료 1건</span>
        </div>
        <form onSubmit={submit}>
          <div className="product-field">
            <Label className="sr-only" htmlFor="product">
              상품 링크 또는 상품명
            </Label>
            <Link2 aria-hidden="true" />
            <Input
              id="product"
              name="product"
              value={product}
              placeholder="링크 또는 상품명"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "product-error product-help" : "product-help"}
              onChange={(event) => {
                setProduct(event.target.value)
                setReceipt("")
                setError("")
              }}
            />
          </div>
          {error ? (
            <p className="form-error" id="product-error" role="alert">
              {error}
            </p>
          ) : null}
          <p className="help" id="product-help">
            링크 또는 상품명 하나면 돼요.
          </p>
          <div className="chips" role="group" aria-label="카테고리">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={item === category ? "chip is-selected" : "chip"}
                aria-pressed={item === category}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <Button className="apply-submit" type="submit">
            첫 리포트 무료로 신청하기 →
          </Button>
          <p className="help">첫 상품 무료 · 로그인 없이 · 48시간 내 목표</p>
        </form>
        {receipt ? (
          <div className="example-result" role="status">
            <p>예시 접수 · 실제 신청이 아닙니다</p>
            <p>
              {category} · {product.trim()}
            </p>
            <p>접수번호 {receipt}. 분석을 실행하지 않았습니다.</p>
          </div>
        ) : null}
      </Card>

      <button type="button" className="sample-launch" onClick={onOpenReport}>
        <img src="/figma/product-probiotic.png" alt="" width={64} height={88} />
        <span>
          <span className="sample-kicker">예시 · 검토 72건</span>
          <strong>
            데일리
            <br />
            프로바이오틱스 30포
          </strong>
          <span className="sample-action">리포트 펼쳐보기 ›</span>
        </span>
        <span className="mini-orbit" aria-hidden="true">
          <img src="/figma/mini-orbit-track.svg" alt="" width={66} height={66} />
          <img src="/figma/mini-orbit-active.svg" alt="" width={66} height={66} />
          <strong>72</strong>
        </span>
      </button>

      <section className="more-examples">
        <div className="section-head">
          <h2>다른 결과도 살펴보세요</h2>
          <p>예시 리포트</p>
        </div>
        <button type="button" className="product-tile" onClick={onOpenReport}>
          <img src="/figma/product-serum.png" alt="" width={88} height={104} />
          <span>
            <strong>데일리 수분 세럼 30ml</strong>
            <span className="product-meta">예시 리포트 · 유효 후기 72건</span>
            <span className="sample-action">뚜렷한 의심 신호 없음 →</span>
          </span>
        </button>
      </section>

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
        <button type="button" className="secondary-button" onClick={() => setPlanNote("예시 안내입니다. 결제나 신청은 진행하지 않습니다.")}>
          다음 리포트 사전 신청
        </button>
        {planNote ? (
          <p className="example-result" role="status">
            {planNote}
          </p>
        ) : null}
      </section>

      <p className="trust">
        <Info aria-hidden="true" />
        <span>
          <strong>신호 없음 ≠ 보증</strong> · 근거 부족 시 판단 보류
        </span>
      </p>
    </div>
  )
}
