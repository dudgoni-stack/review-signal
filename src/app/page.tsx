import { AppNav } from "@/components/app-nav"
import { ApplyForm } from "@/components/apply-form"
import { HeroSection } from "@/components/hero-section"
import { LookupSection } from "@/components/lookup-section"
import { MotionEffects } from "@/components/motion-effects"
import { PlanSection } from "@/components/plan-section"
import { SampleReports } from "@/components/sample-reports"
import { SiteHeader } from "@/components/site-header"

export default function HomePage() {
  return (
    <div className="app" id="top">
      <div className="app-frame">
        <SiteHeader />
        <MotionEffects />
        <main>
          <HeroSection />
          <ApplyForm />
          <SampleReports />
          <PlanSection />
          <LookupSection />
        </main>
        <AppNav />
      </div>
    </div>
  )
}
