"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState, useTransition } from "react"
import { ArrowDownWideNarrow, ChevronLeft, ChevronRight, Package, Plus, Search, X } from "lucide-react"
import { moreRequests } from "@/app/requests/actions"
import { categories } from "@/content/landing"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { filterParams, requestHref, type RequestFilters } from "@/lib/request-filters"
import { formatDate, pageSize, type ReviewRequest } from "@/lib/requests"
import { RequestImage } from "./request-detail"
import { useRequestPreview } from "./request-preview"

type Props = {
  filters: RequestFilters
  deleted: boolean
  data?: { rows: ReviewRequest[]; count: number }
}

function SearchBar({ filters }: { filters: RequestFilters }) {
  const router = useRouter()
  const [value, setValue] = useState(filters.q)
  const [pending, startTransition] = useTransition()
  function go(q: string, oldest = filters.oldest) {
    startTransition(() => router.push(requestHref("/requests", { ...filters, q: q.trim(), oldest, page: 1 })))
  }

  return (
    <div className="request-toolbar">
      <form className="request-search" role="search" onSubmit={event => {
        event.preventDefault()
        go(value)
      }}>
        <Search size={18} aria-hidden="true" />
        <Input type="search" name="q" aria-label="상품명 또는 링크 검색" placeholder="상품명 또는 링크 검색"
          maxLength={100} value={value} onChange={event => setValue(event.target.value)} />
        {(value || filters.q) && (
          <button type="button" aria-label="검색어 지우기" onClick={() => {
            setValue("")
            if (filters.q) go("")
          }}><X size={17} /></button>
        )}
        <button type="submit" disabled={pending}>{pending ? "검색 중" : "검색"}</button>
      </form>
      <label className="request-sort">
        <ArrowDownWideNarrow size={17} aria-hidden="true" />
        <select aria-label="신청 정렬" value={filters.oldest ? "oldest" : "latest"}
          onChange={event => go(filters.q, event.target.value === "oldest")}>
          <option value="latest">최신순</option>
          <option value="oldest">오래된 순</option>
        </select>
      </label>
    </div>
  )
}

function RequestFeed({ data, filters }: { data: NonNullable<Props["data"]>; filters: RequestFilters }) {
  const [pages, setPages] = useState([{ page: filters.page, rows: data.rows }])
  const [count, setCount] = useState(data.count)
  const [error, setError] = useState(false)
  const [pending, startTransition] = useTransition()
  const sentinel = useRef<HTMLButtonElement>(null)
  const next = pages[pages.length - 1].page + 1
  const last = Math.max(1, Math.ceil(count / pageSize))
  const load = useCallback(() => {
    if (pending || next > last) return
    setError(false)
    startTransition(async () => {
      try {
        const query = filterParams({ ...filters, page: next })
        const result = await moreRequests(Object.fromEntries(query))
        setCount(result.count)
        setPages(current => {
          if (current.some(item => item.page === next)) return current
          const seen = new Set(current.flatMap(item => item.rows.map(row => row.id)))
          return [...current, { page: next, rows: result.rows.filter(row => !seen.has(row.id)) }]
        })
      } catch {
        setError(true)
      }
    })
  }, [filters, last, next, pending])

  useEffect(() => {
    if (!sentinel.current || error || pending || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) load()
    }, { rootMargin: "140px" })
    observer.observe(sentinel.current)
    return () => observer.disconnect()
  }, [load, error, pending])

  return (
    <>
      <ul className="request-list" aria-busy={pending}>
        {pages.map(({ page, rows }) => <Rows key={page} rows={rows} filters={{ ...filters, page }} />)}
      </ul>
      {next <= last && (
        <button ref={sentinel} type="button" className="request-more" disabled={pending} onClick={load}>
          {pending ? "다음 신청을 불러오는 중…" : error ? "불러오지 못했어요. 다시 시도" : "더 보기"}
        </button>
      )}
      {pages.length > 1 && <p className="request-feed-status" role="status">
        {next > last ? "마지막 신청까지 확인했어요." : `${next - 1}페이지까지 표시했어요.`}
      </p>}
    </>
  )
}

function Rows({ rows, filters }: { rows: ReviewRequest[]; filters: RequestFilters }) {
  return rows.map(row => (
    <li key={row.id}>
      <Link href={requestHref("/requests/" + row.id, filters)} prefetch={false}>
        <Card className="request-row">
          <div className="request-thumbnail">
            {row.image_path ? <RequestImage key={row.image_path} row={row} thumbnail /> : <Package size={24} aria-hidden="true" />}
            {row.extra_images.length > 0 && <span>{row.extra_images.length + 1}장</span>}
          </div>
          <div className="min-w-0">
            <span className="rs-free-badge">{row.category}</span>
            <h2>{row.product}</h2>
            <time dateTime={row.created_at}>{formatDate(row.created_at)}</time>
          </div>
          <ChevronRight size={19} className="request-chevron" aria-hidden="true" />
        </Card>
      </Link>
    </li>
  ))
}

export function RequestList({ filters, deleted, data }: Props) {
  const preview = useRequestPreview()
  const { page, q, category, oldest } = filters
  const matching = preview?.rows.filter(row =>
    (!category || row.category === category) && row.product.toLowerCase().includes(q.toLowerCase())
  ) ?? []
  if (oldest) matching.reverse()
  const count = data?.count ?? matching.length
  const last = Math.max(1, Math.ceil(count / pageSize))
  const current = Math.min(page, last)
  const rows = data?.rows ?? matching.slice((current - 1) * pageSize, current * pageSize)
  const active = Boolean(q || category)
  const newHref = requestHref("/requests/new", filters)

  return (
    <>
      <div className="request-title">
        <h1>신청 목록 <span>{count}건</span></h1>
        {(count > 0 || active) && <Link href={newHref} className="rs-primary-btn"><Plus size={18} /> 새 신청</Link>}
      </div>
      {deleted && <p className="request-success" role="status">신청을 삭제했어요.</p>}
      {(count > 0 || active) && <div className="request-filters">
        <SearchBar filters={filters} key={q} />
        <nav className="request-chips" aria-label="상품 분류">
          {["전체", ...categories].map(item => (
            <Link key={item} href={requestHref("/requests", {
              ...filters, category: categories.find(value => value === item), page: 1,
            })} aria-current={(category ?? "전체") === item ? "page" : undefined}>{item}</Link>
          ))}
        </nav>
        {active && (
          <div className="request-results" role="status">
            <span>{[category, q && "“" + q + "”"].filter(Boolean).join(" · ")} 검색 결과 {count}건</span>
            <Link href="/requests">필터 초기화</Link>
          </div>
        )}
      </div>}
      {rows.length === 0 ? (
        <section className="request-message">
          <Image src="/figma/phrase-lens.png" alt="" width={82} height={82} />
          <h2>{active ? "조건에 맞는 상품이 없어요" : "아직 신청한 상품이 없어요"}</h2>
          <p>{active ? "검색어를 바꾸거나 상품 분류를 다시 선택해 보세요." : "궁금한 상품을 등록하면 여기에서 확인할 수 있어요."}</p>
          <Link href={active ? "/requests" : newHref} className="rs-primary-btn">
            {active ? "전체 목록 보기" : "첫 신청 작성하기"}
          </Link>
        </section>
      ) : data ? (
        <RequestFeed key={requestHref("/requests", filters) + ":" + count + ":" + rows[0].updated_at}
          data={data} filters={filters} />
      ) : (
        <ul className="request-list"><Rows rows={rows} filters={filters} /></ul>
      )}
      {last > 1 && (
        <nav aria-label="목록 페이지" className="request-pages">
          {current > 1 ? <Link href={requestHref("/requests", { ...filters, page: current - 1 })}><ChevronLeft size={16} /> 이전</Link> : <span>이전</span>}
          <strong>{current} / {last}</strong>
          {current < last ? <Link href={requestHref("/requests", { ...filters, page: current + 1 })}>다음 <ChevronRight size={16} /></Link> : <span>다음</span>}
        </nav>
      )}
    </>
  )
}
