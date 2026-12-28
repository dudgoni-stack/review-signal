import { RequestForm } from "@/components/request-form"

export default async function NewRequest({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product } = await searchParams
  return <RequestForm initialProduct={typeof product === "string" ? product.slice(0, 100) : ""} />
}
