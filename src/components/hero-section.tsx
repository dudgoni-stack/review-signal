import Image from "next/image"
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react"

export function HeroSection({ preview }: { preview: boolean }) {
  return (
    <section className="rs-section pt-6 sm:pt-10" aria-labelledby="hero-heading">
      <div className="rs-container">
        <div className="rs-hero-banner">
          <div className="rs-hero-copy">
            <div className="rs-hero-eyebrow">
              <span className="rs-eyebrow-dot" aria-hidden="true" />
              <span>{preview ? "후기 검토 신청 체험" : "후기를 읽는 새로운 기준 · 무료 검토 신청"}</span>
            </div>

            <h1 id="hero-heading" className="rs-hero-title">
              후기 너머,
              <br />
              <span>근거부터.</span>
            </h1>

            <p className="rs-hero-desc">
              {preview ? (
                "신청과 이미지 첨부를 체험할 수 있어요. 새로고침하면 신청 내역이 사라져요."
              ) : (
                <strong>신청 내역과 참고 이미지를 실제로 저장해요.</strong>
              )}{" "}
              후기 분석은 <strong>예시 리포트</strong>에서 체험해 보세요.
            </p>

            <ul className="rs-hero-badges" aria-label="신청과 리포트 체험 안내">
              <li>
                <CheckCircle2 aria-hidden="true" />
                <span>상품명 또는 링크로 신청</span>
              </li>
              <li>
                <CheckCircle2 aria-hidden="true" />
                <span>신청 내역 수정·삭제</span>
              </li>
              <li>
                <CheckCircle2 aria-hidden="true" />
                <span>예시 원문에서 반복 표현과 작성 시점 확인</span>
              </li>
            </ul>

            <div className="rs-hero-actions">
              <a href="#apply" className="rs-btn-hero-primary">
                <span>검토 신청 살펴보기</span>
                <ArrowRight aria-hidden="true" />
              </a>
              <a href="#showcase" className="rs-btn-hero-secondary">
                예시 리포트 직접 눌러보기
              </a>
            </div>
          </div>

          <div className="rs-hero-stage">
            <div className="rs-hero-art-wrap">
              <Image
                src="/figma/art-signal-lens.png"
                alt="후기 문장 속 신호를 돋보기로 검토하는 3D 일러스트"
                width={260}
                height={292}
                priority
                className="rs-hero-art"
              />
            </div>

            <a
              href="#showcase"
              className="rs-hero-preview-card"
              aria-label="데일리 프로바이오틱스 30포 예시 리포트 체험 섹션으로 이동"
            >
              <div className="rs-hero-preview-top">
                <Image
                  src="/figma/product-probiotic.png"
                  alt="데일리 프로바이오틱스 30포 상품 예시 이미지"
                  width={52}
                  height={64}
                  className="rs-hero-preview-thumb"
                />
                <div className="rs-hero-preview-meta">
                  <span className="rs-preview-tag">예시 리포트 · 검토 완료</span>
                  <strong>데일리 프로바이오틱스 30포</strong>
                  <span>확보 80건 중 유효 후기 72건 대조</span>
                </div>
                <div className="rs-hero-mini-gauge" aria-label="유효 후기 72건">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="27" className="rs-gauge-track" strokeWidth="5.5" />
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      className="rs-gauge-arc"
                      strokeWidth="5.5"
                      strokeDasharray="169.6"
                      strokeDashoffset="17"
                    />
                  </svg>
                  <strong>72</strong>
                </div>
              </div>

              <div className="rs-hero-preview-signals">
                <div className="rs-mini-signal warm">
                  <Image src="/figma/signal-repeat.png" alt="" width={24} height={24} />
                  <span>반복 표현</span>
                  <strong>9건</strong>
                </div>
                <div className="rs-mini-signal cool">
                  <Image src="/figma/signal-timing.png" alt="" width={24} height={24} />
                  <span>작성 시점</span>
                  <strong>12건</strong>
                </div>
              </div>

              <div className="rs-hero-preview-foot">
                <span className="rs-hero-ethics">
                  <ShieldCheck aria-hidden="true" />
                  신호 없음 ≠ 보증 · 근거 부족 시 판단 보류
                </span>
                <span className="rs-hero-jump">원문 대조 체험 ›</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
