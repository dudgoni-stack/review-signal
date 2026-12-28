"use client"

import Link from "next/link"
import { ArrowUpRight, Pencil } from "lucide-react"
import { Card } from "@/components/ui/card"
import { RequestImage, DeleteRequest } from "@/components/request-detail"
import { RequestForm } from "@/components/request-form"
import { useRequestPreview } from "@/components/request-preview"
import { formatDate, type ReviewRequest } from "@/lib/requests"
import NotFound from "@/app/requests/not-found"

type Props = { id: string; record?: ReviewRequest; saved?: string; edit?: boolean }

export function RequestView({ id, record, saved, edit }: Props) {
  const preview = useRequestPreview()
  const row = record ?? preview?.rows.find(item => item.id === id)
  if (!row) return <NotFound />
  if (edit) return <RequestForm key={row.updated_at} record={row} />
  return (
    <>
      <div className="request-title">
        <h1>신청 상세</h1>
        <Link href="/requests" className="rs-secondary-btn">목록으로</Link>
      </div>
      {(saved === "created" || saved === "updated") && (
        <p className="request-success" role="status">
          {saved === "created" ? (preview ? "체험 목록에 추가했어요." : "신청을 등록했어요.") : "수정 내용을 반영했어요."}
        </p>
      )}
      <Card className="request-card">
        <div><span className="rs-free-badge">{row.category}</span></div>
        <h2 className="request-product">{row.product}</h2>
        {/^https?:\/\//i.test(row.product) && (
          <a href={row.product} rel="noopener noreferrer" target="_blank" className="request-nav text-primary">
            상품 페이지 열기 <ArrowUpRight size={16} />
          </a>
        )}
        <dl className="request-meta">
          <div><dt>등록일</dt><dd>{formatDate(row.created_at)}</dd></div>
          <div><dt>수정일</dt><dd>{formatDate(row.updated_at)}</dd></div>
        </dl>
        <div>
          <h3 className="rs-label">참고 이미지</h3>
          <RequestImage key={row.image_path} row={row} />
        </div>
        <div className="request-actions">
          <Link className="rs-primary-btn" href={"/requests/" + row.id + "/edit"}><Pencil size={17} /> 수정하기</Link>
          <DeleteRequest row={row} />
        </div>
      </Card>
    </>
  )
}
