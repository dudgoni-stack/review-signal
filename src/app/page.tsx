import { ApplyLookupSection } from "@/components/apply-lookup-section"
import { HeroSection } from "@/components/hero-section"
import { MotionEffects } from "@/components/motion-effects"
import { PricingFaqSection } from "@/components/pricing-faq-section"
import { ProblemSolutionSection } from "@/components/problem-solution-section"
import { ReportShowcaseSection } from "@/components/report-showcase-section"
import { SiteHeader } from "@/components/site-header"
import { hasStorage } from "@/lib/requests-db"

export default function HomePage() {
  const preview = !hasStorage()
  return (
    <div id="top" className="rs-page">
      <SiteHeader />
      <MotionEffects />
      <main>
        <HeroSection preview={preview} />
        <ProblemSolutionSection />
        <ReportShowcaseSection />
        <ApplyLookupSection />
        <PricingFaqSection preview={preview} />
      </main>
    </div>
  )
}
