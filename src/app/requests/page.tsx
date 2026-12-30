import { Suspense } from "react"
import { redirect } from "next/navigation"
import { RequestList } from "@/components/request-list"
import { pageSize } from "@/lib/requests"
import { hasStorage, listRequests } from "@/lib/requests-db"
import { requestFilters, requestHref, type RequestQuery } from "@/lib/request-filters"
import Loading from "./loading"

type Props = { searchParams: Promise<RequestQuery & { deleted?: string }> }

export default function RequestsPage(props: Props) {
  return <Suspense fallback={<Loading />}><ListContent {...props} /></Suspense>
}

async function ListContent({ searchParams }: Props) {
  const query = await searchParams
  const filters = requestFilters(query)
  const data = hasStorage() ? await listRequests(filters) : undefined
  if (data) {
    const last = Math.max(1, Math.ceil(data.count / pageSize))
    if (filters.page > last) {
      redirect(requestHref("/requests", { ...filters, page: last }, query.deleted === "1" ? "deleted" : undefined))
    }
  }
  return <RequestList filters={filters} deleted={query.deleted === "1"} data={data} />
}
