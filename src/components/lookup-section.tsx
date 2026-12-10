"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LookupSection() {
  const [code, setCode] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = code.trim()
    if (!value) {
      setMessage("")
      setError("접수번호를 입력해 주세요.")
      return
    }
    setError("")
    setMessage(`${value} · 예시 상태: 검토 중. 실제 조회가 아닙니다.`)
  }

  return (
    <Card className="surface reveal" id="lookup">
      <h2>접수번호로 확인</h2>
      <form className="apply-form" onSubmit={submit}>
        <div className="field">
          <Label className="sr-only" htmlFor="receipt">
            접수번호
          </Label>
          <Input
            id="receipt"
            name="receipt"
            value={code}
            onChange={(event) => {
              setCode(event.target.value)
              setError("")
            }}
            placeholder="RS-예시-2048"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "receipt-error" : undefined}
          />
          {error ? (
            <p className="form-error" id="receipt-error" role="alert">
              {error}
            </p>
          ) : null}
        </div>
        <Button className="secondary-submit" type="submit" variant="outline">
          확인하기
        </Button>
      </form>
      {message ? (
        <p className="example-result" role="status">
          {message}
        </p>
      ) : null}
    </Card>
  )
}
