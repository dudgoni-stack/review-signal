import "server-only"
import { cache } from "react"
import { cookies } from "next/headers"
import { createClient } from "@supabase/supabase-js"
import { isId, pageSize, type ReviewRequest } from "./requests"
import type { RequestFilters } from "./request-filters"

export const bucket = "review-evidence"
export const table = "review_requests"
export function hasStorage() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY)
}

export function database() {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SECRET_KEY
  if (!url || !key) throw new Error("신청 저장소 연결 정보가 없습니다.")
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  })
}

export const getRequest = cache(async (id: string): Promise<ReviewRequest | null> => {
  if (!isId(id)) return null
  const { data, error } = await database().from(table).select("*").eq("id", id).maybeSingle()
  if (error) throw new Error("신청 내용을 불러오지 못했어요.")
  return data
})

export const likesTable = "review_request_likes"
export const visitorCookie = "rs_visitor"

export async function getVisitor() {
  const visitor = (await cookies()).get(visitorCookie)?.value
  return visitor && isId(visitor) ? visitor : undefined
}

export async function getLikes(id: string, visitor?: string) {
  const db = database()
  const likes = db.from(likesTable)
  const [total, own] = await Promise.all([
    likes.select("request_id", { count: "exact", head: true }).eq("request_id", id),
    visitor ? likes.select("request_id").eq("request_id", id).eq("visitor_id", visitor).maybeSingle() : null,
  ])
  if (total.error || total.count === null || own?.error) throw new Error("좋아요를 불러오지 못했어요.")
  return { count: total.count, liked: Boolean(own?.data) }
}

export async function listRequests({ page, q, category, oldest }: RequestFilters) {
  const first = (page - 1) * pageSize
  let query = database().from(table).select("*", { count: "exact" })
  if (category) query = query.eq("category", category)
  if (q) {
    // LIKE 와 PostgREST의 와일드카드 확장을 막아 검색어를 그대로 비교한다.
    const literal = q.replace(/[\\%_*]/g, "\\$&")
    query = query.ilike("product", "%" + literal + "%")
  }
  const { data, count, error } = await query
    .order("created_at", { ascending: oldest }).order("id", { ascending: oldest })
    .range(first, first + pageSize - 1)
  if (error || count === null) throw new Error("신청 목록을 불러오지 못했어요.")
  return { rows: data as ReviewRequest[], count }
}
