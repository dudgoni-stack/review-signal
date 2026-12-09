"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const samples = [
  { name: "반복 문구", detail: "비슷한 문장이 여러 후기에 반복됩니다." },
  { name: "작성 시점 집중", detail: "짧은 기간에 후기가 몰려 있습니다." },
  { name: "사진 재사용", detail: "같은 이미지가 다른 글에 다시 보입니다." },
]

export function LinkPreview() {
  const [url, setUrl] = useState("")
  const [error, setError] = useState("")
  const [ready, setReady] = useState(false)

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const parsed = new URL(url.trim())
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        throw new Error("protocol")
      }
      setError("")
      setReady(true)
    } catch {
      setReady(false)
      setError("http 또는 https로 시작하는 상품 링크를 입력해 주세요.")
    }
  }

  return (
    <div className="reveal" style={{ marginTop: 48 }}>
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>상품 링크를 붙여 신호 예시를 확인합니다</CardTitle>
        </CardHeader>
        <CardContent className="px-(--card-spacing)">
          {ready ? (
            <div role="status" className="space-y-3">
              <p className="text-base text-[#4c5868]">
                입력한 링크의 실제 분석은 아직 연결되지 않았습니다. 아래는 구매 전에 보게 될 신호
                예시입니다.
              </p>
              <ul className="grid gap-3 md:grid-cols-3">
                {samples.map((item) => (
                  <li key={item.name} className="rounded-xl bg-[#edf0fc] p-4">
                    <p className="font-semibold text-[#263bc0]">{item.name}</p>
                    <p className="mt-1 text-[#4c5868]">{item.detail}</p>
                  </li>
                ))}
              </ul>
              <Button
                type="button"
                variant="outline"
                className="h-10"
                onClick={() => {
                  setReady(false)
                  setUrl("")
                }}
              >
                다른 링크 입력
              </Button>
            </div>
          ) : (
            <form className="flex flex-col gap-3 sm:flex-row sm:items-end" onSubmit={submit} noValidate>
              <div className="flex-1 space-y-2">
                <Label htmlFor="product-url">상품 링크</Label>
                <Input
                  id="product-url"
                  name="product-url"
                  type="url"
                  inputMode="url"
                  placeholder="https://"
                  value={url}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "product-url-error" : undefined}
                  className="h-11"
                  onChange={(event) => {
                    setUrl(event.target.value)
                    setError("")
                  }}
                />
              </div>
              <Button type="submit" className="h-11 bg-[#151d30] text-white hover:bg-[#23304b]">
                신호 예시 보기
              </Button>
              {error ? (
                <p id="product-url-error" className="text-sm text-destructive sm:basis-full">
                  {error}
                </p>
              ) : null}
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function HowSection() {
  return (
    <section className="participation" id="how" aria-labelledby="participation-heading">
      <div className="wrap">
        <div className="participation-heading reveal">
          <p className="section-label">
            02 <span /> HOW IT WORKS
          </p>
          <h2 id="participation-heading">
            상품 링크 하나로, <br />
            판단 근거까지.
          </h2>
          <p>
            흩어진 후기를 모으고, 신호와 경험을 <br />
            구매 전에 확인할 정보로 정리합니다.
          </p>
        </div>
        <div className="big-facts">
          {[
            ["01", "상품 링크 붙여넣기"],
            ["02", "후기의 신뢰 신호 분석"],
            ["03", "경험 요약과 원문 근거 확인"],
          ].map(([number, label]) => (
            <div className="big-fact reveal" key={number}>
              <div className="fact-number">
                {number}
                <i aria-hidden="true" />
              </div>
              <p>{label}</p>
            </div>
          ))}
        </div>
        <p className="fact-footnote">현재는 핵심 기능을 검증하는 베타 설계 단계입니다.</p>
        <LinkPreview />
      </div>
    </section>
  )
}
