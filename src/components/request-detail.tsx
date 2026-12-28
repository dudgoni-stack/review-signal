"use client"

import { useActionState, useState } from "react"
import Image from "next/image"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { deleteRequest } from "@/app/requests/actions"
import type { ReviewRequest } from "@/lib/requests"
import { useRequestPreview } from "./request-preview"

export function RequestImage({ row }: { row: ReviewRequest }) {
  const preview = useRequestPreview()
  const [failed, setFailed] = useState(false)
  if (failed) return <p role="alert" className="rs-error-text">이미지를 불러오지 못했어요. 다시 확인해 주세요.</p>
  if (!row.image_path) return <p className="request-hint">첨부한 이미지가 없어요.</p>
  return (
    <Image unoptimized width={800} height={450} alt="신청에 첨부한 상품 참고 이미지"
      className="request-image" src={preview ? row.image_path : "/requests/" + row.id + "/image"}
      onError={() => setFailed(true)} />
  )
}

export function DeleteRequest({ row }: { row: ReviewRequest }) {
  const preview = useRequestPreview()
  const [state, action, pending] = useActionState(async (_: { error: string }, form: FormData) => {
    if (preview) {
      preview.remove(row)
      return { error: "" }
    }
    return deleteRequest({ id: row.id, updated_at: row.updated_at }, { error: "" }, form)
  }, { error: "" })
  return (
    <form action={action} onSubmit={event => {
      if (pending || !window.confirm("이 신청과 첨부 이미지를 삭제할까요? 삭제한 내용은 복구할 수 없어요.")) {
        event.preventDefault()
      }
    }}>
      <input type="hidden" name="confirm" value="yes" />
      <Button className="request-delete" variant="destructive" type="submit" disabled={pending}>
        <Trash2 size={16} /> {pending ? "삭제 중…" : "삭제하기"}
      </Button>
      {state.error && <p role="alert" className="rs-error-text">{state.error}</p>}
    </form>
  )
}
