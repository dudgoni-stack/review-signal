import type { Metadata } from "next"
import { getRequest, hasStorage } from "@/lib/requests-db"
import { imagePaths } from "@/lib/requests"
import { RequestContent, type RequestProps } from "./request-content"

export async function generateMetadata({ params }: RequestProps): Promise<Metadata> {
  if (!hasStorage()) return {}
  const { id } = await params
  const row = await getRequest(id)
  if (!row) return { title: "신청을 찾을 수 없어요 | 리뷰시그널" }
  const title = row.product + " · 후기 검토 신청 | 리뷰시그널"
  const description = `${row.category} · 참고 이미지 ${imagePaths(row).length}장 · 신청 상세 보기`
  const base = process.env.VERCEL_BRANCH_URL ? "https://" + process.env.VERCEL_BRANCH_URL : undefined
  const path = "/requests/" + id
  const image = {
    url: path + "/share-image?v=" + encodeURIComponent(row.updated_at),
    width: 1200, height: 630, alt: row.product + " 신청 정보",
  }
  return {
    metadataBase: base ? new URL(base) : undefined,
    title, description,
    openGraph: { type: "website", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}

export default function DetailPage(props: RequestProps) {
  return <RequestContent {...props} />
}
