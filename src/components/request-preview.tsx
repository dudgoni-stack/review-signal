"use client"

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import type { ReviewRequest } from "@/lib/requests"
import { requestHref, type RequestFilters } from "@/lib/request-filters"

type Draft = Pick<ReviewRequest, "product" | "category"> & {
  image?: File
  removeImage: boolean
}

type Preview = {
  rows: ReviewRequest[]
  save: (draft: Draft, filters: RequestFilters, previous?: ReviewRequest) => Promise<{ error: string; href?: string }>
  remove: (row: ReviewRequest, filters: RequestFilters) => void
}

const PreviewContext = createContext<Preview | null>(null)
export const useRequestPreview = () => useContext(PreviewContext)

// 화면 체험에만 사용한다. 네트워크 요청이나 브라우저 영구 저장소를 사용하지 않는다.
export function RequestPreview({ children }: { children: ReactNode }) {
  const router = useRouter()
  const [rows, setRows] = useState<ReviewRequest[]>([])
  const images = useRef(new Set<string>())

  useEffect(() => {
    const urls = images.current
    return () => {
      urls.forEach(url => URL.revokeObjectURL(url))
      urls.clear()
    }
  }, [])

  function release(path: string | null) {
    if (path && images.current.delete(path)) URL.revokeObjectURL(path)
  }

  async function save(draft: Draft, filters: RequestFilters, previous?: ReviewRequest) {
    const id = previous?.id ?? crypto.randomUUID()
    const now = new Date().toISOString()
    let image_path = draft.removeImage ? null : previous?.image_path ?? null
    if (draft.image) {
      const bitmap = await createImageBitmap(draft.image).catch(() => null)
      if (!bitmap) return { error: "이미지를 읽을 수 없어요. 다른 파일을 선택해 주세요." }
      bitmap.close()
      image_path = URL.createObjectURL(draft.image)
      images.current.add(image_path)
    }
    if (previous && image_path !== previous.image_path) release(previous.image_path)
    const row = {
      id, product: draft.product, category: draft.category, image_path,
      created_at: previous?.created_at ?? now, updated_at: now,
    }
    setRows(current => previous ? current.map(item => item.id === id ? row : item) : [row, ...current])
    return { error: "", href: requestHref("/requests/" + id, filters, previous ? "updated" : "created") }
  }

  function remove(row: ReviewRequest, filters: RequestFilters) {
    release(row.image_path)
    setRows(current => current.filter(item => item.id !== row.id))
    router.replace(requestHref("/requests", filters, "deleted"))
  }

  return (
    <PreviewContext.Provider value={{ rows, save, remove }}>
      <div className="request-notice" role="note">
        <strong>체험 모드</strong>
        <span>새로고침하거나 신청 화면을 나가면 입력한 내용이 사라져요.</span>
      </div>
      {children}
    </PreviewContext.Provider>
  )
}
