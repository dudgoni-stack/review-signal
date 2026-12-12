import { Info } from "lucide-react"

export function GuideScreen() {
  return (
    <div className="screen-pad guide-screen">
      <h2>예시 리포트를 읽는 기준</h2>
      <p className="trust">
        <Info aria-hidden="true" />
        <span>
          <strong>신호 없음 ≠ 보증</strong> · 근거 부족 시 판단 보류
        </span>
      </p>
      <article>
        <h3>같은 표현</h3>
        <p>같은 표현만으로 조작을 단정하지 않아요. 반복 표현은 확인할 신호이고, 흔한 표현이거나 같은 구매 조건 때문일 수도 있어요.</p>
      </article>
      <article>
        <h3>협찬 표기</h3>
        <p>표기했다는 이유만으로 조작·의심 신호로 세지 않아요. 협찬 표기는 참고 정보입니다.</p>
      </article>
      <article>
        <h3>합계</h3>
        <p>신호 항목은 서로 겹칠 수 있어 합계로 해석하지 않아요.</p>
      </article>
      <p className="fine">이 안내 문장은 예시 리포트와 같은 기준을 적은 것입니다.</p>
    </div>
  )
}
