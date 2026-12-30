"use client"

import { useActionState, useId, useRef, useState, useTransition } from "react"
import Image from "next/image"
import { Heart, ImageOff, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { deleteRequest, setRequestLike } from "@/app/requests/actions"
import { filterParams, type RequestFilters } from "@/lib/request-filters"
import type { Likes, ReviewRequest } from "@/lib/requests"
import { useRequestPreview } from "./request-preview"

export function RequestImage({ row, path = row.image_path, index = 0, thumbnail = false }: {
  row: ReviewRequest; path?: string | null; index?: number; thumbnail?: boolean
}) {
  const preview = useRequestPreview()
  const [failed, setFailed] = useState(false)
  if (failed) {
    return thumbnail ? <ImageOff size={20} aria-label="이미지를 불러오지 못했어요" /> :
      <p role="alert" className="rs-error-text">이미지를 불러오지 못했어요. 다시 확인해 주세요.</p>
  }
  if (!path) return <p className="request-hint">첨부한 이미지가 없어요.</p>
  const key = path.split("/").at(-1)
  const src = preview ? path : "/requests/" + row.id + "/image?key=" + key
  return (
    <Image unoptimized width={thumbnail ? 80 : 800} height={thumbnail ? 80 : 450}
      loading={thumbnail ? "lazy" : "eager"}
      alt={thumbnail ? "" : `신청에 첨부한 상품 참고 이미지 ${index + 1}`}
      className="request-image" src={src}
      onError={() => setFailed(true)} />
  )
}

export function LikeButton({ id, initial }: { id: string; initial: Likes }) {
  const [likes, setLikes] = useState(initial)
  const [error, setError] = useState(false)
  const [pending, startTransition] = useTransition()

  function toggle() {
    setError(false)
    startTransition(async () => {
      try {
        setLikes(await setRequestLike(id, !likes.liked))
      } catch {
        setError(true)
      }
    })
  }

  return (
    <div className="request-like">
      <button type="button" onClick={toggle} aria-pressed={likes.liked} disabled={pending}>
        <Heart size={17} aria-hidden="true" fill={likes.liked ? "currentColor" : "none"} />
        <span>좋아요</span>
        <strong aria-live="polite">{likes.count}</strong>
      </button>
      {error && <p role="alert" className="rs-error-text">좋아요를 저장하지 못했어요. 다시 눌러 주세요.</p>}
    </div>
  )
}

export function DeleteRequest({ row, filters }: { row: ReviewRequest; filters: RequestFilters }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const prefix = useId()
  const preview = useRequestPreview()
  const [state, action, pending] = useActionState(async (previous: { error: string }, form: FormData) => {
    if (preview) {
      preview.remove(row, filters)
      return { error: "" }
    }
    return deleteRequest({ id: row.id, updated_at: row.updated_at }, previous, form)
  }, { error: "" })
  return (
    <>
      <Button className="request-delete" variant="destructive" type="button" onClick={() => dialog.current?.showModal()}>
        <Trash2 size={16} /> 삭제하기
      </Button>
      <dialog ref={dialog} className="request-dialog" role="alertdialog" aria-labelledby={prefix + "delete-title"}
        aria-describedby={prefix + "delete-description"} onCancel={event => { if (pending) event.preventDefault() }}>
        <div className="request-dialog-icon"><Trash2 size={22} aria-hidden="true" /></div>
        <h2 id={prefix + "delete-title"}>이 신청을 삭제할까요?</h2>
        <p id={prefix + "delete-description"}>
          <strong>{row.product}</strong>
          {row.image_path ? "첨부 이미지도 함께 삭제돼요. " : ""}삭제한 신청은 복구할 수 없어요.
        </p>
        {state.error && <p role="alert" className="rs-error-text">{state.error}</p>}
        <form className="request-actions" action={action}>
          <input type="hidden" name="confirm" value="yes" />
          <input type="hidden" name="filters" value={filterParams(filters).toString()} />
          <Button type="button" className="rs-secondary-btn" disabled={pending} onClick={() => dialog.current?.close()}>취소</Button>
          <Button type="submit" className="request-confirm" disabled={pending}>{pending ? "삭제 중…" : "신청 삭제"}</Button>
        </form>
      </dialog>
    </>
  )
}
