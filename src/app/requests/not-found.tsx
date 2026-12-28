import Link from "next/link"

export default function NotFound() {
  return (
    <section className="request-message">
      <h1>신청을 찾을 수 없어요</h1>
      <p>주소를 다시 확인하거나 신청 목록에서 상품을 찾아보세요. 체험 중 새로고침한 경우 새 신청을 작성해 주세요.</p>
      <Link href="/requests" className="rs-primary-btn">신청 목록 보기</Link>
    </section>
  )
}
