import { ClosingSection } from "@/components/closing-section"
import { HeroSection, SignalRibbon } from "@/components/hero-section"
import { HowSection } from "@/components/how-section"
import { MotionEffects } from "@/components/motion-effects"
import { ResearchSection } from "@/components/research-section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { StoriesSection } from "@/components/stories-section"

export default function HomePage() {
  return (
    <div id="top">
      <MotionEffects />
      <SiteHeader />
      <main>
        <HeroSection />
        <SignalRibbon />
        <StoriesSection />
        <HowSection />
        <ResearchSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </div>
  )
}
