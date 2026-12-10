"use client"

import { useEffect } from "react"

export function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduceMotion.matches || !("IntersectionObserver" in window)) return

    const revealElements = [...document.querySelectorAll(".reveal")]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -12px 0px" }
    )

    revealElements.forEach((element) => {
      const rect = element.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        element.classList.add("is-visible")
        return
      }
      observer.observe(element)
    })
    document.documentElement.classList.add("motion-ready")

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove("motion-ready")
    }
  }, [])

  return null
}
