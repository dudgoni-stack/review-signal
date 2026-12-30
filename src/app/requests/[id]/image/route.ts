import { bucket, database, getRequest } from "@/lib/requests-db"
import { imagePaths } from "@/lib/requests"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const row = await getRequest((await params).id)
    if (!row?.image_path) return new Response(null, { status: 404 })
    const key = new URL(request.url).searchParams.get("key")
    const path = key ? imagePaths(row).find(item => item === row.id + "/" + key) : row.image_path
    if (!path) return new Response(null, { status: 404 })
    const { data, error } = await database().storage.from(bucket).download(path)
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
