import { ImageResponse } from "next/og"

export const alt = "후기 너머, 근거부터 | 리뷰시그널"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#192b46",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 800, color: "#e3f2d6" }}>리뷰시그널</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2, lineHeight: 1.15 }}>
            후기 너머, 근거부터.
          </div>
          <div style={{ fontSize: 30, color: "#bdcae0" }}>
            흩어진 후기 속 신호를 원문과 함께
          </div>
        </div>
      </div>
    ),
    size
  )
}
