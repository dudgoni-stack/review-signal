import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"

import "./v2-app.css"

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://review-signal-landing.vercel.app")

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F2F4F6",
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "리뷰시그널 — AI 리뷰 진위 분석 · 최저가 비교",
  description:
    "협찬·AI 허수 후기를 분리해 진짜 리뷰 신뢰지수와 4구간 상품 추천지수를 계산하고 최저가 판매처까지 한 번에 연결하는 모바일 쇼핑 웹앱",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "리뷰시그널 — AI 리뷰 진위 분석 · 최저가 비교",
    description:
      "협찬·AI 허수 후기를 분리해 진짜 리뷰 신뢰지수와 4구간 상품 추천지수를 계산하고 최저가 판매처까지 연결합니다.",
    locale: "ko_KR",
    type: "website",
    siteName: "리뷰시그널",
  },
  twitter: {
    card: "summary_large_image",
    title: "리뷰시그널 — AI 리뷰 진위 분석 · 최저가 비교",
    description:
      "협찬·AI 허수 후기를 분리해 진짜 리뷰 신뢰지수와 4구간 상품 추천지수를 계산하고 최저가 판매처까지 연결합니다.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
