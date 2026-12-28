"use client"

import Link from "next/link"
import { useRef, useState, useTransition, type FormEvent } from "react"
import { ImagePlus, Save } from "lucide-react"
import { saveRequest } from "@/app/requests/actions"
import { categories } from "@/content/landing"
import { acceptedTypes, validateImage, validateProduct, type ReviewRequest } from "@/lib/requests"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RequestImage } from "./request-detail"
import { useRequestPreview } from "./request-preview"

type Props = { record?: ReviewRequest; initialProduct?: string }

export function RequestForm({ record, initialProduct = "" }: Props) {
  const preview = useRequestPreview()
  const [product, setProduct] = useState(record?.product ?? initialProduct)
  const [category, setCategory] = useState<string>(record?.category ?? "")
  const [message, setMessage] = useState("")
  const [file, setFile] = useState<File>()
  const imageInput = useRef<HTMLInputElement>(null)
  const [removeImage, setRemoveImage] = useState(false)
  const requestId = useRef<string | null>(null)
  const busy = useRef(false)
  const version = record ? { id: record.id, updated_at: record.updated_at } : null
  const [pending, startTransition] = useTransition()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending || busy.current) return
    const value = validateProduct(product)
    const selected = categories.find(item => item === category)
    const problem = value.error || (!selected ? "상품 분류를 선택해 주세요." : "") || validateImage(file)
    if (problem || !value.product || !selected) {
      setMessage(problem)
      return
    }

    const form = new FormData(event.currentTarget)
    const draft = { product: value.product, category: selected, image: file, removeImage }
    // 빈 파일 입력도 브라우저가 파일 객체로 전송하므로, 선택하지 않은 첨부는 제외한다.
    if (!file) form.delete("image")
    if (!record && !preview) {
      requestId.current ??= crypto.randomUUID()
      form.set("requestId", requestId.current)
    }
    setMessage("")
    busy.current = true
    startTransition(async () => {
      try {
        if (preview) {
          setMessage(await preview.save(draft, record))
        } else {
          const result = await saveRequest(version, form)
          setMessage(result.error)
        }
      } finally {
        busy.current = false
      }
    })
  }

  return (
    <>
      <div className="request-title">
        <h1>{record ? "신청 수정" : "새 검토 신청"}</h1>
        <Link className="rs-secondary-btn" href={record ? "/requests/" + record.id : "/requests"}>취소</Link>
      </div>
      <Card className="request-card">
        {!preview && <p className="request-notice">누구나 볼 수 있는 테스트 목록이에요. 개인정보를 뺀 상품명과 이미지로 신청해 주세요.</p>}
        <form className="request-form" noValidate onSubmit={submit}>
          <fieldset disabled={pending}>
            <div>
              <Label className="rs-label" htmlFor="product">상품명 또는 상품 링크</Label>
              <Input className="request-input" id="product" name="product" value={product}
                placeholder="예시 상품명 또는 https://로 시작하는 링크" maxLength={300} required
                onChange={event => { setProduct(event.target.value); setMessage("") }} />
            </div>
            <fieldset>
              <legend className="rs-label">상품 분류</legend>
              <div className="request-chips">
                {categories.map(item => (
                  <label key={item}>
                    <input className="sr-only" type="radio" name="category" value={item} required
                      checked={category === item} onChange={() => { setCategory(item); setMessage("") }} />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <Label htmlFor="image" className="rs-label"><ImagePlus size={17} /> 참고 이미지 (선택)</Label>
              <Input className="request-input" ref={imageInput} name="image" id="image" type="file" accept={acceptedTypes.join(",")}
                onChange={event => {
                  const chosen = event.target.files?.[0]
                  setFile(chosen)
                  setMessage(validateImage(chosen))
                  if (chosen) setRemoveImage(false)
                }} />
              <p className="request-hint">JPG, PNG, WebP 중 한 장 · 최대 2MB</p>
              {file && (
                <div className="request-hint flex items-center gap-2">
                  <span className="min-w-0 break-all">{file.name}</span>
                  <button className="shrink-0 font-semibold text-primary" type="button" onClick={() => {
                    setFile(undefined)
                    setMessage("")
                    if (imageInput.current) imageInput.current.value = ""
                  }}>첨부 취소</button>
                </div>
              )}
              {record?.image_path && !file && (
                <div className="mt-4">
                  {!removeImage && <RequestImage row={record} />}
                  <label className="mt-3 flex items-center gap-2">
                    <input type="checkbox" name="removeImage" value="yes" checked={removeImage}
                      onChange={event => setRemoveImage(event.target.checked)} />
                    기존 이미지 삭제
                  </label>
                </div>
              )}
            </div>
          </fieldset>
          {message && <p className="rs-error-text" role="alert">{message}</p>}
          <Button className="rs-primary-btn" type="submit" disabled={pending}>
            <Save size={17} /> {pending ? "처리 중…" : record ? "수정 내용 반영" : preview ? "체험 목록에 추가" : "신청 등록하기"}
          </Button>
        </form>
      </Card>
    </>
  )
}
