"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useId, useRef, useState, useTransition, type FormEvent } from "react"
import { ArrowRight, Check, ImagePlus, Link2, Package, RotateCcw, X } from "lucide-react"
import { saveRequest } from "@/app/requests/actions"
import { categories } from "@/content/landing"
import { filterParams, requestHref, type RequestFilters } from "@/lib/request-filters"
import { acceptedTypes, imageLimit, imagePaths, validateImages, validateProduct, type ReviewRequest } from "@/lib/requests"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RequestImage } from "./request-detail"
import { useRequestPreview } from "./request-preview"

type Props = { record?: ReviewRequest; initialProduct?: string; filters: RequestFilters }
type Attachment = { file: File; url: string }

export function RequestForm({ record, initialProduct = "", filters }: Props) {
  const preview = useRequestPreview()
  const prefix = useId()
  const router = useRouter()
  const [product, setProduct] = useState(record?.product ?? initialProduct)
  const [category, setCategory] = useState<string>(record?.category ?? filters.category ?? "")
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [removed, setRemoved] = useState<string[]>([])
  const [broken, setBroken] = useState<string[]>([])
  const urls = useRef(new Set<string>())
  const [errors, setErrors] = useState({ product: "", category: "", image: "", save: "" })
  const imageInput = useRef<HTMLInputElement>(null)
  const requestId = useRef<string | null>(null)
  const busy = useRef(false)
  const [pending, startTransition] = useTransition()
  const originals = record ? imagePaths(record) : []
  const kept = originals.filter(path => !removed.includes(path))
  const count = kept.length + attachments.length
  const files = attachments.map(item => item.file)
  const imageError = broken.length ? "이미지를 읽을 수 없어요. 해당 사진을 빼고 다시 선택해 주세요." : errors.image
  const looksLikeLink = /^https?:\/\//i.test(product.trim())
  const backHref = requestHref(record ? "/requests/" + record.id : "/requests", filters)

  useEffect(() => {
    const previews = urls.current
    return () => {
      previews.forEach(url => URL.revokeObjectURL(url))
      previews.clear()
    }
  }, [])

  function resetDraft() {
    setProduct(record?.product ?? initialProduct)
    setCategory(record?.category ?? filters.category ?? "")
    urls.current.forEach(url => URL.revokeObjectURL(url))
    urls.current.clear()
    setAttachments([])
    setRemoved([])
    setBroken([])
    setErrors({ product: "", category: "", image: "", save: "" })
    requestId.current = null
  }

  function selectFiles(chosen: File[]) {
    const error = validateImages([...files, ...chosen], kept.length)
    setErrors(current => ({ ...current, image: error, save: "" }))
    if (error) return
    const added = chosen.map(file => {
      const url = URL.createObjectURL(file)
      urls.current.add(url)
      return { file, url }
    })
    setAttachments(current => [...current, ...added])
  }

  function discard(url: string) {
    URL.revokeObjectURL(url)
    urls.current.delete(url)
    setAttachments(current => current.filter(item => item.url !== url))
    setBroken(current => current.filter(item => item !== url))
    setErrors(current => ({ ...current, image: "", save: "" }))
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending || busy.current) return
    const value = validateProduct(product)
    const selected = categories.find(item => item === category)
    const problems = {
      product: value.error ?? "",
      category: selected ? "" : "상품 분류를 선택해 주세요.",
      image: errors.image,
      save: "",
    }
    setErrors(problems)
    if (!value.product || !selected || imageError) {
      const field = !value.product ? "product" : !selected ? "category" : "image"
      event.currentTarget.querySelector<HTMLInputElement>('input[name="' + field + '"]')?.focus()
      return
    }
    const draft = { product: value.product, category: selected, files, kept }
    const form = new FormData(event.currentTarget)
    form.delete("image")
    files.forEach(file => form.append("image", file))
    kept.forEach(path => form.append("keepImage", path))
    form.set("filters", filterParams(filters).toString())
    if (!record && !preview) {
      requestId.current ??= crypto.randomUUID()
      form.set("requestId", requestId.current)
    }
    busy.current = true
    startTransition(async () => {
      try {
        const version = record ? { id: record.id, updated_at: record.updated_at } : null
        const result = preview ? await preview.save(draft, filters, record) : await saveRequest(version, form)
        if (!result.href) {
          setErrors(current => ({ ...current, save: result.error }))
          return
        }
        // Next.js가 이전 화면을 재사용해도 다음 신청서에 사진이나 상품 정보가 남지 않도록 한다.
        resetDraft()
        router.push(result.href)
      } catch {
        setErrors(current => ({ ...current, save: "연결을 확인한 뒤 다시 저장해 주세요." }))
      } finally {
        busy.current = false
      }
    })
  }

  return (
    <>
      <div className="request-title">
        <h1>{record ? "신청 수정" : "새 검토 신청"}</h1>
        <Link className="request-nav" href={backHref} onNavigate={resetDraft}>취소</Link>
      </div>
      <Card className="request-card request-editor">
        <div className="request-intro">
          <div>
            <h2>{record ? "상품 정보를 수정해 주세요" : "어떤 상품이 궁금하세요?"}</h2>
            <p>{preview ? "상품명이나 링크를 입력하고 분류를 골라 주세요." : "누구나 볼 수 있는 목록이에요. 개인정보는 빼고 작성해 주세요."}</p>
          </div>
          <Image src="/figma/art-signal-lens.png" alt="" width={106} height={119} priority />
        </div>
        <form className="request-form" noValidate onSubmit={submit}>
          <fieldset disabled={pending}>
            <div>
              <Label className="rs-label" htmlFor={prefix + "product"}>상품명 또는 상품 링크 <span>필수</span></Label>
              <div className="request-field">
                {looksLikeLink ? <Link2 size={19} /> : <Package size={19} />}
                <Input className="request-input" id={prefix + "product"} name="product" value={product}
                  placeholder="예시 · 데일리 프로바이오틱스 30포" maxLength={300} required
                  aria-invalid={Boolean(errors.product)} aria-describedby={prefix + "product-hint"}
                  onChange={event => {
                    setProduct(event.target.value)
                    setErrors(current => ({ ...current, product: "", save: "" }))
                  }} />
              </div>
              <p id={prefix + "product-hint"} className={errors.product ? "rs-error-text" : "request-hint"} role={errors.product ? "alert" : undefined}>
                {errors.product || (looksLikeLink ? "링크에서 추가 정보와 추적용 매개변수를 제외해요." : "상품명 2~100자 또는 https://로 시작하는 주소")}
              </p>
            </div>
            <fieldset aria-describedby={errors.category ? prefix + "category-hint" : undefined}>
              <legend className="rs-label">상품 분류 <span>필수</span></legend>
              <div className="request-chips" data-invalid={Boolean(errors.category)}>
                {categories.map(item => (
                  <label key={item}>
                    <input className="sr-only" type="radio" name="category" value={item} required
                      checked={category === item}
                      onChange={() => {
                        setCategory(item)
                        setErrors(current => ({ ...current, category: "", save: "" }))
                      }} />
                    <span>{item}{category === item && <Check size={15} aria-hidden="true" />}</span>
                  </label>
                ))}
              </div>
              {errors.category && <p id={prefix + "category-hint"} className="rs-error-text" role="alert">{errors.category}</p>}
            </fieldset>
            <div>
              <Label htmlFor={prefix + "image"} className="rs-label">참고 이미지 <span>선택</span></Label>
              <input className="sr-only" ref={imageInput} name="image" id={prefix + "image"} type="file" multiple
                accept={acceptedTypes.join(",")} aria-describedby={prefix + "image-hint"} aria-invalid={Boolean(imageError)}
                onChange={event => {
                  selectFiles(Array.from(event.currentTarget.files ?? []))
                  event.currentTarget.value = ""
                }} />
              <div className="request-upload">
                <ImagePlus size={24} aria-hidden="true" />
                <div className="request-file-info">
                  <strong>이미지 {count} / {imageLimit}장</strong>
                  <span id={prefix + "image-hint"}>JPG, PNG, WebP · 장당 2MB, 새 첨부 합계 4MB까지</span>
                </div>
                <button type="button" className="request-file-button" disabled={count === imageLimit}
                  onClick={() => imageInput.current?.click()}>
                  {count ? "사진 추가" : "파일 선택"}
                </button>
              </div>
              {count > 0 && (
                <ul className="request-gallery" aria-label="첨부 이미지 미리보기">
                  {record && kept.map((path, index) => (
                    <li key={path}>
                      <RequestImage row={record} path={path} index={index} thumbnail />
                      <button type="button" aria-label={`기존 이미지 ${index + 1} 삭제`} onClick={() => {
                        setRemoved(current => [...current, path])
                        setErrors(current => ({ ...current, image: "", save: "" }))
                      }}><X size={17} /></button>
                    </li>
                  ))}
                  {attachments.map(({ url, file }, index) => (
                    <li key={url}>
                      <Image src={url} alt={`선택한 이미지 ${kept.length + index + 1} 미리보기`} width={200} height={200}
                        unoptimized onError={() => setBroken(current => [...current, url])} />
                      <button type="button" aria-label={`첨부 취소 · ${file.name}`} onClick={() => discard(url)}>
                        <X size={17} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {imageError && <p className="rs-error-text" role="alert">{imageError}</p>}
              {errors.image && (
                <button type="button" className="request-file-reset" onClick={() => setErrors(current => ({ ...current, image: "" }))}>
                  확인
                </button>
              )}
              {removed.length > 0 && (
                <button type="button" className="request-file-reset" disabled={count + removed.length > imageLimit}
                  onClick={() => {
                    setRemoved([])
                    setErrors(current => ({ ...current, image: "", save: "" }))
                  }}>
                  <RotateCcw size={15} /> 삭제 취소 ({removed.length}장)
                </button>
              )}
            </div>
          </fieldset>
          {errors.save && <p className="rs-error-text" role="alert">{errors.save}</p>}
          <Button className="rs-primary-btn" type="submit" disabled={pending}>
            {pending ? "처리 중…" : record ? "수정 내용 반영" : preview ? "체험 목록에 추가" : "신청 등록하기"}
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </form>
      </Card>
    </>
  )
}
