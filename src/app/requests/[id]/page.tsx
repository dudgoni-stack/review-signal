import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, Pencil } from "lucide-react"
import { Card } from "@/components/ui/card"
import { RequestImage, DeleteRequest } from "@/components/request-detail"
import { getRequest } from "@/lib/requests-db"
import { formatDate } from "@/lib/requests"

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }

export default async function DetailPage({ params, searchParams }: Props) {
  const { id } = await params
  const row = await getRequest(id)
  if (!row) notFound()
  const { saved } = await searchParams
  return (
    <>
      <div className="request-title">
        <h1>신청 상세</h1>
        <Link href="/requests" className="rs-secondary-btn">목록으로</Link>
      </div>
      {(saved === "created" || saved === "updated") && (
        <p className="request-success" role="status">
          {saved === "created" ? "신청을 등록했어요." : "수정 내용을 저장했어요."}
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
          {row.image_path ? <RequestImage key={row.image_path} id={row.id} /> : <p className="request-hint">첨부한 이미지가 없어요.</p>}
        </div>
        <div className="request-actions">
          <Link className="rs-primary-btn" href={"/requests/" + row.id + "/edit"}><Pencil size={17} /> 수정하기</Link>
          <DeleteRequest id={row.id} updatedAt={row.updated_at} />
        </div>
      </Card>
    </>
  )
}
