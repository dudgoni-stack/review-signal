import { notFound } from "next/navigation"
import { RequestView } from "@/components/request-view"
import { isId } from "@/lib/requests"
import { getRequest, hasStorage } from "@/lib/requests-db"

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }

export default async function DetailPage({ params, searchParams }: Props) {
  const { id } = await params
  if (!isId(id)) notFound()
  const record = hasStorage() ? await getRequest(id) : undefined
  if (record === null) notFound()
  const { saved } = await searchParams
  return <RequestView id={id} record={record} saved={saved} />
}
