"use client"

import { useEffect } from "react"

export function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const canPoint = window.matchMedia("(hover: hover) and (pointer: fine)")
    const revealElements = [...document.querySelectorAll(".reveal")]
    let observer: IntersectionObserver | undefined

    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible")
              observer?.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.12, rootMargin: "0px 0px -20px 0px" }
      )
      document.documentElement.classList.add("motion-ready")
      revealElements.forEach((element) => observer?.observe(element))
    }

    const art = document.getElementById("hero-art")
    const clear = () => {
      art?.style.removeProperty("--art-x")
      art?.style.removeProperty("--art-y")
      art?.style.removeProperty("--art-rotate")
    }
    const onMove = (event: PointerEvent) => {
      if (!art || reduceMotion.matches || !canPoint.matches) return
      const rect = art.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      art.style.setProperty("--art-x", `${(x * 12).toFixed(2)}px`)
      art.style.setProperty("--art-y", `${(y * 10).toFixed(2)}px`)
      art.style.setProperty("--art-rotate", `${(-7 + x * 4).toFixed(2)}deg`)
    }

    art?.addEventListener("pointermove", onMove)
    art?.addEventListener("pointerleave", clear)

    return () => {
      observer?.disconnect()
      document.documentElement.classList.remove("motion-ready")
      art?.removeEventListener("pointermove", onMove)
      art?.removeEventListener("pointerleave", clear)
    }
  }, [])

  return null
}
