import { ArrowLeft, Search } from "lucide-react"

import type { ReportTab, Screen } from "@/components/app-types"

export function AppHeader({
  screen,
  tab,
  onHome,
  onBack,
}: {
  screen: Screen
  tab: ReportTab
  onHome: () => void
  onBack: () => void
}) {
  if (screen === "home") {
    return (
      <header className="app-header">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">
            “
          </span>
          <h1>리뷰시그널</h1>
        </div>
        <button type="button" className="lookup-chip" onClick={onBack}>
          리포트 조회
        </button>
      </header>
    )
  }

  const title =
    screen === "guide"
      ? "이용 안내"
      : tab === "evidence"
        ? "원문 근거"
        : tab === "criteria"
          ? "검토 기준"
          : "후기 리포트"

  return (
    <header className="app-header">
      <div className="header-side">
        <button type="button" className="icon-button" aria-label="홈으로" onClick={onHome}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <h1>{title}</h1>
      </div>
      <button type="button" className="icon-button icon-button-line" aria-label="상품 보내기 홈" onClick={onHome}>
        <Search aria-hidden="true" />
      </button>
    </header>
  )
}
