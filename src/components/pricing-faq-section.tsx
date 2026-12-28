"use client"

import { ArrowUpRight, Check, ExternalLink, ShieldAlert } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqItems, navItems, site, SURVEY_URL } from "@/content/landing"

export function PricingFaqSection({ preview }: { preview: boolean }) {
  return (
    <>
      <section id="pricing" className="rs-section reveal" aria-labelledby="pricing-heading">
        <div className="rs-container">
          <div className="rs-section-header">
            <span className="rs-kicker">PRICING & PRE-ORDER</span>
            <h2 id="pricing-heading" className="rs-section-title">
              첫 상품은 무료로 기준을 확인하고,
              <br className="hidden sm:inline" /> 다음 상품부터 합리적으로 이용하세요
            </h2>
            <p className="rs-section-desc">
              현재는 결제 기능 없이 실제 수요와 개선 의견을 확인하기 위한 사전 신청 및 사용자 설문을
              받고 있습니다.
            </p>
          </div>

          <div className="rs-pricing-grid">
            <article className="rs-price-card is-free">
              <div className="rs-price-top">
                <span className="rs-price-pill mint">{preview ? "무료 신청 체험" : "무료 검토 신청"}</span>
                <h3>첫 상품 1건</h3>
                <div className="rs-price-amount">
                  <strong>무료</strong>
                  <span>로그인 · 결제 수단 등록 없음</span>
                </div>
              </div>

              <ul className="rs-price-features">
                <li>
                  <Check aria-hidden="true" />
                  <span>최근 후기 최대 100건 확보 및 중복 제외</span>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <span>반복 표현 · 작성 시점 집중 신호 및 대표 원문 제공</span>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <span>유효 후기 30건 미만 시 판단 보류 사유 투명 안내</span>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <span>신청 내용 확인 및 수정·삭제</span>
                </li>
              </ul>

              <a href="#apply" className="rs-price-cta-light">
                {preview ? "신청 체험하기" : "무료 검토 신청하기"}
              </a>
            </article>

            <article className="rs-price-card is-navy">
              <div className="rs-price-top">
                <span className="rs-price-pill lime">다음 리포트 사전 신청</span>
                <h3>다음 다른 상품 1건</h3>
                <div className="rs-price-amount">
                  <strong>1,900원</strong>
                  <span>예정 가격 · 현재 결제 없이 사전 신청만 접수</span>
                </div>
              </div>

              <ul className="rs-price-features">
                <li>
                  <Check aria-hidden="true" />
                  <span>첫 무료 리포트와 동일한 검토 범위(최대 100건 원문 대조)</span>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <span>신호 요약 · 원문 근거 · 협찬 참고 · 보류 기준 동일 포함</span>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <span>정식 오픈 시 사전 신청자 우선 알림 및 초기 혜택 안내</span>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <span>원하는 카테고리·판매처 의견을 설문에 직접 반영</span>
                </li>
              </ul>

              <a
                id="survey-plan"
                href={SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rs-price-cta-lime"
              >
                <span>공식 설문으로 사전 신청 · 의견 남기기</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section id="faq" className="rs-section pb-16 reveal" aria-labelledby="faq-heading">
        <div className="rs-container rs-faq-wrap">
          <div className="rs-section-header">
            <span className="rs-kicker">FAQ</span>
            <h2 id="faq-heading" className="rs-section-title">
              자주 묻는 질문과 검토 기준
            </h2>
          </div>

          <div className="rs-faq-card">
            <Accordion defaultValue={["faq-1"]} className="rs-accordion">
              {faqItems.map((item) => (
                <AccordionItem key={item.id} value={item.id} className="rs-accordion-item">
                  <AccordionTrigger className="rs-accordion-trigger">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="rs-accordion-content">
                    <p>{preview && item.id === "faq-4"
                      ? "지금은 신청 화면과 예시 리포트를 체험할 수 있어요. 새로고침하면 입력한 내용은 사라지고 결제는 진행되지 않아요."
                      : item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <footer className="rs-footer">
        <div className="rs-container rs-footer-inner">
          <div className="rs-footer-brand">
            <div className="flex items-center gap-2.5">
              <span className="rs-brand-mark" aria-hidden="true">
                &ldquo;
              </span>
              <strong>{site.name}</strong>
            </div>
            <p>
              흩어진 후기 속 반복 표현과 작성 시점 신호를 원문 근거와 함께 정리합니다.
              <br />리포트에 표시된 건수와 원문 문장은 서비스 이해를 돕기 위한
              예시입니다.
            </p>
            <p className="rs-footer-ethics">
              <ShieldAlert aria-hidden="true" />
              <span>신호 없음 ≠ 보증 · 근거 부족 시 판단 보류</span>
            </p>
          </div>

          <div className="rs-footer-links">
            <nav aria-label="푸터 섹션 바로가기" className="rs-footer-nav">
              {navItems.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={SURVEY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rs-footer-survey"
            >
              <span>사용자 의견 설문 참여하기</span>
              <ExternalLink aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
