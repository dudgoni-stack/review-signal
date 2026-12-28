import { notFound } from "next/navigation"
import { RequestView } from "@/components/request-view"
import { isId } from "@/lib/requests"
import { getRequest, hasStorage } from "@/lib/requests-db"

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!isId(id)) notFound()
  const record = hasStorage() ? await getRequest(id) : undefined
  if (record === null) notFound()
  return <RequestView id={id} record={record} edit />
}
