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
          <a href="#lookup" className="rs-chip-link">
            리포트 조회
          </a>
          <a href="#apply" className="rs-header-cta">
            첫 리포트 무료 신청
          </a>
        </div>
      </div>
    </header>
  )
}
