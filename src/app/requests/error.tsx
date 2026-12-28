"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function RequestError({ reset }: { reset: () => void }) {
  const router = useRouter()
  return (
    <section className="request-message" role="alert">
      <h1>신청을 불러오지 못했어요</h1>
      <p>잠시 후 다시 시도해 주세요.</p>
      <Button onClick={() => { router.refresh(); reset() }} className="rs-primary-btn">다시 시도</Button>
    </section>
  )
}
