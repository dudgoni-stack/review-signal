import Link from "next/link"
import { ArrowRight, ImageIcon, Plus } from "lucide-react"
import { redirect } from "next/navigation"
import { categories } from "@/content/landing"
import { Card } from "@/components/ui/card"
import { formatDate, pageSize } from "@/lib/requests"
import { listRequests } from "@/lib/requests-db"

type Search = { page?: string; category?: string; deleted?: string }

export default async function RequestsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const query = await searchParams
  const category = categories.find(value => value === query.category)
  const number = Number(query.page)
  const page = Number.isInteger(number) && number > 0 && number < 1_000_000 ? number : 1
  const { rows, count } = await listRequests(page, category)
  const last = Math.max(1, Math.ceil(count / pageSize))
  function href(next: number, filter: string | undefined = category) {
    const params = new URLSearchParams()
    if (filter) params.set("category", filter)
    if (next > 1) params.set("page", String(next))
    return params.size ? "/requests?" + params : "/requests"
  }
  if (page > last) redirect(href(last))
  return (
    <>
      <div className="request-title">
        <div><h1>후기 검토 신청</h1><p>공개 신청 목록 · {count}건</p></div>
        <Link href="/requests/new" className="rs-primary-btn"><Plus size={18} /> 신청하기</Link>
      </div>
      {query.deleted === "1" && <p className="request-success" role="status">신청을 삭제했어요.</p>}
      <nav className="request-chips" aria-label="상품 분류">
        {["전체", ...categories].map(item => (
          <Link key={item} href={item === "전체" ? "/requests" : href(1, item)}
            aria-current={(category ?? "전체") === item ? "page" : undefined}>{item}</Link>
        ))}
      </nav>
      {rows.length === 0 ? (
        <section className="request-message">
          <h2>{category ? "이 분류에 등록된 상품이 없어요" : "아직 신청한 상품이 없어요"}</h2>
          <p>궁금한 상품을 등록하면 여기서 다시 확인할 수 있어요.</p>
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
          {page > 1 ? <Link href={href(page - 1)}>이전</Link> : <span>이전</span>}
          <strong>{page} / {last}</strong>
          {page < last ? <Link href={href(page + 1)}>다음</Link> : <span>다음</span>}
        </nav>
      )}
    </>
  )
}
