import { site } from "@/content/landing"

export function SiteHeader() {
  return (
    <header className="app-header">
      <a className="brand" href="#top">
        <span className="brand-mark" aria-hidden="true">
          “
        </span>
        <span className="brand-name">{site.name}</span>
      </a>
      <a className="lookup-link" href="#lookup">
        리포트 조회
      </a>
    </header>
  )
}
