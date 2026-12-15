"use client"

import { memo, useEffect, useRef } from "react"

import { V2_APP_MARKUP } from "@/lib/review-signal-v2-markup"
import { mountReviewSignalV2 } from "@/lib/review-signal-v2-runtime"

export const ReviewSignalV2App = memo(function ReviewSignalV2App() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    return mountReviewSignalV2(containerRef.current, V2_APP_MARKUP)
  }, [])

  return (
    <div
      ref={containerRef}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: V2_APP_MARKUP }}
    />
  )
})
