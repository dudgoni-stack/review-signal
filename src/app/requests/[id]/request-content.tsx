import { Suspense } from "react"
import { notFound } from "next/navigation"
import { RequestView } from "@/components/request-view"
import { isId } from "@/lib/requests"
import { getRequest, hasStorage } from "@/lib/requests-db"
import { requestFilters, type RequestQuery } from "@/lib/request-filters"
import Loading from "../loading"

export type RequestProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<RequestQuery & { saved?: string }>
}

type Props = RequestProps & { edit?: boolean }

export function RequestContent(props: Props) {
  return <Suspense fallback={<Loading />}><Details {...props} /></Suspense>
}

async function Details({ params, searchParams, edit }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams])
  if (!isId(id)) notFound()
  const record = hasStorage() ? await getRequest(id) : undefined
  if (record === null) notFound()
  return <RequestView id={id} record={record} saved={query.saved} edit={edit} filters={requestFilters(query)} />
}
