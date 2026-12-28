import Link from "next/link"
import { navItems, site } from "@/content/landing"

export function SiteHeader() {
  return (
    <header className="rs-header">
      <div className="rs-container rs-header-inner">
        <a href="#top" className="rs-brand" aria-label={`${site.name} 홈 맨 위로 이동`}>
          <span className="rs-brand-mark" aria-hidden="true">
            &ldquo;
          </span>
          <span className="rs-brand-text">{site.name}</span>
        </a>

        <nav className="rs-nav" aria-label="주요 섹션 이동">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rs-nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="rs-header-actions">
          <Link href="/requests" className="rs-chip-link">
            신청 목록
          </Link>
          <a href="#apply" className="rs-header-cta">
            후기 검토 신청
          </a>
        </div>
      </div>
    </header>
  )
}
