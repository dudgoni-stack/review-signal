import Image from "next/image"

export function HeroSection() {
  return (
    <section className="hero-card" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-kicker">후기를 읽는 새로운 기준</p>
        <h1 id="hero-title">
          후기 너머,
          <br />
          <em>근거부터.</em>
        </h1>
        <p>
          흩어진 후기 속 신호를
          <br />
          원문과 함께 확인해요.
        </p>
      </div>
      <Image
        className="hero-art"
        src="/figma/art-signal-lens.png"
        alt=""
        width={1199}
        height={1312}
        sizes="156px"
        priority
      />
    </section>
  )
}
