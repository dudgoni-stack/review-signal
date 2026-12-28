import { notFound } from "next/navigation"
import { RequestForm } from "@/components/request-form"
import { getRequest } from "@/lib/requests-db"

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const row = await getRequest((await params).id)
  if (!row) notFound()
  return <RequestForm key={row.updated_at} record={row} />
}
