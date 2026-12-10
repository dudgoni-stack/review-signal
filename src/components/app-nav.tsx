"use client"

import { useEffect, useState } from "react"
import { CircleHelp, FileText, Home } from "lucide-react"

const items = [
  { href: "#top", id: "top", label: "홈", icon: Home },
  { href: "#reports", id: "reports", label: "내 리포트", icon: FileText },
  { href: "#guide", id: "guide", label: "이용 안내", icon: CircleHelp },
] as const

type SectionId = (typeof items)[number]["id"]

function containsProbe(rect: DOMRect, probe: number) {
  return rect.top <= probe && rect.bottom >= probe
}

export function AppNav() {
  const [active, setActive] = useState<SectionId>("top")

  useEffect(() => {
    const markers = [
      { id: "top" as const, el: document.querySelector(".hero-card") },
      { id: "reports" as const, el: document.getElementById("reports") },
      { id: "guide" as const, el: document.getElementById("guide") },
    ].filter((item): item is { id: SectionId; el: Element } => item.el instanceof Element)

    let pinned: SectionId | null = null
    let pinTimer = 0
    let frame = 0

    const update = () => {
      frame = 0
      if (pinned) {
        setActive(pinned)
        return
      }

      const viewport = window.innerHeight
      const probe = Math.min(viewport * 0.34, 280)
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport)
      const atBottom = maxScroll > 48 && window.scrollY >= maxScroll - 24
      let current: SectionId = "top"

      for (const marker of markers) {
        const rect = marker.el.getBoundingClientRect()
        if (atBottom) {
          if (rect.top < viewport - 72 && rect.bottom > 72) current = marker.id
          continue
        }
        if (containsProbe(rect, probe)) {
          current = marker.id
          break
        }
        if (rect.top < probe) current = marker.id
      }

      setActive(current)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    const onClick = (event: Event) => {
      const link = (event.target as Element | null)?.closest("a")
      const id = link?.getAttribute("data-section")
      if (id === "top" || id === "reports" || id === "guide") {
        pinned = id
        setActive(id)
        window.clearTimeout(pinTimer)
        pinTimer = window.setTimeout(() => {
          pinned = null
          update()
        }, 700)
      }
    }

    const nav = document.querySelector(".app-nav")
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    nav?.addEventListener("click", onClick)

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      nav?.removeEventListener("click", onClick)
      window.clearTimeout(pinTimer)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav className="app-nav" aria-label="주요 메뉴">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <a
            key={item.href}
            href={item.href}
            data-section={item.id}
            aria-current={active === item.id ? "page" : undefined}
          >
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
