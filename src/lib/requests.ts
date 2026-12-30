import type { Category } from "@/content/landing"

export type ReviewRequest = {
  id: string
  product: string
  category: Category
  image_path: string | null
  extra_images: string[]
  created_at: string
  updated_at: string
}

export type Likes = { count: number; liked: boolean }

export const pageSize = 8
export const imageLimit = 3
export const totalFileLimit = 4 * 1024 * 1024
export const fileLimit = 2 * 1024 * 1024
export const acceptedTypes = ["image/png", "image/jpeg", "image/webp"]
export const isId = (id: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)

export function validateProduct(value: string) {
  const product = value.trim()
  if (!product) return { error: "상품명 또는 상품 링크를 입력해 주세요." }
  if (product.length > 300) return { error: "상품명과 링크는 300자 이내로 입력해 주세요." }
  if (/^(?:[a-z]+:|www\.|https?\s*\/)|[./]\/|\.[a-z]{2,}(?:\/|$)/i.test(product) || product.includes("://")) {
    try {
      const url = new URL(product)
      if (!/^https?:\/\//i.test(product) || !url.hostname.includes(".") || url.username || url.password) {
        throw new Error()
      }
      // 상품 페이지 주소만 보관하고 추적 정보와 URL 조각은 제거한다.
      url.search = ""
      url.hash = ""
      if (url.href.length > 300) return { error: "상품 링크는 300자 이내로 입력해 주세요." }
      return { product: url.href }
    } catch {
      return { error: "http:// 또는 https://로 시작하는 상품 링크를 입력해 주세요." }
    }
  }
  if (product.length < 2 || product.length > 100) return { error: "상품명은 2~100자로 입력해 주세요." }
  if (/@|\d{3}[- ]?\d{3,4}[- ]?\d{4}/.test(product)) {
    return { error: "개인정보를 빼고 상품명만 입력해 주세요." }
  }
  return { product }
}

export function imagePaths(row: Pick<ReviewRequest, "image_path" | "extra_images">) {
  return row.image_path ? [row.image_path, ...row.extra_images] : []
}

export function validateImages(files: File[], kept: number) {
  if (kept + files.length > imageLimit) return "이미지는 최대 3장까지 첨부할 수 있어요."
  for (const file of files) {
    const error = validateImage(file)
    if (error) return error
  }
  if (files.reduce((size, file) => size + file.size, 0) > totalFileLimit) {
    return "새로 첨부하는 이미지의 합계는 4MB 이하여야 해요."
  }
  return ""
}

function validateImage(file: File) {
  if (!acceptedTypes.includes(file.type)) return "JPG, PNG, WebP 이미지만 첨부할 수 있어요."
  if (file.size === 0) return "빈 파일이에요. 다른 이미지를 선택해 주세요."
  if (file.size > fileLimit) return "2MB 이하의 이미지를 선택해 주세요."
  return ""
}

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul", dateStyle: "medium", timeStyle: "short",
})
export function formatDate(date: string) {
  return dateFormat.format(new Date(date))
}
