import { ArrowIcon } from "@/components/brand"

export function StoriesSection() {
  return (
    <section className="stories" id="stories" aria-labelledby="stories-heading">
      <div className="wrap">
        <div className="section-heading reveal">
          <p className="section-label">
            01 <span /> 후기에서 신호로
          </p>
          <h2 id="stories-heading">
            놓치기 쉬운 패턴을, <br />
            <em>근거와 함께.</em>
          </h2>
          <p className="section-desc">
            별점과 후기 수만으로 보이지 않던 작성 배경과 반복 패턴을 정리합니다.
          </p>
        </div>

        <article className="story-row story-one reveal">
          <div className="review-stage story-visual" aria-hidden="true">
            <div className="stage-circle" />
            <div className="review-paper paper-back">
              <span className="fake-lines">
                <b />
                <b />
                <b />
              </span>
            </div>
            <div className="review-paper paper-main">
              <span className="paper-top">
                <i>A</i>반복 문구 신호
              </span>
              <strong>비슷한 표현이 반복돼요.</strong>
              <p>여러 후기의 문장 패턴을 비교합니다.</p>
              <span className="paper-stars">★★★★☆</span>
            </div>
            <div className="review-paper paper-front">
              <span className="paper-top">
                <i>B</i>사진 재사용 신호
              </span>
              <strong>같은 사진이 다시 보여요.</strong>
              <p>이미지의 재사용 흔적을 확인합니다.</p>
            </div>
            <span className="visual-plus">+</span>
          </div>
          <div className="story-copy">
            <p className="story-example">
              <span className="story-number">01</span>신뢰 신호
            </p>
            <h3>
              별점 뒤에 숨은 <br />
              후기 패턴을 <br />
              찾습니다.
            </h3>
            <p>
              셀프 후기, 사진 재사용, 반복 문구와 <br />
              작성 시점이 몰린 구간을 신호로 보여줍니다.
            </p>
            <span className="story-note">
              신호와 원문을 함께 확인하기 <ArrowIcon />
            </span>
          </div>
        </article>

        <article className="story-row story-two reveal">
          <div className="story-copy">
            <p className="story-example">
              <span className="story-number">02</span>원문 근거
            </p>
            <h3>
              요약에서 끝내지 않고, <br />
              근거가 된 원문까지 <br />
              연결합니다.
            </h3>
            <p>
              쇼핑몰·블로그·커뮤니티의 경험을 모아 <br />
              공통점과 차이를 한눈에 정리합니다.
            </p>
            <span className="story-note">
              어떤 후기에서 나온 신호인지 확인하기 <ArrowIcon />
            </span>
          </div>
          <div className="browser-stage story-visual" aria-hidden="true">
            <div className="browser-wash" />
            <svg className="journey-line" viewBox="0 0 540 390" fill="none">
              <path
                d="M70 97C205-2 438 45 461 197c17 110-200 155-301 103"
                stroke="#9BA5F3"
                strokeWidth="2"
                strokeDasharray="6 7"
              />
              <path d="m166 288-16 13 21 8" stroke="#9BA5F3" strokeWidth="2" />
            </svg>
            <div className="browser-window browser-first">
              <div className="window-bar">
                <i />
                <i />
                <i />
                <b>쇼핑몰</b>
              </div>
              <div className="window-body">
                <span className="mini-bottle" />
                <div>
                  <strong>상품 후기</strong>
                  <span className="fake-lines">
                    <b />
                    <b />
                  </span>
                </div>
              </div>
            </div>
            <div className="browser-window browser-second">
              <div className="window-bar">
                <i />
                <i />
                <i />
                <b>블로그</b>
              </div>
              <div className="window-body">
                <div className="fake-photo" />
                <span className="fake-lines">
                  <b />
                  <b />
                  <b />
                </span>
              </div>
            </div>
            <div className="browser-window browser-third">
              <div className="window-bar">
                <i />
                <i />
                <i />
                <b>커뮤니티</b>
              </div>
              <div className="window-body">
                <span className="speech-shape" />
                <div>
                  <strong>다른 사람의 경험</strong>
                  <span className="fake-lines">
                    <b />
                    <b />
                  </span>
                </div>
              </div>
            </div>
            <span className="cursor-shape">
              <ArrowIcon />
            </span>
          </div>
        </article>

        <div className="balance-note reveal">
          <span className="balance-symbol" aria-hidden="true">
            ↗
          </span>
          <div>
            <strong>확실하지 않으면, 판단을 보류합니다.</strong>
            <p>근거가 부족한 후기를 억지로 진짜와 가짜로 나누지 않습니다.</p>
          </div>
        </div>
        <p className="examples-caption">
          위 화면과 신호는 서비스 개념을 설명하기 위한 예시이며, 실제 분석 결과가 아닙니다.
        </p>
      </div>
    </section>
  )
}
