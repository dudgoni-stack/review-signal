"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2, Clock3, Link2, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  categories,
  DEMO_RECEIPT_CODE,
  lookupTimeline,
  type Category,
} from "@/content/landing"

const sampleInputs = [
  { label: "프로바이오틱스 예시", value: "데일리 프로바이오틱스 30포", category: "건강기능식품" as Category },
  { label: "수분 세럼 예시", value: "데일리 수분 세럼 30ml", category: "화장품·기타" as Category },
] as const

export function ApplyLookupSection() {
  const [product, setProduct] = useState("데일리 프로바이오틱스 30포")
  const [category, setCategory] = useState<Category>("건강기능식품")
  const [applyError, setApplyError] = useState("")
  const [submittedItem, setSubmittedItem] = useState<{
    product: string
    category: Category
    code: string
  } | null>(null)

  const [lookupCode, setLookupCode] = useState(DEMO_RECEIPT_CODE)
  const [lookupState, setLookupState] = useState<"found" | "not_found" | "empty">("found")

  function handleApply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = product.trim()
    if (!trimmed) {
      setSubmittedItem(null)
      setApplyError("상품 페이지 링크 또는 상품명을 입력해 주세요.")
      return
    }
    if (trimmed.includes("://") && !/^https?:\/\//i.test(trimmed)) {
      setSubmittedItem(null)
      setApplyError("링크를 입력할 때는 http:// 또는 https://로 시작해 주세요.")
      return
    }

    setApplyError("")
    setSubmittedItem({
      product: trimmed,
      category,
      code: DEMO_RECEIPT_CODE,
    })
  }

  function runLookup(rawCode: string) {
    const normalized = rawCode.trim().toUpperCase()
    if (!normalized) {
      setLookupState("empty")
      return
    }
    if (normalized === DEMO_RECEIPT_CODE || normalized === "RS-예시-2048") {
      setLookupState("found")
      return
    }
    setLookupState("not_found")
  }

  function handleLookupSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    runLookup(lookupCode)
  }

  function syncReceiptToLookup(code: string) {
    setLookupCode(code)
    setLookupState("found")
    document.getElementById("lookup")?.scrollIntoView({ behavior: "smooth", block: "nearest" })
  }

  return (
    <section id="apply" className="rs-section reveal" aria-labelledby="apply-heading">
      <div className="rs-container">
        <div className="rs-section-header">
          <span className="rs-kicker">TRY DEMO FLOW</span>
          <h2 id="apply-heading" className="rs-section-title">
            무료 첫 리포트 신청부터 진행 조회까지
            <br className="hidden sm:inline" /> 한 화면에서 체험해 보세요
          </h2>
          <p className="rs-section-desc">
            실제 분석 API를 호출하거나 개인정보를 수집하지 않고, 접수부터 원문 대조 진행 확인까지의
            사용자 흐름을 즉시 확인하실 수 있습니다.
          </p>
        </div>

        <div className="rs-apply-grid">
          <Card className="rs-form-card">
            <CardHeader className="pb-3">
              <div className="rs-form-header-row">
                <span className="rs-step-badge">01</span>
                <CardTitle className="rs-form-title">상품 보내기</CardTitle>
                <span className="rs-free-badge">첫 상품 무료 1건</span>
              </div>
              <p className="rs-form-sub">
                고민 중인 상품 페이지 링크 또는 상품명 중 편한 것 하나만 입력해 주세요.
              </p>
            </CardHeader>

            <CardContent className="flex flex-col gap-4">
              <div className="rs-preset-row" role="group" aria-label="빠른 예시 채우기">
                <span className="rs-preset-label">빠른 예시:</span>
                {sampleInputs.map((sample) => (
                  <button
                    key={sample.label}
                    type="button"
                    className="rs-mini-chip"
                    onClick={() => {
                      setProduct(sample.value)
                      setCategory(sample.category)
                      setApplyError("")
                      setSubmittedItem(null)
                    }}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleApply} className="flex flex-col gap-4" noValidate>
                <div>
                  <Label htmlFor="product-input" className="rs-label">
                    상품 링크 또는 상품명
                  </Label>
                  <div className={`rs-input-shell ${applyError ? "has-error" : ""}`}>
                    <Link2 aria-hidden="true" />
                    <Input
                      id="product-input"
                      name="product"
                      value={product}
                      placeholder="예: https://... 또는 데일리 프로바이오틱스 30포"
                      aria-invalid={applyError ? true : undefined}
                      aria-describedby={applyError ? "apply-error" : "apply-hint"}
                      onChange={(e) => {
                        setProduct(e.target.value)
                        setApplyError("")
                      }}
                      className="rs-clean-input"
                    />
                  </div>
                  {applyError ? (
                    <p id="apply-error" className="rs-error-text" role="alert">
                      {applyError}
                    </p>
                  ) : (
                    <p id="apply-hint" className="rs-hint-text">
                      첫 상품 무료 · 로그인 없이 접수 · 48시간 이내 전달 목표
                    </p>
                  )}
                </div>

                <div>
                  <span className="rs-label">카테고리 선택</span>
                  <div className="rs-category-chips" role="group" aria-label="상품 카테고리">
                    {categories.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={`rs-cat-chip ${category === item ? "is-selected" : ""}`}
                        aria-pressed={category === item}
                        onClick={() => setCategory(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <Button type="submit" className="rs-submit-btn">
                  <span>첫 리포트 무료로 신청하기</span>
                  <ArrowRight aria-hidden="true" />
                </Button>
              </form>

              {submittedItem ? (
                <div className="rs-receipt-box" role="status">
                  <div className="rs-receipt-head">
                    <CheckCircle2 aria-hidden="true" />
                    <div>
                      <strong>예시 접수가 완료됐어요</strong>
                      <span>실제 서버 저장·분석은 실행되지 않는 데모 화면입니다.</span>
                    </div>
                  </div>
                  <div className="rs-receipt-code-row">
                    <span>예시 접수번호</span>
                    <code>{submittedItem.code}</code>
                  </div>
                  <p className="rs-receipt-meta">
                    선택 항목: {submittedItem.category} · {submittedItem.product}
                  </p>
                  <div className="rs-receipt-steps" aria-label="접수 이후 단계">
                    <span className="is-done">1 접수 완료</span>
                    <span>→</span>
                    <span>2 원문 확인</span>
                    <span>→</span>
                    <span>3 리포트 전달</span>
                  </div>
                  <button
                    type="button"
                    className="rs-inline-jump"
                    onClick={() => syncReceiptToLookup(submittedItem.code)}
                  >
                    이 접수번호로 진행 상황 조회하기 →
                  </button>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <Card id="lookup" className="rs-form-card">
            <CardHeader className="pb-3">
              <div className="rs-form-header-row">
                <span className="rs-step-badge is-navy">02</span>
                <CardTitle className="rs-form-title">접수번호로 진행 조회</CardTitle>
                <span className="rs-time-badge">
                  <Clock3 aria-hidden="true" />
                  48시간 목표
                </span>
              </div>
              <p className="rs-form-sub">
                발급받은 접수번호를 입력하면 4단계 원문 검토 현황을 확인할 수 있습니다.
              </p>
            </CardHeader>

            <CardContent className="flex flex-col gap-4">
              <div className="rs-preset-row" role="group" aria-label="조회 번호 예시 선택">
                <span className="rs-preset-label">번호 테스트:</span>
                <button
                  type="button"
                  className={`rs-mini-chip ${lookupCode === DEMO_RECEIPT_CODE ? "is-selected" : ""}`}
                  onClick={() => {
                    setLookupCode(DEMO_RECEIPT_CODE)
                    setLookupState("found")
                  }}
                >
                  {DEMO_RECEIPT_CODE} (검토 중)
                </button>
                <button
                  type="button"
                  className={`rs-mini-chip ${lookupCode === "RS-EX-9999" ? "is-selected" : ""}`}
                  onClick={() => {
                    setLookupCode("RS-EX-9999")
                    setLookupState("not_found")
                  }}
                >
                  RS-EX-9999 (오류 예시)
                </button>
              </div>

              <form onSubmit={handleLookupSubmit} className="rs-lookup-form" noValidate>
                <Label htmlFor="receipt-input" className="sr-only">
                  접수번호 입력
                </Label>
                <div
                  className={`rs-input-shell flex-1 ${
                    lookupState === "not_found" || lookupState === "empty" ? "has-error" : ""
                  }`}
                >
                  <Search aria-hidden="true" />
                  <Input
                    id="receipt-input"
                    name="receipt"
                    value={lookupCode}
                    placeholder="예: RS-EX-1103"
                    onChange={(e) => setLookupCode(e.target.value)}
                    className="rs-clean-input"
                  />
                </div>
                <Button type="submit" variant="outline" className="rs-lookup-btn">
                  조회하기
                </Button>
              </form>

              {lookupState === "empty" ? (
                <p className="rs-error-text" role="alert">
                  접수번호를 입력해 주세요. 예시 번호 {DEMO_RECEIPT_CODE}으로 체험할 수 있습니다.
                </p>
              ) : null}

              {lookupState === "not_found" ? (
                <div className="rs-lookup-error-card" role="alert">
                  <strong>확인할 수 없는 번호예요.</strong>
                  <p>
                    오타가 없는지 확인하거나, 상단 <code>{DEMO_RECEIPT_CODE} (검토 중)</code> 칩을
                    눌러 예시 진행 화면을 확인해 보세요.
                  </p>
                </div>
              ) : null}

              {lookupState === "found" ? (
                <div className="rs-timeline-card" role="status">
                  <div className="rs-timeline-head">
                    <div>
                      <span className="rs-timeline-code">{DEMO_RECEIPT_CODE} · 예시 진행 현황</span>
                      <h4>현재 원문 대조 단계가 진행 중이에요</h4>
                    </div>
                    <span className="rs-tone-pill tone-blue">검토 중</span>
                  </div>

                  <ol className="rs-timeline-list">
                    {lookupTimeline.map((item) => (
                      <li key={item.step} className={`rs-timeline-item is-${item.status}`}>
                        <span className="rs-timeline-dot" aria-hidden="true">
                          {item.step}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="rs-timeline-title-row">
                            <strong>{item.title}</strong>
                            <span className={`rs-state-tag is-${item.status}`}>{item.state}</span>
                          </div>
                          <p>{item.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
