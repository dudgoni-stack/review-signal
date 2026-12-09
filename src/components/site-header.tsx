import { BrandLockup } from "@/components/brand"

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" aria-label="리뷰시그널 처음으로">
          <BrandLockup />
        </a>
        <span className="header-label">후기를 믿을 근거를 정리합니다</span>
        <span className="status">
          <i />
          베타 의견 수집 중
        </span>
      </div>
    </header>
  )
}
