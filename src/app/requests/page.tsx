import { redirect } from "next/navigation"
import { categories } from "@/content/landing"
import { RequestList } from "@/components/request-list"
import { pageSize } from "@/lib/requests"
import { hasStorage, listRequests } from "@/lib/requests-db"

type Search = { page?: string; category?: string; deleted?: string }

export default async function RequestsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const query = await searchParams
  const category = categories.find(value => value === query.category)
  const number = Number(query.page)
  const page = Number.isInteger(number) && number > 0 && number < 1_000_000 ? number : 1
  const data = hasStorage() ? await listRequests(page, category) : undefined
  if (data) {
    const last = Math.max(1, Math.ceil(data.count / pageSize))
    if (page > last) {
      const params = new URLSearchParams({ page: String(last) })
      if (category) params.set("category", category)
      redirect("/requests?" + params)
    }
  }
  return <RequestList page={page} category={category} deleted={query.deleted === "1"} data={data} />
}
