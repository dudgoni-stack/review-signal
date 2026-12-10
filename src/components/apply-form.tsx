"use client"

import { useState } from "react"
import { Link2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { categories, type Category } from "@/content/landing"

export function ApplyForm() {
  const [product, setProduct] = useState("데일리 프로바이오틱스 30포")
  const [category, setCategory] = useState<Category>("건강기능식품")
  const [error, setError] = useState("")
  const [receipt, setReceipt] = useState("")

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = product.trim()
    if (!value) {
      setReceipt("")
      setError("링크 또는 상품명을 입력해 주세요.")
      return
    }
    if (/^https?:\/\//i.test(value) === false && value.includes("://")) {
      setReceipt("")
      setError("링크는 http 또는 https로 시작해 주세요.")
      return
    }
    setError("")
    setReceipt("RS-예시-2048")
  }

  return (
    <Card className="surface apply-card reveal">
      <div className="form-heading">
        <span className="step">01</span>
        <h2>상품 보내기</h2>
        <span className="free-pill">무료 1건</span>
      </div>
      <form className="apply-form" onSubmit={submit}>
        <div className="field">
          <Label className="sr-only" htmlFor="product">
            상품 링크 또는 상품명
          </Label>
          <div className="product-input">
            <Link2 aria-hidden="true" />
            <Input
              id="product"
              name="product"
              value={product}
              onChange={(event) => {
                setProduct(event.target.value)
                setReceipt("")
                setError("")
              }}
              placeholder="링크 또는 상품명"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "product-error product-help" : "product-help"}
            />
          </div>
          {error ? (
            <p className="form-error" id="product-error" role="alert">
              {error}
            </p>
          ) : null}
          <p id="product-help">링크 또는 상품명 하나면 돼요.</p>
        </div>
        <div className="chips" role="group" aria-label="카테고리">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={item === category ? "is-selected" : undefined}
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
        <p className="form-note">첫 상품 무료 · 로그인 없이 · 48시간 내 목표</p>
      </form>
      {receipt ? (
        <div className="example-result" role="status">
          <p className="example-kicker">예시 접수 · 실제 신청이 아닙니다</p>
          <p>
            {category} · {product.trim()}
          </p>
          <p>접수번호 {receipt}</p>
        </div>
      ) : null}
    </Card>
  )
}
