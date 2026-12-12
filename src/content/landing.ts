export const site = {
  name: "리뷰시그널",
  title: "후기 너머, 근거부터",
  description:
    "별점만으로는 알기 어려운 반복 표현과 작성 시점 집중 신호를 판매처 원문 근거와 함께 정리해 드리는 후기 신뢰 신호 리포트 서비스입니다.",
  url: "https://review-signal-landing.vercel.app",
} as const

export const SURVEY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf3KLLzAEddRndMaey9nP-y7NGn_AtaBh36Zwxm7ZJDP7syDQ/viewform"

export const DEMO_RECEIPT_CODE = "RS-EX-1103"

export const categories = ["건강기능식품", "이너뷰티", "화장품·기타"] as const

export type Category = (typeof categories)[number]

export const navItems = [
  { href: "#problem", label: "문제와 해결" },
  { href: "#showcase", label: "리포트 체험" },
  { href: "#apply", label: "무료 신청·조회" },
  { href: "#pricing", label: "요금·사전신청" },
  { href: "#faq", label: "FAQ" },
] as const

export const painPoints = [
  {
    badge: "문제 01 · 별점과 체감의 괴리",
    title: "별점 4.9인데 막상 읽으면 비슷한 칭찬뿐",
    description:
      "상위 후기 몇 개만 보고 샀다가 실패한 경험 때문에, 결국 낮은 별점 탭과 블로그·커뮤니티까지 탭을 열 개씩 띄우게 됩니다.",
    stat: "구매 전 추가 탐색 10~30분+",
  },
  {
    badge: "문제 02 · 신호와 참고 정보의 혼재",
    title: "협찬 표기 후기와 단기 몰림 후기가 한데 섞임",
    description:
      "정직하게 협찬임을 밝힌 후기까지 무조건 광고로 의심하거나, 반대로 특정 이틀에 몰린 반복 문구를 놓치기 쉽습니다.",
    stat: "반복 문구 · 시점 집중 식별 피로",
  },
  {
    badge: "문제 03 · 근거 없는 요약의 불안함",
    title: "'좋다·나쁘다' 결론만 주는 요약은 또 의심하게 됨",
    description:
      "원문 근거 없이 점수나 등급만 매기는 도구는 왜 그런 결과가 나왔는지 알 수 없어 결국 원문을 다시 찾아보게 만듭니다.",
    stat: "단정 대신 원문 대조 근거 필요",
  },
] as const

export const processSteps = [
  {
    step: "01",
    title: "상품을 보내 주세요",
    subtitle: "링크 또는 상품명 중 하나면 충분해요",
    description:
      "로그인이나 회원가입 없이 고민 중인 상품 페이지 링크 또는 정확한 상품명만 입력하면 첫 상품 1건을 무료로 접수할 수 있습니다.",
  },
  {
    step: "02",
    title: "운영자가 원문을 검토해요",
    subtitle: "최근 후기 최대 100건 · 48시간 이내 목표",
    description:
      "중복·범위 밖 후기를 먼저 걸러 유효 후기를 확정한 뒤, 반복되는 표현 구절과 특정 날짜 작성 시점 집중 여부를 원문과 대조합니다.",
  },
  {
    step: "03",
    title: "근거와 한계를 함께 확인해요",
    subtitle: "신호 요약 · 대표 원문 · 판단 보류 사유",
    description:
      "조작 단정이나 품질 보증 대신 확인된 신호 건수와 원문 문장을 나란히 보여 드리고, 유효 후기 30건 미만이면 억지 판정 없이 보류합니다.",
  },
] as const

export type ScenarioId = "signal" | "clean" | "hold"

export interface ReviewQuote {
  n: string
  meta: string
  segments: ReadonlyArray<{ text: string; highlight?: boolean }>
  context: string
}

export interface ReportScenario {
  id: ScenarioId
  tabLabel: string
  tabSub: string
  productName: string
  category: string
  seller: string
  thumbnail: string
  thumbnailAlt: string
  statusBadge: string
  statusTone: "blue" | "teal" | "amber"
  period: string
  reviewDate: string
  totalCount: number
  validCount: number
  excludedCount: number
  excludedReason: string
  minCriteriaCount: number
  repeatCount: number
  timingCount: number
  sponsorCount: number
  headline: string
  guideNote: string
  commonPhrase?: string
  timingSpike?: {
    title: string
    summary: string
    days: ReadonlyArray<{ label: string; count: number; ratio: number; accent?: boolean }>
    caveat: string
  }
  quotes: ReadonlyArray<ReviewQuote>
}

export const reportScenarios: ReadonlyArray<ReportScenario> = [
  {
    id: "signal",
    tabLabel: "신호 발견 예시",
    tabSub: "반복 표현 9건 · 작성 시점 12건",
    productName: "데일리 프로바이오틱스 30포",
    category: "건강기능식품",
    seller: "예시 판매처 A",
    thumbnail: "/figma/product-probiotic.png",
    thumbnailAlt: "데일리 프로바이오틱스 30포 패키지 예시 이미지",
    statusBadge: "검토 완료",
    statusTone: "blue",
    period: "2026.09.01–10.31",
    reviewDate: "2026.11.03",
    totalCount: 80,
    validCount: 72,
    excludedCount: 8,
    excludedReason: "중복·범위 밖 후기 8건을 제외했어요.",
    minCriteriaCount: 30,
    repeatCount: 9,
    timingCount: 12,
    sponsorCount: 6,
    headline: "확인할 신호 2가지가 포착됐어요",
    guideNote:
      "반복 표현(9건)과 이틀간의 작성 시점 집중(12건)을 원문과 함께 대조해 볼 수 있는 대표 리포트 예시입니다. 협찬 표기(6건)는 의심 신호가 아닌 참고 정보로 분리합니다.",
    commonPhrase: "포장이 깔끔",
    timingSpike: {
      title: "작성 시점 집중 · 이틀에 모인 12건",
      summary: "전체 검토 기간(61일) 유효 후기 72건 중 12건이 10.20~10.21 이틀에 집중됐어요.",
      days: [
        { label: "2026.10.20 집중일", count: 7, ratio: 100, accent: true },
        { label: "2026.10.21 집중일", count: 5, ratio: 72, accent: true },
        { label: "나머지 59일 일평균 (총 60건)", count: 1, ratio: 16, accent: false },
      ],
      caveat:
        "시점 집중만으로 조작을 단정할 수 없어요. 특가 행사나 일괄 배송 일정 여부는 판매처 외부에서 확인하지 못했어요.",
    },
    quotes: [
      {
        n: "01",
        meta: "예시 · 판매처 A · 2026.10.20",
        segments: [
          { text: "매일 챙겨 먹기 편해요. " },
          { text: "포장이 깔끔", highlight: true },
          { text: "해서 만족해요." },
        ],
        context:
          "배송이 빨랐고 한 포씩 가지고 다니기 편했어요. 아직 사용 기간이 짧아 더 지켜보려 해요. (예시 원문이며 실제 리포트에서는 판매처 원문 위치와 대조합니다.)",
      },
      {
        n: "02",
        meta: "예시 · 판매처 A · 2026.10.21",
        segments: [
          { text: "매일 챙겨 먹기 편하고 " },
          { text: "포장이 깔끔", highlight: true },
          { text: "해요." },
        ],
        context:
          "가루 날림이 적고 개별 스틱이라 사무실에 두고 먹기 괜찮았어요. 꾸준히 먹어보고 재구매 결정하려고 합니다. (예시 원문입니다.)",
      },
      {
        n: "03",
        meta: "예시 · 판매처 A · 2026.10.23",
        segments: [
          { text: "포장이 깔끔", highlight: true },
          { text: "해서 만족해요. 챙겨 먹기도 편해요." },
        ],
        context:
          "선물용으로도 무난해 보이고 박스 상태가 깨끗하게 도착했어요. 일주일 정도 섭취 중입니다. (예시 원문입니다.)",
      },
    ],
  },
  {
    id: "clean",
    tabLabel: "뚜렷한 신호 없음 예시",
    tabSub: "유효 후기 72건 · 특이 신호 0건",
    productName: "데일리 수분 세럼 30ml",
    category: "화장품·기타",
    seller: "예시 판매처 B",
    thumbnail: "/figma/product-serum.png",
    thumbnailAlt: "데일리 수분 세럼 30ml 보틀 예시 이미지",
    statusBadge: "검토 완료",
    statusTone: "teal",
    period: "2026.09.01–10.31",
    reviewDate: "2026.11.03",
    totalCount: 80,
    validCount: 72,
    excludedCount: 8,
    excludedReason: "중복·단순 텍스트 미포함 후기 8건을 제외했어요.",
    minCriteriaCount: 30,
    repeatCount: 0,
    timingCount: 0,
    sponsorCount: 4,
    headline: "뚜렷한 신호를 못 찾았어요",
    guideNote:
      "유효 후기 72건을 검토한 결과 특정 문구 쏠림이나 비정상적인 날짜 집중이 발견되지 않은 예시입니다. 단, '신호 없음'이 제품 효능이나 품질 보증을 의미하지는 않습니다.",
    quotes: [
      {
        n: "01",
        meta: "예시 · 판매처 B · 2026.10.15",
        segments: [
          {
            text: "세안 후 두 방울씩 바르고 있어요. 사용한 지 얼마 되지 않아 피부 변화는 더 지켜보고 있어요.",
          },
        ],
        context:
          "제형은 물처럼 흐르는 편이고 향이 거의 없어서 무난해요. 환절기 보습감은 크림과 같이 써야 충분했습니다. (예시 원문입니다.)",
      },
      {
        n: "02",
        meta: "예시 · 판매처 B · 2026.09.28",
        segments: [
          {
            text: "스포이드 타입이라 양 조절이 쉽고 화장 전에 밀리지 않아서 아침용으로 쓰고 있어요.",
          },
        ],
        context:
          "건성 피부 기준 단독 사용보다는 로션 전 단계에 바르기 좋았습니다. 두 주째 사용 중입니다. (예시 원문입니다.)",
      },
    ],
  },
  {
    id: "hold",
    tabLabel: "판단 보류 예시",
    tabSub: "유효 18건 / 최소 기준 30건 미달",
    productName: "저분자 콜라겐 펩타이드 14포",
    category: "이너뷰티",
    seller: "예시 판매처 C",
    thumbnail: "/figma/product-probiotic.png",
    thumbnailAlt: "이너뷰티 스틱형 상품 판단 보류 예시 이미지",
    statusBadge: "판단 보류",
    statusTone: "amber",
    period: "2026.09.01–10.31",
    reviewDate: "2026.11.03",
    totalCount: 24,
    validCount: 18,
    excludedCount: 6,
    excludedReason: "동일 계정 중복·범위 밖 후기 6건을 제외했어요.",
    minCriteriaCount: 30,
    repeatCount: 0,
    timingCount: 0,
    sponsorCount: 2,
    headline: "판단할 근거가 더 필요해요",
    guideNote:
      "확보된 24건 중 중복 6건을 제외하면 유효 후기가 18건으로 최소 검토 기준(30건)에 못 미칩니다. 리뷰시그널은 근거가 부족할 때 억지로 '신호 없음'으로 표시하지 않고 보류 사유를 투명하게 안내합니다.",
    quotes: [
      {
        n: "01",
        meta: "예시 · 판매처 C · 유효 18건 중 대표 1건",
        segments: [{ text: "매일 챙겨 먹기 편해서 재구매했어요. 맛도 무난한 편이에요." }],
        context:
          "표본 수가 30건 미만일 때는 우연한 표현 겹침과 실제 패턴을 구분하기 어려워 신호 판정을 내리지 않습니다. (예시 원문입니다.)",
      },
    ],
  },
] as const

export const lookupTimeline = [
  {
    step: "01",
    title: "상품 확인",
    state: "완료",
    detail: "데일리 프로바이오틱스 30포 · 판매처 A 상품 식별 완료",
    status: "done",
  },
  {
    step: "02",
    title: "후기 수집",
    state: "완료",
    detail: "최근 2개월 후기 80건 확보 및 중복 8건 분리",
    status: "done",
  },
  {
    step: "03",
    title: "원문 대조",
    state: "진행 중",
    detail: "운영자가 반복 표현 및 작성 시점 집중 구간 원문 대조 중",
    status: "active",
  },
  {
    step: "04",
    title: "리포트 전달",
    state: "대기",
    detail: "접수 후 48시간 이내 전달 목표 · 지연 시 새 예정일 안내",
    status: "pending",
  },
] as const

export const faqItems = [
  {
    id: "faq-1",
    question: "유효 후기가 30건 미만이면 왜 '신호 없음' 대신 판단을 보류하나요?",
    answer:
      "후기 표본이 너무 적을 때 '신호 없음'으로 표시하면 소비자가 안전 보증으로 오해하기 쉽습니다. 리뷰시그널은 중복·범위 밖 후기를 제외한 유효 후기가 30건 미만일 경우 억지로 판정하지 않고 보류 사유와 확인된 범위만 정직하게 전달합니다.",
  },
  {
    id: "faq-2",
    question: "협찬·체험단 표기가 있는 후기는 왜 의심 신호 건수에서 빼나요?",
    answer:
      "대가성 여부를 투명하게 밝힌 협찬 표기 자체는 정상적인 표시 광고 준수 행위이기 때문입니다. 의심 신호로 합산해 왜곡하지 않고, 실구매 후기 비중을 가늠하실 수 있도록 '참고 정보' 항목으로만 별도 분리해 보여 드립니다.",
  },
  {
    id: "faq-3",
    question: "'뚜렷한 신호를 못 찾았어요'는 품질이 보증된 상품이라는 뜻인가요?",
    answer:
      "아닙니다. 검토한 최근 후기 범위 안에서 반복 문구 쏠림이나 급격한 작성 시점 집중 패턴이 발견되지 않았다는 뜻일 뿐, 제품의 실제 효능이나 안전성을 보증하지 않습니다. 항상 원문 맥락과 개인별 조건을 함께 살펴보셔야 합니다.",
  },
  {
    id: "faq-4",
    question: "지금 랜딩 페이지에서 신청하면 실제 리포트나 결제가 진행되나요?",
    answer:
      "현재 랜딩 페이지의 상품 신청·접수번호 조회 영역은 서비스 흐름을 즉시 체험해 보실 수 있도록 구성된 예시 데모이며 실제 분석 API를 호출하거나 결제를 진행하지 않습니다. 실제 초기 체험 및 다음 리포트(예정가 1,900원) 사전 알림 신청은 하단 공식 설문 폼을 통해 접수하고 있습니다.",
  },
] as const
