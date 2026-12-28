import Link from "next/link"
import { ArrowRight, FileSearch, ListChecks, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { hasStorage } from "@/lib/requests-db"

export function ApplyLookupSection() {
  const preview = !hasStorage()
  return (
    <section id="apply" className="rs-section reveal" aria-labelledby="apply-heading">
      <div className="rs-container">
        <div className="rs-section-header">
          <span className="rs-kicker">REVIEW REQUEST</span>
          <h2 className="rs-section-title" id="apply-heading">궁금한 상품의 후기를 검토해 보세요</h2>
          <p className="rs-section-desc">{preview ? "신청부터 수정·삭제까지 체험해 보세요. 새로고침하면 입력한 내용은 사라져요." : "상품명이나 링크를 등록하면 신청 목록에서 다시 확인하고 수정할 수 있어요."}</p>
        </div>
        <div className="rs-apply-grid">
          <Card className="rs-form-card p-6 sm:p-8">
            <div className="rs-form-header-row">
              <span className="rs-step-badge"><Plus aria-hidden="true" size={18} /></span>
              <h3 className="rs-form-title">새 검토 신청</h3>
            </div>
            <p className="rs-form-sub">{preview ? "상품명이나 링크를 입력하고 참고 이미지를 첨부해 보세요." : "상품 정보와 참고 이미지를 저장해요. 공개 목록이므로 개인정보는 제외해 주세요."}</p>
            <Link href="/requests/new" className="rs-primary-btn gap-2">{preview ? "신청서 체험하기" : "신청서 작성하기"} <ArrowRight size={16} /></Link>
          </Card>
          <Card id="lookup" className="rs-form-card p-6 sm:p-8">
            <div className="rs-form-header-row">
              <span className="rs-step-badge is-navy"><ListChecks aria-hidden="true" size={18} /></span>
              <h3 className="rs-form-title">신청 목록</h3>
            </div>
            <p className="rs-form-sub">분류별로 상품을 찾아 신청 내용과 첨부 이미지를 확인해 보세요.</p>
            <Link href="/requests" className="rs-secondary-btn gap-2">신청 목록 보기 <ArrowRight size={16} /></Link>
          </Card>
        </div>
        <Link className="mt-6 flex items-center justify-center gap-2 text-sm font-bold text-primary" href="/explore">
          <FileSearch size={17} /> 상품 탐색과 가격 비교 체험하기
        </Link>
      </div>
    </section>
  )
}
