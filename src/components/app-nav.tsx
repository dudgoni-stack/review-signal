import { CircleHelp, FileText, Home } from "lucide-react"

import type { Screen } from "@/components/app-types"

const items = [
  { id: "home", label: "홈", icon: Home },
  { id: "report", label: "내 리포트", icon: FileText },
  { id: "guide", label: "이용 안내", icon: CircleHelp },
] as const

export function AppNav({
  screen,
  onNavigate,
}: {
  screen: Screen
  onNavigate: (screen: Screen) => void
}) {
  return (
    <nav className="app-nav" aria-label="앱">
      {items.map((item) => {
        const Icon = item.icon
        const selected = screen === item.id
        return (
          <button
            key={item.id}
            type="button"
            className={selected ? "nav-btn is-active" : "nav-btn"}
            aria-current={selected ? "page" : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <span className="pill">
              <Icon aria-hidden="true" />
            </span>
            {item.label}
          </button>
        )
      })}
    </nav>
  )
}
