"use client"

import Link from "next/link"
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, Pencil } from "lucide-react"
import { Card } from "@/components/ui/card"
import { RequestImage, DeleteRequest, LikeButton } from "@/components/request-detail"
import { RequestForm } from "@/components/request-form"
import { useRequestPreview } from "@/components/request-preview"
import { formatDate, imagePaths, type Likes, type ReviewRequest } from "@/lib/requests"
import { requestHref, type RequestFilters } from "@/lib/request-filters"
import NotFound from "@/app/requests/not-found"

type Props = { id: string; record?: ReviewRequest; likes?: Likes; saved?: string; edit?: boolean; filters: RequestFilters }

export function RequestView({ id, record, likes, saved, edit, filters }: Props) {
  const preview = useRequestPreview()
  const row = record ?? preview?.rows.find(item => item.id === id)
  if (!row) return <NotFound />
  if (edit) return <RequestForm key={row.updated_at} record={row} filters={filters} />
  const paths = imagePaths(row)
  const isLink = /^https?:\/\//i.test(row.product)
  return (
    <>
      <div className="request-title">
        <h1>신청 상세</h1>
        <Link href={requestHref("/requests", filters)} className="request-nav"><ArrowLeft size={17} /> 목록으로</Link>
      </div>
      {(saved === "created" || saved === "updated") && (
        <p className="request-success" role="status">
          <CheckCircle2 size={18} aria-hidden="true" />
          {saved === "created" ? (preview ? "체험 목록에 추가했어요." : "신청을 등록했어요.") : "수정 내용을 반영했어요."}
        </p>
      )}
      <Card className="request-card request-detail">
        <div className="request-info">
          <div className="request-summary">
            <span className="rs-free-badge">{row.category}</span>
            {likes && <LikeButton key={row.id} id={row.id} initial={likes} />}
          </div>
          <h2 className="request-product">{row.product}</h2>
          {isLink && (
            <a href={row.product} rel="noopener noreferrer" target="_blank" className="request-nav text-primary">
              상품 페이지 열기 <ArrowUpRight size={16} />
            </a>
          )}
          <dl className="request-meta">
            <div><dt><CalendarDays size={15} /> 등록일</dt><dd>{formatDate(row.created_at)}</dd></div>
            {row.updated_at !== row.created_at && (
              <div><dt><Pencil size={15} /> 수정일</dt><dd>{formatDate(row.updated_at)}</dd></div>
            )}
          </dl>
        </div>
        <div className="request-evidence">
          <h3 className="rs-label">참고 이미지{paths.length > 0 && ` · ${paths.length}장`}</h3>
          {paths.length < 2 ? <RequestImage key={row.image_path} row={row} /> : (
            <ul className="request-gallery" aria-label="참고 이미지 목록">
              {paths.map((path, index) => (
                <li key={path}><RequestImage row={row} path={path} index={index} /></li>
              ))}
            </ul>
          )}
        </div>
        <div className="request-actions">
          <Link className="rs-primary-btn" href={requestHref("/requests/" + row.id + "/edit", filters)}><Pencil size={17} /> 수정하기</Link>
          <DeleteRequest row={row} filters={filters} />
        </div>
      </Card>
    </>
  )
}
