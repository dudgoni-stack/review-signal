import { bucket, database, getRequest } from "@/lib/requests-db"

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const row = await getRequest((await params).id)
    if (!row?.image_path) return new Response(null, { status: 404 })
    const { data, error } = await database().storage.from(bucket).download(row.image_path)
    if (error) return new Response(null, { status: 502 })
    return new Response(data, { headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    } })
  } catch {
    return new Response(null, { status: 503 })
  }
}
