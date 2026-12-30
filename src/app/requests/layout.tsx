import Link from "next/link"
import { List, Search } from "lucide-react"
import { RequestPreview } from "@/components/request-preview"
import { hasStorage } from "@/lib/requests-db"
import "./requests.css"

export const metadata = {
  title: "후기 검토 신청 | 리뷰시그널",
  robots: { index: false, follow: false },
}

export default function RequestsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="request-page">
      <header className="rs-header">
        <nav className="rs-container rs-header-inner" aria-label="신청 관리">
          <Link href="/" aria-label="리뷰시그널 홈으로" className="rs-brand">
            <span className="rs-brand-mark" aria-hidden="true">“</span>
            <span className="rs-brand-text">리뷰시그널</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link className="request-nav" href="/explore"><Search size={16} /> 상품 탐색</Link>
            <Link className="request-nav" href="/requests"><List size={16} /> 신청 목록</Link>
          </div>
        </nav>
      </header>
      <main className="rs-container request-content">
        {hasStorage() ? children : <RequestPreview>{children}</RequestPreview>}
      </main>
    </div>
  )
}
