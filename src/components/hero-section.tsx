import Image from "next/image"

import { SurveyCta } from "@/components/survey-cta"

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-orbit" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="tiny-line" />
            <span className="eyebrow-copy">
              <span>AI REVIEW INTELLIGENCE</span> <span>구매 판단을 위한 리뷰 신호</span>
            </span>
          </p>
          <h1 id="hero-title">
            별점보다, <br />
            <span>믿을 신호.</span>
          </h1>
          <p className="hero-lead">
            리뷰시그널은 후기 속 <strong>셀프 후기·사진 재사용·반복 문구·작성 시점 집중</strong> 같은
            신호를 원문 근거와 함께 정리합니다.
          </p>
          <p className="hero-welcome">
            상품 링크 하나로 흩어진 후기를 모아, <br />
            구매 전에 확인할 근거로 바꿉니다.
          </p>
          <SurveyCta id="cta-hero" />
          <p className="survey-meta">
            <strong>현재 경험 조사 중</strong>
            <span>최대 8문항</span>
          </p>
          <p className="micro">건강기능식품·이너뷰티 구매 경험부터 검증하고 있어요.</p>
        </div>
        <figure className="hero-art" id="hero-art">
          <div className="art-disc" aria-hidden="true" />
          <div className="art-ring" aria-hidden="true" />
          <div className="art-label" aria-hidden="true">
            <span>FROM REVIEWS</span>
            <b>TO SIGNALS.</b>
          </div>
          <div className="sculpture-motion">
            <Image
              className="sculpture"
              src="/review-sculpture.png"
              alt="돋보기와 여러 후기 카드를 표현한 입체 일러스트"
              width={1254}
              height={1254}
              priority
            />
          </div>
          <figcaption>후기 속 패턴을 구매 근거로 바꾸는 리뷰시그널</figcaption>
        </figure>
        <div className="hero-bottom">
          <span>REVIEW SIGNAL</span>
          <span>리뷰는 많지만, 믿을 근거는 부족하니까.</span>
          <a className="down-mark" href="#stories" aria-label="다음 섹션으로 이동">
            ↓
          </a>
        </div>
      </div>
    </section>
  )
}

export function SignalRibbon() {
  return (
    <div className="experience-ribbon" aria-label="리뷰시그널이 확인하는 신호">
      <div className="ribbon-inner">
        <span>셀프 후기</span>
        <i aria-hidden="true">✳</i>
        <span>사진 재사용</span>
        <i aria-hidden="true">✳</i>
        <span>반복 문구</span>
        <i aria-hidden="true">✳</i>
        <span>작성 시점 집중</span>
      </div>
    </div>
  )
}
