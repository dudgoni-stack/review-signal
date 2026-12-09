import { ImageResponse } from "next/og"

export const alt = "별점보다, 믿을 신호 | 리뷰시그널"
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
          background: "#edf3bf",
          color: "#151d30",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 800, color: "#2c42d4" }}>리뷰시그널</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2, lineHeight: 1.15 }}>
            별점보다, 믿을 신호.
          </div>
          <div style={{ fontSize: 30, color: "#3e4b32" }}>
            후기 속 신호를 원문 근거와 함께
          </div>
        </div>
      </div>
    ),
    size
  )
}
