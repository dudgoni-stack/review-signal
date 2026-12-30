import { ImageResponse } from "next/og"
import sharp from "sharp"
import { bucket, database, getRequest, hasStorage } from "@/lib/requests-db"
import { imagePaths, type ReviewRequest } from "@/lib/requests"

async function cover(row: ReviewRequest) {
  if (!row.image_path) return null
  const { data } = await database().storage.from(bucket).download(row.image_path)
  if (!data) return null
  const png = await sharp(Buffer.from(await data.arrayBuffer())).resize(380, 380, { fit: "cover" }).png().toBuffer()
  return "data:image/png;base64," + png.toString("base64")
}

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!hasStorage()) return new Response(null, { status: 404 })
  const row = await getRequest((await params).id)
  if (!row) return new Response(null, { status: 404 })
  const image = await cover(row).catch(() => null)
  const count = imagePaths(row).length
  const product = row.product.length > 60 ? row.product.slice(0, 59) + "…" : row.product
  const words = product.replace(/\s+·\s+/g, " ·\u00a0").split(/ +/)
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center",
      justifyContent: "space-between", background: "linear-gradient(135deg, #192b46, #1d2e9f)",
      color: "#fff", padding: 66 }}>
      <div style={{ display: "flex", flexDirection: "column", width: image ? 620 : 1000, gap: 24 }}>
        <div style={{ display: "flex", fontSize: 31, color: "#e3f2d6" }}>리뷰시그널 · 후기 검토 신청</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: row.product.length > 26 ? 43 : 54,
          fontWeight: 700, lineHeight: 1.3 }}>
          {words.map((word, index) => (
            <span key={index} style={{ maxWidth: "100%", wordBreak: "break-all" }}>{word}</span>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#dce6f7" }}>{row.category} · 참고 이미지 {count}장</div>
      </div>
      {/* ImageResponse는 브라우저의 next/image 대신 PNG 데이터를 직접 렌더링한다. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {image && <img src={image} alt="" width={380} height={380} style={{ borderRadius: 30 }} />}
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "private, no-store" } }
  )
}
