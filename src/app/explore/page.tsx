import Link from "next/link"
import { ReviewSignalV2App } from "@/components/review-signal-v2-app"
import "./explore.css"

export const metadata = { title: "상품 비교 체험 | 리뷰시그널" }

export default function ExplorePage() {
  return (
    <main>
      <nav className="mx-auto mb-3 flex max-w-[24.375rem] items-center justify-between px-4 text-sm font-semibold" aria-label="서비스 이동">
        <Link href="/">리뷰시그널 홈</Link>
        <Link className="text-primary" href="/requests">신청 목록</Link>
      </nav>
      <ReviewSignalV2App />
    </main>
  )
}
