"use client"

import { useEffect } from "react"

export function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduceMotion.matches || !("IntersectionObserver" in window)) return

    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    )

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        el.classList.add("is-visible")
      } else {
        observer.observe(el)
      }
    })

    document.documentElement.classList.add("motion-ready")

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove("motion-ready")
    }
  }, [])

  return null
}
