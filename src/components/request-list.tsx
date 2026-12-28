"use client"

import Link from "next/link"
import { ArrowRight, ImageIcon, Plus } from "lucide-react"
import { categories } from "@/content/landing"
import { Card } from "@/components/ui/card"
import { formatDate, pageSize, type ReviewRequest } from "@/lib/requests"
import { useRequestPreview } from "./request-preview"

type Props = {
  page: number
  category?: string
  deleted: boolean
  data?: { rows: ReviewRequest[]; count: number }
}

export function RequestList({ page, category, deleted, data }: Props) {
  const preview = useRequestPreview()
  const matching = preview?.rows.filter(row => !category || row.category === category) ?? []
  const count = data?.count ?? matching.length
  const last = Math.max(1, Math.ceil(count / pageSize))
  const current = Math.min(page, last)
  const rows = data?.rows ?? matching.slice((current - 1) * pageSize, current * pageSize)
  function href(next: number, filter: string | undefined = category) {
    const params = new URLSearchParams()
    if (filter) params.set("category", filter)
    if (next > 1) params.set("page", String(next))
    return params.size ? "/requests?" + params : "/requests"
  }
  return (
    <>
      <div className="request-title">
        <div><h1>후기 검토 신청</h1><p>{preview ? "체험 목록" : "공개 신청 목록"} · {count}건</p></div>
        <Link href="/requests/new" className="rs-primary-btn"><Plus size={18} /> 신청하기</Link>
      </div>
      {deleted && <p className="request-success" role="status">{preview ? "체험 목록에서 삭제했어요." : "신청을 삭제했어요."}</p>}
      <nav className="request-chips" aria-label="상품 분류">
        {["전체", ...categories].map(item => (
          <Link key={item} href={item === "전체" ? "/requests" : href(1, item)}
            aria-current={(category ?? "전체") === item ? "page" : undefined}>{item}</Link>
        ))}
      </nav>
      {rows.length === 0 ? (
        <section className="request-message">
          <h2>{category ? "이 분류에 등록된 상품이 없어요" : "아직 신청한 상품이 없어요"}</h2>
          <p>{preview ? "상품을 등록하고 상세 화면에서 수정과 삭제를 체험해 보세요." : "궁금한 상품을 등록하면 여기서 다시 확인할 수 있어요."}</p>
          <Link href="/requests/new" className="rs-primary-btn">첫 신청 작성하기</Link>
        </section>
      ) : (
        <ul className="request-list">
          {rows.map(row => (
            <li key={row.id}>
              <Link href={"/requests/" + row.id} prefetch={false}>
                <Card className="request-row">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rs-free-badge">{row.category}</span>
                      {row.image_path && <ImageIcon size={16} aria-label="이미지 첨부" />}
                    </div>
                    <h2>{row.product}</h2>
                    <time dateTime={row.created_at}>{formatDate(row.created_at)}</time>
                  </div>
                  <ArrowRight size={20} className="shrink-0 text-primary" aria-hidden="true" />
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {last > 1 && (
        <nav aria-label="목록 페이지" className="request-pages">
          {current > 1 ? <Link href={href(current - 1)}>이전</Link> : <span>이전</span>}
          <strong>{current} / {last}</strong>
          {current < last ? <Link href={href(current + 1)}>다음</Link> : <span>다음</span>}
        </nav>
      )}
    </>
  )
}
