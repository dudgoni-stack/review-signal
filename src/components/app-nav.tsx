import { FileText, Home, CircleHelp } from "lucide-react"

const items = [
  { href: "#top", label: "홈", icon: Home, current: true },
  { href: "#reports", label: "내 리포트", icon: FileText, current: false },
  { href: "#guide", label: "이용 안내", icon: CircleHelp, current: false },
]

export function AppNav() {
  return (
    <nav className="app-nav" aria-label="주요 메뉴">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <a key={item.href} href={item.href} aria-current={item.current ? "page" : undefined}>
            <span>
              <Icon aria-hidden="true" />
            </span>
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}
