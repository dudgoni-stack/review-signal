"use server"

import sharp from "sharp"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { categories } from "@/content/landing"
import { requestHref, submittedFilters } from "@/lib/request-filters"
import { fileLimit, isId, validateImage, validateProduct } from "@/lib/requests"
import { bucket, database, getRequest, table } from "@/lib/requests-db"

type FormState = { error: string; href?: string }
type EditVersion = { id: string; updated_at: string }
const conflict = "다른 곳에서 수정하거나 삭제한 신청이에요. 새로고침 후 확인해 주세요."

async function prepareImage(file: File) {
  const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 16_000_000 })
  const { format } = await image.metadata()
  if (!format || !["jpeg", "png", "webp"].includes(format)) throw new Error("잘못된 이미지")
  // EXIF와 원래 파일명을 보관하지 않는다.
  return image.rotate().resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 85 }).toBuffer()
}

async function removeImage(path: string | null) {
  if (!path) return
  const { error } = await database().storage.from(bucket).remove([path])
  if (error) throw new Error("이미지 삭제 실패")
}

export async function saveRequest(edit: EditVersion | null, form: FormData): Promise<FormState> {
  const value = form.get("product")
  const product = validateProduct(typeof value === "string" ? value : "")
  if (!product.product) return { error: product.error ?? "상품 정보를 확인해 주세요." }
  const category = form.get("category")
  if (!categories.some(item => item === category)) return { error: "상품 분류를 선택해 주세요." }
  const file = form.get("image")
  const image = file instanceof File && (file.size || file.name) ? file : undefined
  const invalid = validateImage(image)
  if (invalid) return { error: invalid }
  const id = edit?.id ?? form.get("requestId")
  if (typeof id !== "string" || !isId(id)) return { error: "신청서를 다시 열어 주세요." }

  let uploaded: string | null = null
  try {
    const db = database()
    const previous = await getRequest(id)
    if (edit && previous?.updated_at !== edit.updated_at) return { error: conflict }
    if (!edit && previous) {
      return { error: "이미 등록된 신청이에요. 목록에서 확인해 주세요." }
    }
    let imagePath = form.get("removeImage") === "yes" ? null : previous?.image_path ?? null
    if (image) {
      const bytes = await prepareImage(image).catch(() => null)
      if (!bytes) return { error: "이미지를 읽을 수 없어요. 정상적인 JPG, PNG, WebP 파일을 선택해 주세요." }
      if (bytes.byteLength > fileLimit) return { error: "변환한 이미지가 너무 커요. 더 작은 이미지를 선택해 주세요." }
      const name = id + "/" + crypto.randomUUID() + ".webp"
      const { error } = await db.storage.from(bucket).upload(name, bytes, { contentType: "image/webp" })
      if (error) return { error: "이미지를 올리지 못했어요. 다시 시도하거나 첨부를 빼고 저장해 주세요." }
      uploaded = name
      imagePath = name
    }
    const values = { product: product.product, category, image_path: imagePath }
    const write = edit
      ? db.from(table).update({ ...values, updated_at: new Date().toISOString() })
          .eq("id", id).eq("updated_at", edit.updated_at)
      : db.from(table).insert({ ...values, id })
    const { data, error } = await write.select("id").maybeSingle()
    if (error || !data) {
      await removeImage(uploaded)
      return { error: error ? "저장하지 못했어요. 잠시 후 다시 시도해 주세요." : conflict }
    }
    if (previous?.image_path && previous.image_path !== imagePath) {
      await removeImage(previous.image_path).catch(() => console.error("이전 첨부 이미지 정리 실패"))
    }
  } catch {
    return { error: "저장소 연결을 확인할 수 없어요. 잠시 후 다시 시도해 주세요." }
  }
  revalidatePath("/requests")
  revalidatePath("/requests/" + id)
  return {
    error: "",
    href: requestHref("/requests/" + id, submittedFilters(form), edit ? "updated" : "created"),
  }
}

export async function deleteRequest(edit: EditVersion, _: FormState, form: FormData): Promise<FormState> {
  if (form.get("confirm") !== "yes" || !isId(edit.id)) return { error: "삭제할 신청을 다시 확인해 주세요." }
  try {
    const { data, error } = await database().from(table).delete()
      .eq("id", edit.id).eq("updated_at", edit.updated_at).select("image_path").maybeSingle()
    if (error) return { error: "삭제하지 못했어요. 잠시 후 다시 시도해 주세요." }
    if (!data) return { error: conflict }
    await removeImage(data.image_path).catch(() => console.error("삭제된 신청의 이미지 정리 실패"))
  } catch {
    return { error: "저장소에 연결하지 못했어요. 잠시 후 다시 시도해 주세요." }
  }
  revalidatePath("/requests")
  revalidatePath("/requests/" + edit.id)
  redirect(requestHref("/requests", submittedFilters(form), "deleted"))
}
