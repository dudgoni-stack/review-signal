import { categories } from "@/content/landing"

export type RequestQuery = { page?: string; category?: string; q?: string; sort?: string }

export function requestFilters(query: RequestQuery) {
  const number = Number(query.page)
  return {
    page: Number.isInteger(number) && number > 0 && number < 1_000_000 ? number : 1,
    category: categories.find(value => value === query.category),
    q: typeof query.q === "string" ? query.q.trim().slice(0, 100) : "",
    oldest: query.sort === "oldest",
  }
}

export type RequestFilters = ReturnType<typeof requestFilters>

export function filterParams({ q, category, oldest, page }: RequestFilters) {
  const params = new URLSearchParams()
  if (q) params.set("q", q)
  if (category) params.set("category", category)
  if (oldest) params.set("sort", "oldest")
  if (page > 1) params.set("page", String(page))
  return params
}

export function requestHref(path: string, filters: RequestFilters, status?: "created" | "updated" | "deleted") {
  const params = filterParams(filters)
  if (status === "deleted") params.set("deleted", "1")
  else if (status) params.set("saved", status)
  return params.size ? path + "?" + params : path
}

export function submittedFilters(form: FormData) {
  const value = form.get("filters")
  const params = new URLSearchParams(typeof value === "string" ? value : "")
  return requestFilters(Object.fromEntries(params))
}
