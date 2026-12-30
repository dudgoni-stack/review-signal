import { Suspense } from "react"
import { RequestForm } from "@/components/request-form"
import { requestFilters, type RequestQuery } from "@/lib/request-filters"
import Loading from "../loading"

type Props = { searchParams: Promise<RequestQuery & { product?: string }> }

export default function NewRequest(props: Props) {
  return <Suspense fallback={<Loading />}><NewRequestContent {...props} /></Suspense>
}

async function NewRequestContent({ searchParams }: Props) {
  const query = await searchParams
  const product = typeof query.product === "string" ? query.product.slice(0, 100) : ""
  return <RequestForm key={product} initialProduct={product} filters={requestFilters(query)} />
}
