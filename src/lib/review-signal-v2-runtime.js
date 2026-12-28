// Review Signal v2 Mobile Web App (Pages 1-4) interactive runtime
export function mountReviewSignalV2(container, markup) {
  if (!container) return function () {};
  container.innerHTML = markup;

    const THUMBS = {
      probioticStick: "/thumbs/probiotic_stick.jpg",
      probioticJar: "/thumbs/probiotic_jar.jpg",
      serum: "/thumbs/serum.jpg",
      humidifier: "/thumbs/humidifier.jpg",
      proteinTub: "/thumbs/protein_tub.jpg",
      earbuds: "/thumbs/earbuds.jpg",
      miniVacuum: "/thumbs/mini_vacuum.jpg"
    };

    /* Unified 1.75px Monochrome Linear SVG Icon Library (Zero Emojis) */
    const ICONS = {
      search: '<svg viewBox="0 0 20 20" class="w-4 h-4 flex-none" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="9" cy="9" r="5.5"/><path d="M13 13l3.6 3.6" stroke-linecap="round"/></svg>',
      link: '<svg viewBox="0 0 20 20" class="w-4 h-4 flex-none" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5l3-3"/><path d="M11 6.5l1.3-1.3a2.8 2.8 0 014 4L15 10.5"/><path d="M9 13.5l-1.3 1.3a2.8 2.8 0 01-4-4L5 9.5"/></svg>',
      clearX: '<svg viewBox="0 0 16 16" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
      checkSmall: '<svg viewBox="0 0 16 16" class="w-3.5 h-3.5 flex-none" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-6.5"/></svg>',
      warnFill: '<svg viewBox="0 0 16 16" class="w-3.5 h-3.5 flex-none" fill="currentColor"><path d="M7.13 2.5a1 1 0 011.74 0l5.2 9.1A1 1 0 0113.2 13H2.8a1 1 0 01-.87-1.4l5.2-9.1zM8 6a.65.65 0 00-.65.65v2.4a.65.65 0 101.3 0v-2.4A.65.65 0 008 6zm0 5.35a.7.7 0 100-1.4.7.7 0 000 1.4z"/></svg>',
      checkCircle: '<svg viewBox="0 0 20 20" class="w-[1.15rem] h-[1.15rem] flex-none" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.25"/><path d="M7.2 10.2l2 2 3.8-4.2"/></svg>',
      alertTriangle: '<svg viewBox="0 0 20 20" class="w-[1.15rem] h-[1.15rem] flex-none" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8.86 3.58a1.32 1.32 0 012.28 0l5.6 9.8A1.32 1.32 0 0115.6 15.35H4.4a1.32 1.32 0 01-1.14-1.97l5.6-9.8z"/><path d="M10 8v3.1M10 13.1h.01"/></svg>',
      awardMedal: '<svg viewBox="0 0 20 20" class="w-[1.15rem] h-[1.15rem] flex-none" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8.2" r="4.8"/><path d="M8.3 8.3l1.2 1.2 2.3-2.4"/><path d="M7.2 12.2L6 16.8l4-1.9 4 1.9-1.2-4.6"/></svg>',
      chevronRight: '<svg viewBox="0 0 16 16" class="w-3.5 h-3.5 flex-none" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.8L10.2 8 6 12.2"/></svg>',
      chevronUp: '<svg viewBox="0 0 16 16" class="w-3 h-3 flex-none" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 9.8L8 6l3.8 3.8"/></svg>',
      chevronDown: '<svg viewBox="0 0 16 16" class="w-3 h-3 flex-none" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 6.2L8 10l3.8-3.8"/></svg>',
      arrowUpRight: '<svg viewBox="0 0 16 16" class="w-3.5 h-3.5 flex-none" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11L11 5M6 5h5v5"/></svg>'
    };

    /* =====================================================================
       1단계 리뷰 신뢰지수 (5구간 톤온톤 컬러) & 2단계 상품 추천지수 (4구간 컬러)
       ===================================================================== */
    function evaluateTrustTier(trustScore, validCount) {
      if (validCount < 30) {
        return {
          code: "HOLD",
          badgeText: "표본 부족 보류",
          isWarn: false,
          oneLine: "실사용 후기가 30건 미만이라 판정을 보류했어요",
          cardBg: "bg-[#EAEFF5]",
          textCls: "text-[#4E5968]",
          denomCls: "text-[#4E5968]/60",
          infoBtnCls: "text-[#4E5968]/60 hover:text-[#191F28]",
          pillCls: "bg-white/80 text-[#4E5968]"
        };
      }
      if (trustScore < 40) {
        return {
          code: "T_DANGER",
          badgeText: "광고·허수 심각",
          isWarn: true,
          oneLine: "홍보성 후기 비중이 너무 높아 구매를 비추천해요",
          cardBg: "bg-[#FFF0F2]",
          textCls: "text-[#E11D48]",
          denomCls: "text-[#E11D48]/55",
          infoBtnCls: "text-[#E11D48]/55 hover:text-[#E11D48]",
          pillCls: "bg-[#FFE2E6] text-[#BE123C]"
        };
      }
      if (trustScore < 60) {
        return {
          code: "T_WARN",
          badgeText: "광고후기 주의",
          isWarn: true,
          oneLine: "광고 거품이 많아 유사 상품 비교를 권장해요",
          cardBg: "bg-[#FFF1F3]",
          textCls: "text-[#E11D48]",
          denomCls: "text-[#E11D48]/55",
          infoBtnCls: "text-[#E11D48]/55 hover:text-[#E11D48]",
          pillCls: "bg-[#FFE2E6] text-[#E11D48]"
        };
      }
      if (trustScore < 80) {
        return {
          code: "T_PASS",
          badgeText: "실구매 검증 통과",
          isWarn: false,
          oneLine: "홍보글을 빼도 무난하게 선택할 만한 상품이에요",
          cardBg: "bg-[#EAF9F2]",
          textCls: "text-[#059669]",
          denomCls: "text-[#059669]/55",
          infoBtnCls: "text-[#059669]/55 hover:text-[#059669]",
          pillCls: "bg-[#D1F5E4] text-[#047857]"
        };
      }
      return {
        code: "T_BEST",
        badgeText: "실사용자 강력 검증",
        isWarn: false,
        oneLine: "광고를 걷어내도 실사용자 만족도가 높은 상품이에요",
        cardBg: "bg-[#E8F8F0]",
        textCls: "text-[#059669]",
        denomCls: "text-[#059669]/55",
        infoBtnCls: "text-[#059669]/55 hover:text-[#059669]",
        pillCls: "bg-[#CFF3E2] text-[#065F46]"
      };
    }

    function evaluatePickTier(pickScore) {
      if (pickScore >= 85) {
        return {
          code: "P_TOP",
          label: "동급 최상위 스펙·단가",
          cardBg: "bg-[#ECF4FF]",
          scoreCls: "text-[#2563EB]",
          denomCls: "text-[#2563EB]/55",
          infoBtnCls: "text-[#2563EB]/55 hover:text-[#2563EB]",
          cardPillCls: "bg-[#D9E8FF] text-[#1D4ED8]",
          p3BlockBg: "bg-[#EEF5FF]",
          p3IconCls: "text-[#2563EB]",
          p3SubCls: "text-[#2563EB]/80",
          p3NumCls: "text-[#1D4ED8]",
          p4PillCls: "bg-[#EAF3FF] text-[#1D4ED8]"
        };
      }
      if (pickScore >= 70) {
        return {
          code: "P_GOOD",
          label: "가격·스펙 양호",
          cardBg: "bg-[#ECF7FE]",
          scoreCls: "text-[#0284C7]",
          denomCls: "text-[#0284C7]/55",
          infoBtnCls: "text-[#0284C7]/55 hover:text-[#0284C7]",
          cardPillCls: "bg-[#D7EFFD] text-[#0369A1]",
          p3BlockBg: "bg-[#E8F6FE]",
          p3IconCls: "text-[#0284C7]",
          p3SubCls: "text-[#0284C7]/80",
          p3NumCls: "text-[#0369A1]",
          p4PillCls: "bg-[#E6F5FE] text-[#0284C7]"
        };
      }
      if (pickScore >= 55) {
        return {
          code: "P_AVG",
          label: "가격·스펙 기준 무난",
          cardBg: "bg-[#FEF7E6]",
          scoreCls: "text-[#D97706]",
          denomCls: "text-[#D97706]/55",
          infoBtnCls: "text-[#D97706]/55 hover:text-[#D97706]",
          cardPillCls: "bg-[#FDEBC2] text-[#B45309]",
          p3BlockBg: "bg-[#FEF5DC]",
          p3IconCls: "text-[#D97706]",
          p3SubCls: "text-[#B45309]/80",
          p3NumCls: "text-[#B45309]",
          p4PillCls: "bg-[#FEF3C7] text-[#B45309]"
        };
      }
      return {
        code: "P_LOW",
        label: "동급 대비 단가 비쌈",
        cardBg: "bg-[#EAEFF5]",
        scoreCls: "text-[#4E5968]",
        denomCls: "text-[#4E5968]/60",
        infoBtnCls: "text-[#4E5968]/60 hover:text-[#191F28]",
        cardPillCls: "bg-[#DCE3EC] text-[#333D4B]",
        p3BlockBg: "bg-[#F2F4F6]",
        p3IconCls: "text-[#6B7684]",
        p3SubCls: "text-[#6B7684]",
        p3NumCls: "text-[#333D4B]",
        p4PillCls: "bg-[#EAEFF5] text-[#4E5968]"
      };
    }

    /* =====================================================================
       Product Catalog Across 6 Categories
       ===================================================================== */
    const CATALOG = {
      protein: {
        keywordLabel: "프로틴",
        refineChips: ["#가성비 대용량", "#분리유청 WPI", "#초코맛"],
        avgUnitCost: 1195,
        products: [
          {
            id: "prot-gold",
            name: "옵티멈 골드스탠다드 웨이 프로틴 초코 2.27kg",
            thumb: THUMBS.proteinTub,
            mallStar: "★4.9",
            realStar: "★4.8",
            price: 65900,
            otherMallPrice: 73500,
            unitCost: 890,
            unitPriceText: "1회분(30g)당 890원",
            specText: "2.27kg(74회분) · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "골드 스탠다드 웨이 프로틴 2.27kg",
            trustScore: 88,
            scores: { balance: 91, price: 89, quality: 95 },
            breakdown: { ad: 7, ai: 3, spam: 4, pos: 74, neg: 5, neu: 7 },
            topKeywords: [
              { label: "찬물 풀림 우수", count: 48, tone: "pos" },
              { label: "깔끔한 초코맛", count: 31, tone: "pos" },
              { label: "직구 배송 편차", count: 8, tone: "neu" }
            ],
            posSummary: "쉐이커 몇 번만 흔들어도 뭉침 없이 찬물에 깔끔하게 녹고 속 더부룩함이 적음",
            negSummary: "해외 직구 물량이라 통관 일정에 따라 배송이 2~3일 걸릴 때가 있음",
            repurchaseSummary: "2통 이상 정착 재구매 언급 34% · 한 달 이상 복용자 만족도 91% 유지",
            quotes: [
              { kwIdx: 0, highlight: "찬물 풀림", tag: "실구매 · 4통째 재구매", text: "싼 프로틴 먹다가 돌아왔는데 찬물 풀림 하나는 진짜 독보적이라 뭉침이 제로예요." },
              { kwIdx: 0, highlight: "찬물 풀림", tag: "실구매 · 한 달 섭취", text: "얼음물에도 찬물 풀림 우수해서 운동 직후 깔끔하게 마시기 좋습니다." },
              { kwIdx: 1, highlight: "깔끔한 초코맛", tag: "실구매 · 두 달 섭취", text: "인공적인 비린내 없이 깔끔한 초코맛이라 물에만 타 먹어도 안 질립니다." },
              { kwIdx: 2, highlight: "직구 배송", tag: "실구매 · 재구매", text: "제품은 최고인데 직구 배송이라 떨어지기 일주일 전에 미리 시켜둡니다." }
            ]
          },
          {
            id: "prot-impact",
            name: "마이프로틴 임팩트 웨이 아이솔레이트 2.5kg",
            thumb: THUMBS.proteinTub,
            mallStar: "★4.7",
            realStar: "★4.5",
            price: 78200,
            otherMallPrice: 86900,
            unitCost: 940,
            unitPriceText: "1회분(30g)당 940원",
            specText: "2.5kg(83회분) · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "임팩트 웨이 아이솔레이트 2.5kg",
            trustScore: 84,
            scores: { balance: 78, price: 85, quality: 87 },
            breakdown: { ad: 9, ai: 4, spam: 7, pos: 63, neg: 9, neu: 8 },
            topKeywords: [
              { label: "WPI 유당불내증 편함", count: 41, tone: "pos" },
              { label: "지퍼백 밀폐 아쉽", count: 14, tone: "neg" },
              { label: "대용량 가성비", count: 22, tone: "pos" }
            ],
            posSummary: "분리유청(WPI) 2.5kg 대용량이라 우유 못 마시는 체질도 배 아픔 없이 가성비 좋게 섭취",
            negSummary: "플라스틱 통이 아닌 파우치 지퍼백 형태라 가루가 끼면 밀폐가 뻑뻑하다는 지적",
            repurchaseSummary: "밀폐 용기에 소분해 두고 재구매한다는 헬스장 정착 후기 26%",
            quotes: [
              { kwIdx: 0, highlight: "유당불내증", tag: "실구매 · 3포대째 정착", text: "WPI라 유당불내증 있는데도 속이 전혀 안 불편해서 이걸로 정착했어요." },
              { kwIdx: 1, highlight: "지퍼백 밀폐", tag: "실구매 · 한 달 섭취", text: "가루가 지퍼 홈에 껴서 지퍼백 밀폐 아쉽습니다. 다이소 통에 옮겨 담으세요." },
              { kwIdx: 2, highlight: "대용량 가성비", tag: "실구매 · 두 달 섭취", text: "2.5kg이라 세 달 가까이 먹어서 대용량 가성비 최고입니다." }
            ]
          },
          {
            id: "prot-power",
            name: "신타6 프로틴 파우더 초콜릿 밀크쉐이크 2.27kg",
            thumb: THUMBS.proteinTub,
            mallStar: "★4.8",
            realStar: "★3.1",
            price: 58900,
            otherMallPrice: 66500,
            unitCost: 1180,
            unitPriceText: "1회분(30g)당 1,180원",
            specText: "2.27kg(48회분) · 무료배송",
            deliveryType: "standard",
            coupangQuery: "신타6 초콜릿 밀크쉐이크 2.27kg",
            trustScore: 46,
            scores: { balance: 64, price: 68, quality: 62 },
            breakdown: { ad: 36, ai: 14, spam: 10, pos: 21, neg: 14, neu: 5 },
            topKeywords: [
              { label: "진한 밀크쉐이크맛", count: 19, tone: "pos" },
              { label: "당류·칼로리 높음", count: 14, tone: "neg" },
              { label: "1스쿱 양 대비 비쌈", count: 9, tone: "neu" }
            ],
            posSummary: "일반 초코우유보다 진한 맛이라 입문자도 거부감 없이 맛있게 마실 수 있음",
            negSummary: "협찬 후기를 빼면 순수 단백질 비율 대비 탄수화물·지방·칼로리가 높다는 불만 집중",
            repurchaseSummary: "맛 호평은 많으나 다이어트·린매스업 목적 재구매 언급은 7%로 낮음",
            quotes: [
              { kwIdx: 0, highlight: "밀크쉐이크맛", tag: "실구매 · 2주 섭취", text: "맛 하나는 패스트푸드점 진한 밀크쉐이크맛 그대로라 간식 같습니다." },
              { kwIdx: 1, highlight: "당류·칼로리 높음", tag: "실구매 · 3주 섭취", text: "성분표 보면 당류·칼로리 높음이라 다이어트용 프로틴으론 비추천해요." },
              { kwIdx: 2, highlight: "1스쿱 양 대비", tag: "실구매 · 한 달 섭취", text: "스쿱이 커서 금방 줄어들어 총통수 48회분이라 1스쿱 양 대비 비쌈이 느껴져요." }
            ]
          }
        ]
      },

      probiotics: {
        keywordLabel: "유산균",
        refineChips: ["#보장균수 100억", "#온가족 스틱형", "#냉장배송"],
        avgUnitCost: 489,
        products: [
          {
            id: "prob-trap",
            name: "프리미엄 생유산균 골드 30포",
            thumb: THUMBS.probioticStick,
            mallStar: "★4.9",
            realStar: "★2.8",
            price: 9900,
            otherMallPrice: 12900,
            unitCost: 330,
            unitPriceText: "1포 330원",
            specText: "30포 (2g x 30스틱)",
            deliveryType: "standard",
            coupangQuery: "생유산균 30포",
            trustScore: 42,
            scores: { balance: 76, price: 86, quality: 58 },
            breakdown: { ad: 38, ai: 16, spam: 10, pos: 20, neg: 12, neu: 4 },
            topKeywords: [
              { label: "맛·가격 만족", count: 21, tone: "pos" },
              { label: "효능 미체감", count: 12, tone: "neg" },
              { label: "단맛 과함", count: 7, tone: "neu" }
            ],
            posSummary: "개별 포장으로 섭취 간편",
            negSummary: "복용 후 체감 효과가 미미함",
            repurchaseSummary: "재구매 의사 언급 12%로 낮음",
            quotes: [
              { kwIdx: 1, highlight: "효능 미체감", tag: "실구매 · 2주 복용", text: "2주 먹었는데 성인 장 개선은 효능 미체감이에요" },
              { kwIdx: 1, highlight: "효능 미체감", tag: "실구매 · 3주 복용", text: "요구르트 맛만 좋고 효능 미체감이라 재구매 안 함" },
              { kwIdx: 0, highlight: "맛·가격 만족", tag: "실구매 · 아이 간식용", text: "만 원 이하라 맛·가격 만족해서 애들 입가심용으로만 줍니다." },
              { kwIdx: 2, highlight: "단맛 과함", tag: "실구매 · 2주 복용", text: "설탕 분유처럼 단맛 과함이라 건강기능식품 느낌은 덜해요." }
            ]
          },
          {
            id: "prob-core",
            name: "데일리 코어 유산균 60포",
            thumb: THUMBS.probioticStick,
            mallStar: "★4.7",
            realStar: "★4.6",
            price: 19800,
            otherMallPrice: 23500,
            unitCost: 330,
            unitPriceText: "1포 330원",
            specText: "60포(2개월분) · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "프로바이오틱스 유산균 60포",
            trustScore: 88,
            scores: { balance: 91, price: 89, quality: 88 },
            breakdown: { ad: 10, ai: 5, spam: 7, pos: 66, neg: 6, neu: 6 },
            topKeywords: [
              { label: "아침 배변 편안", count: 52, tone: "pos" },
              { label: "두달치 가성비", count: 38, tone: "pos" },
              { label: "물없이 퍽퍽함", count: 6, tone: "neg" }
            ],
            posSummary: "2주 이상 꾸준히 먹었을 때 아침 화장실 가기가 편안해졌다는 호평이 지배적",
            negSummary: "입자가 고와서 물 없이 털어 넣으면 입천장에 살짝 달라붙는다는 의견",
            repurchaseSummary: "2통 이상 재구매 정착 언급 21% · 한 달 복용 후에도 긍정률 85% 유지",
            quotes: [
              { kwIdx: 0, highlight: "아침 배변 편안", tag: "실구매 · 3통째 정착", text: "공복에 물 한 컵이랑 먹으면 아침 배변 편안해서 온 가족이 정착했어요." },
              { kwIdx: 1, highlight: "두달치 가성비", tag: "실구매 · 두 달 복용", text: "60포라 만구천 원대에 두달치 가성비 최고입니다." },
              { kwIdx: 2, highlight: "물없이 퍽퍽함", tag: "실구매 · 한 달 복용", text: "가루가 고와서 물없이 퍽퍽함이 조금 있으니 물이랑 드세요." }
            ]
          },
          {
            id: "prob-lacto",
            name: "락토 원스 냉장 보장균수 100억 유산균 30정",
            thumb: THUMBS.probioticJar,
            mallStar: "★4.8",
            realStar: "★4.8",
            price: 29400,
            otherMallPrice: 33900,
            unitCost: 980,
            unitPriceText: "1캡슐 980원",
            specText: "30정 · 냉장 무료배송",
            deliveryType: "fresh",
            coupangQuery: "보장균수 100억 냉장 유산균",
            trustScore: 94,
            scores: { balance: 82, price: 66, quality: 95 },
            breakdown: { ad: 5, ai: 2, spam: 4, pos: 81, neg: 4, neu: 4 },
            topKeywords: [
              { label: "확실한 장 체감", count: 61, tone: "pos" },
              { label: "초소형 목넘김", count: 34, tone: "pos" },
              { label: "냉장보관 번거로움", count: 5, tone: "neu" }
            ],
            posSummary: "가루형 유산균으로 효과 못 보던 예민한 장에서 확실히 체감했다는 평가",
            negSummary: "1캡슐당 980원으로 단가가 높고 외출 시 상온 휴대가 불편함",
            repurchaseSummary: "3통 이상 장기 정착 재구매 언급 29% · 품질 만족도 전 후보 중 1위",
            quotes: [
              { kwIdx: 0, highlight: "확실한 장 체감", tag: "실구매 · 4통째 재구매", text: "일주일 만에 확실한 장 체감이 와서 비싸도 계속 사 먹습니다." },
              { kwIdx: 1, highlight: "초소형 목넘김", tag: "실구매 · 두 달 복용", text: "쌀알만 한 크기라 초소형 목넘김이 너무 편해요." },
              { kwIdx: 2, highlight: "냉장보관 번거로움", tag: "실구매 · 한 달 복용", text: "출장 갈 때 냉장보관 번거로움이 살짝 있지만 효과는 확실합니다." }
            ]
          },
          {
            id: "prob-family",
            name: "패밀리 데일리 온가족 생유산균 스틱 50포",
            thumb: THUMBS.probioticStick,
            mallStar: "★4.6",
            realStar: "★4.4",
            price: 15900,
            otherMallPrice: 19500,
            unitCost: 318,
            unitPriceText: "1포 318원",
            specText: "50포 · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "패밀리 유산균 50포",
            trustScore: 78,
            scores: { balance: 67, price: 94, quality: 74 },
            breakdown: { ad: 14, ai: 6, spam: 8, pos: 56, neg: 9, neu: 7 },
            topKeywords: [
              { label: "최저 단가 부담없음", count: 39, tone: "pos" },
              { label: "아이와 함께 섭취", count: 27, tone: "pos" },
              { label: "순한 보장균수", count: 9, tone: "neu" }
            ],
            posSummary: "1만 5천 원대 최저가와 순한 맛으로 초등학생부터 어른까지 함께 먹기 좋음",
            negSummary: "보장균수 10억 제품이라 고함량 대비 빠른 변화는 완만하다는 의견",
            repurchaseSummary: "온 가족 데일리 유지용 재구매 언급 14% · 가성비 만족도 우수",
            quotes: [
              { kwIdx: 0, highlight: "최저 단가", tag: "실구매 · 한 달 복용", text: "50포 대용량이라 최저 단가 부담없음으로 매일 챙겨 먹어요." },
              { kwIdx: 1, highlight: "아이와 함께", tag: "실구매 · 재구매", text: "맛이 순해서 아이와 함께 섭취하기 딱 좋습니다." },
              { kwIdx: 2, highlight: "순한 보장균수", tag: "실구매 · 3주 복용", text: "순한 보장균수라 데일리 유지용으로 무난합니다." }
            ]
          }
        ]
      },

      humidifier: {
        keywordLabel: "가습기",
        refineChips: ["#통세척 간편", "#침실 무소음", "#스텐 열탕소독"],
        avgUnitCost: 3150,
        products: [
          {
            id: "hum-easy",
            name: "이지클린 통세척 무소음 데스크 가습기 1L",
            thumb: THUMBS.humidifier,
            mallStar: "★4.8",
            realStar: "★4.7",
            price: 24900,
            otherMallPrice: 28900,
            unitCost: 2490,
            unitPriceText: "100ml 2,490원",
            specText: "1L · C타입 유선 · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "통세척 무소음 탁상용 가습기 1L",
            trustScore: 91,
            scores: { balance: 92, price: 85, quality: 90 },
            breakdown: { ad: 8, ai: 3, spam: 5, pos: 73, neg: 6, neu: 5 },
            topKeywords: [
              { label: "설거지 통세척", count: 57, tone: "pos" },
              { label: "침실급 저소음", count: 42, tone: "pos" },
              { label: "유선 전용", count: 8, tone: "neu" }
            ],
            posSummary: "뚜껑을 열어 밥그릇처럼 손 넣어 통세척할 수 있고 머리맡에 둬도 소음이 거의 없음",
            negSummary: "내장 배터리가 없는 C타입 유선 전용이라 케이블을 꽂아 두고 써야 함",
            repurchaseSummary: "집에서 써보고 사무실용으로 추가 구매했다는 2대째 재구매 언급 19%",
            quotes: [
              { kwIdx: 0, highlight: "설거지 통세척", tag: "실구매 · 사무실 추가구매", text: "밥그릇 씻듯 설거지 통세척이 돼서 회사 책상용으로 하나 더 샀어요." },
              { kwIdx: 1, highlight: "침실급 저소음", tag: "실구매 · 한 달 사용", text: "머리맡에 틀어놔도 침실급 저소음이라 잠귀 밝은데도 숙면합니다." },
              { kwIdx: 2, highlight: "유선 전용", tag: "실구매 · 3주 사용", text: "배터리 내장형이 아닌 유선 전용이지만 출력이 일정해 더 좋아요." }
            ]
          },
          {
            id: "hum-uv",
            name: "퓨어스텐 열탕소독 올스텐 미니 가습기 800ml",
            thumb: THUMBS.humidifier,
            mallStar: "★4.9",
            realStar: "★4.8",
            price: 39800,
            otherMallPrice: 45500,
            unitCost: 4975,
            unitPriceText: "100ml 4,975원",
            specText: "800ml · 올스텐 · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "스테인리스 통세척 미니 가습기",
            trustScore: 93,
            scores: { balance: 81, price: 68, quality: 95 },
            breakdown: { ad: 6, ai: 2, spam: 4, pos: 79, neg: 5, neu: 4 },
            topKeywords: [
              { label: "열탕소독 위생", count: 54, tone: "pos" },
              { label: "핑크물때 해방", count: 38, tone: "pos" },
              { label: "높은 초기 가격", count: 9, tone: "neg" }
            ],
            posSummary: "수조 전체가 스테인리스라 끓는 물 열탕 소독과 식기세척기 세척이 가능해 위생 끝판왕",
            negSummary: "플라스틱 대비 무게감이 있고 3만 원대 후반이라 초기 구매 비용이 높음",
            repurchaseSummary: "아기방·비염 케어 목적 두 달 이상 장기 사용자 만족도 94% 유지",
            quotes: [
              { kwIdx: 0, highlight: "열탕소독 위생", tag: "실구매 · 아기방 2달 사용", text: "주말마다 끓는 물 부어 열탕소독 위생 관리하니 아기방에 안심입니다." },
              { kwIdx: 1, highlight: "핑크물때 해방", tag: "실구매 · 한 달 사용", text: "플라스틱 통 쓰다 넘어왔는데 핑크물때 해방이라 속이 다 시원해요." },
              { kwIdx: 2, highlight: "높은 초기 가격", tag: "실구매 · 재구매", text: "높은 초기 가격이 아깝지 않을 만큼 내구성이 튼튼합니다." }
            ]
          },
          {
            id: "hum-value",
            name: "스탠다드 심플 대용량 듀얼 분사 가습기 1.5L",
            thumb: THUMBS.humidifier,
            mallStar: "★4.6",
            realStar: "★4.5",
            price: 17900,
            otherMallPrice: 21500,
            unitCost: 1190,
            unitPriceText: "100ml 1,190원",
            specText: "1.5L · 듀얼 분무 · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "대용량 탁상용 듀얼 가습기 1.5L",
            trustScore: 79,
            scores: { balance: 76, price: 95, quality: 78 },
            breakdown: { ad: 12, ai: 5, spam: 7, pos: 59, neg: 9, neu: 8 },
            topKeywords: [
              { label: "풍부한 듀얼분무", count: 41, tone: "pos" },
              { label: "1.5L 최저단가", count: 33, tone: "pos" },
              { label: "투박한 외관", count: 10, tone: "neu" }
            ],
            posSummary: "1만 7천 원대에 1.5L 대용량 듀얼 분사구라 건조한 원룸 습도가 빠르게 상승함",
            negSummary: "실용적인 반투명 플라스틱 물통이라 인테리어 감성 디자인은 평범함",
            repurchaseSummary: "자취방 가성비 실사용 만족도 81% · 한 철 내내 고장 없이 무난히 유지",
            quotes: [
              { kwIdx: 0, highlight: "풍부한 듀얼분무", tag: "실구매 · 원룸 한 달", text: "풍부한 듀얼분무로 틀어놓으면 습도계 숫자가 금방 올라갑니다." },
              { kwIdx: 1, highlight: "1.5L 최저단가", tag: "실구매 · 자취방", text: "물 한 번 채우면 하루 종일 가는 1.5L 최저단가 가성비템이에요." },
              { kwIdx: 2, highlight: "투박한 외관", tag: "실구매 · 3주 사용", text: "투박한 외관이지만 잔고장 없고 분무량이 짱짱합니다." }
            ]
          },
          {
            id: "hum-trap",
            name: "초특가 무드등 미니 USB 가습기 300ml",
            thumb: THUMBS.humidifier,
            mallStar: "★4.8",
            realStar: "★2.6",
            price: 11900,
            otherMallPrice: 14500,
            unitCost: 3960,
            unitPriceText: "100ml 3,960원",
            specText: "300ml · 코튼필터형",
            deliveryType: "standard",
            coupangQuery: "미니 USB 가습기",
            trustScore: 38,
            scores: { balance: 59, price: 82, quality: 45 },
            breakdown: { ad: 44, ai: 12, spam: 12, pos: 16, neg: 13, neu: 3 },
            topKeywords: [
              { label: "무드등 감성", count: 15, tone: "pos" },
              { label: "2주 뒤 분무불량", count: 13, tone: "neg" },
              { label: "책상 물고임", count: 8, tone: "neg" }
            ],
            posSummary: "크기가 아담하고 무드등 조명이 예뻐 개봉 당일 만족도는 괜찮음",
            negSummary: "사은품 개봉기를 빼면 보름 만에 분무가 멈추거나 책상이 흥건해진다는 불만 41%",
            repurchaseSummary: "수령 당일 사은품 이벤트 후기 68% 편중 · 3주 차 고장 이탈 다수",
            quotes: [
              { kwIdx: 1, highlight: "2주 뒤 분무불량", tag: "실구매 · 3주 사용", text: "새 필터로 갈아 끼워도 2주 뒤 분무불량이 와서 결국 버렸습니다." },
              { kwIdx: 2, highlight: "책상 물고임", tag: "실구매 · 2주 사용", text: "한 시간만 틀어놔도 주변에 책상 물고임이 심해 서류가 다 젖어요." },
              { kwIdx: 0, highlight: "무드등 감성", tag: "실구매 · 개봉기", text: "조명 켜두면 무드등 감성 하나는 예쁩니다." }
            ]
          }
        ]
      },

      serum: {
        keywordLabel: "수분세럼",
        refineChips: ["#화장 안밀림", "#무향 저자극", "#대용량 100ml"],
        avgUnitCost: 4100,
        products: [
          {
            id: "serum-derma",
            name: "더마 저분자 히알루론 수분 세럼 50ml",
            thumb: THUMBS.serum,
            mallStar: "★4.8",
            realStar: "★4.7",
            price: 16500,
            otherMallPrice: 19900,
            unitCost: 3300,
            unitPriceText: "10ml 3,300원",
            specText: "50ml · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "저분자 히알루론산 세럼 50ml",
            trustScore: 90,
            scores: { balance: 91, price: 87, quality: 90 },
            breakdown: { ad: 9, ai: 4, spam: 5, pos: 71, neg: 5, neu: 6 },
            topKeywords: [
              { label: "화장 안 밀림", count: 55, tone: "pos" },
              { label: "무향 저자극", count: 36, tone: "pos" },
              { label: "겨울 단독 가벼움", count: 7, tone: "neu" }
            ],
            posSummary: "끈적임 없이 싹 흡수되어 아침 선크림·쿠션 전에 발라도 밀림이 전혀 없음",
            negSummary: "한겨울 악건성 피부에는 단독 보습이 가벼워 위에 크림 덧바름이 필요함",
            repurchaseSummary: "3병 이상 정착 재구매 언급 25% · 사계절 데일리 베이스 1위",
            quotes: [
              { kwIdx: 0, highlight: "화장 안 밀림", tag: "실구매 · 3병째 정착", text: "아침에 두 스포이드 바르고 쿠션 올려도 화장 안 밀림이라 정착했어요." },
              { kwIdx: 1, highlight: "무향 저자극", tag: "실구매 · 민감성 피부", text: "향료가 없어서 눈 시림 없는 무향 저자극 수분 세럼입니다." },
              { kwIdx: 2, highlight: "겨울 단독 가벼움", tag: "실구매 · 건성 피부", text: "흡수가 빠른 대신 겨울 단독 가벼움이 있어 수분크림 꼭 덧발라요." }
            ]
          },
          {
            id: "serum-cica",
            name: "시카 배리어 고농축 장벽 진정 앰플 30ml",
            thumb: THUMBS.serum,
            mallStar: "★4.8",
            realStar: "★4.8",
            price: 22800,
            otherMallPrice: 26500,
            unitCost: 7600,
            unitPriceText: "10ml 7,600원",
            specText: "30ml · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "시카 장벽 진정 앰플 30ml",
            trustScore: 93,
            scores: { balance: 79, price: 64, quality: 95 },
            breakdown: { ad: 7, ai: 3, spam: 4, pos: 78, neg: 4, neu: 4 },
            topKeywords: [
              { label: "붉은기 급속진정", count: 59, tone: "pos" },
              { label: "민감성 무자극", count: 33, tone: "pos" },
              { label: "적은 용량", count: 9, tone: "neg" }
            ],
            posSummary: "환절기 뒤집어진 피부와 붉은기를 3~4일 만에 가라앉힌다는 진정 호평",
            negSummary: "30ml 소용량이라 아침저녁 듬뿍 쓰면 3주 만에 비워 단가가 높음",
            repurchaseSummary: "상비템 재구매 언급 31% · 민감성 피부 품질 만족도 1위",
            quotes: [
              { kwIdx: 0, highlight: "붉은기 급속진정", tag: "실구매 · 5병째 상비템", text: "트러블 올라올 때 바르고 자면 다음 날 붉은기 급속진정 효과가 확실해요." },
              { kwIdx: 1, highlight: "민감성 무자극", tag: "실구매 · 두 달 사용", text: "피부과 다녀온 직후에도 따가움 없는 민감성 무자극 앰플입니다." },
              { kwIdx: 2, highlight: "적은 용량", tag: "실구매 · 재구매", text: "효과 대비 30ml 적은 용량이라 세일할 때 두 병씩 쟁입니다." }
            ]
          },
          {
            id: "serum-bulk",
            name: "데일리 수분 밸런스 대용량 펌핑 세럼 100ml",
            thumb: THUMBS.serum,
            mallStar: "★4.6",
            realStar: "★4.5",
            price: 13900,
            otherMallPrice: 17500,
            unitCost: 1390,
            unitPriceText: "10ml 1,390원",
            specText: "100ml · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "대용량 수분 세럼 100ml",
            trustScore: 79,
            scores: { balance: 68, price: 95, quality: 75 },
            breakdown: { ad: 12, ai: 6, spam: 7, pos: 58, neg: 9, neu: 8 },
            topKeywords: [
              { label: "100ml 짐승용량", count: 44, tone: "pos" },
              { label: "10ml 최저단가", count: 32, tone: "pos" },
              { label: "묽은 토너제형", count: 11, tone: "neu" }
            ],
            posSummary: "1만 3천 원대에 100ml 펌핑 용기라 얼굴부터 목까지 아낌없이 바르기 좋음",
            negSummary: "스킨에 가까운 가벼운 물 제형이라 쫀쫀한 고농축 영양감은 평범함",
            repurchaseSummary: "가성비 수분 베이스 재구매 언급 16% · 단가 대비 만족도 높음",
            quotes: [
              { kwIdx: 0, highlight: "100ml 짐승용량", tag: "실구매 · 한 달 사용", text: "펌핑형 100ml 짐승용량이라 샤워 직후 얼굴·목에 팍팍 바르기 최고예요." },
              { kwIdx: 1, highlight: "10ml 최저단가", tag: "실구매 · 재구매", text: "10ml 최저단가라 속건조 레이어링용으로 부담이 없습니다." },
              { kwIdx: 2, highlight: "묽은 토너제형", tag: "실구매 · 3주 사용", text: "쫀쫀함보다는 묽은 토너제형에 가까워 여름철에 특히 좋아요." }
            ]
          }
        ]
      },

      earbuds: {
        keywordLabel: "노캔 이어폰",
        refineChips: ["#출퇴근 지하철 노캔", "#통화품질", "#5만원대 가성비"],
        avgUnitCost: 58000,
        products: [
          {
            id: "ear-pro",
            name: "사운드코어 어댑티브 ANC 무선 이어폰 프로",
            thumb: THUMBS.earbuds,
            mallStar: "★4.8",
            realStar: "★4.7",
            price: 69000,
            otherMallPrice: 79000,
            unitCost: 69000,
            unitPriceText: "배터리 10시간(케이스 40h)",
            specText: "적응형 노캔 · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "사운드코어 노이즈캔슬링 무선 이어폰",
            trustScore: 91,
            scores: { balance: 92, price: 84, quality: 91 },
            breakdown: { ad: 7, ai: 4, spam: 5, pos: 73, neg: 6, neu: 5 },
            topKeywords: [
              { label: "지하철 소음차단", count: 56, tone: "pos" },
              { label: "전용앱 EQ조절", count: 34, tone: "pos" },
              { label: "케이스 유광기스", count: 7, tone: "neu" }
            ],
            posSummary: "6만 원대에 지하철 주행 소음을 80% 이상 잡아주고 전용 앱 EQ 완성도가 높음",
            negSummary: "충전 케이스 표면에 잔기스가 쉽게 생겨 실리콘 케이스 착용 권장",
            repurchaseSummary: "분실 후에도 같은 모델로 재구매했다는 후기 18% · 한 달 사용 연결 안정적",
            quotes: [
              { kwIdx: 0, highlight: "지하철 소음차단", tag: "실구매 · 출퇴근 두 달", text: "출퇴근길 지하철 소음차단 성능이 가격대 이상이라 메인으로 씁니다." },
              { kwIdx: 1, highlight: "전용앱 EQ조절", tag: "실구매 · 한 달 사용", text: "전용앱 EQ조절 프리셋이 다양해서 음색 맞추기 정말 편해요." },
              { kwIdx: 2, highlight: "케이스 유광기스", tag: "실구매 · 3주 사용", text: "케이스 유광기스가 잘 나는 편이라 파우치에 넣어 다닙니다." }
            ]
          },
          {
            id: "ear-budget",
            name: "클린버즈 라이트 ANC 블루투스 이어폰",
            thumb: THUMBS.earbuds,
            mallStar: "★4.6",
            realStar: "★4.4",
            price: 34900,
            otherMallPrice: 41900,
            unitCost: 34900,
            unitPriceText: "배터리 7시간(케이스 28h)",
            specText: "생활방수 IPX5 · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "가성비 노이즈캔슬링 무선 이어폰",
            trustScore: 81,
            scores: { balance: 79, price: 95, quality: 78 },
            breakdown: { ad: 10, ai: 4, spam: 6, pos: 63, neg: 10, neu: 7 },
            topKeywords: [
              { label: "3만원대 가성비", count: 47, tone: "pos" },
              { label: "가벼운 착용감", count: 29, tone: "pos" },
              { label: "야외 통화풍절음", count: 11, tone: "neg" }
            ],
            posSummary: "3만 원대 가격에 카페·도서관 백색소음을 충분히 걸러주는 입문용 최고 가성비",
            negSummary: "바람 부는 야외에서 통화할 때 상대방에게 주변 소리가 같이 들어감",
            repurchaseSummary: "운동·독서실 막 굴리는 전투용으로 한 달 이상 만족도 80% 유지",
            quotes: [
              { kwIdx: 0, highlight: "3만원대 가성비", tag: "실구매 · 헬스장 한 달", text: "헬스장 음악 소리 깔끔하게 막아주는 3만원대 가성비 최고 모델입니다." },
              { kwIdx: 1, highlight: "가벼운 착용감", tag: "실구매 · 독서실용", text: "유닛이 작아 3시간 내내 꽂아도 귀 안 아픈 가벼운 착용감이에요." },
              { kwIdx: 2, highlight: "야외 통화풍절음", tag: "실구매 · 2주 사용", text: "실내 통화는 괜찮은데 바람 불 땐 야외 통화풍절음이 좀 들어갑니다." }
            ]
          }
        ]
      },

      vacuum: {
        keywordLabel: "무선 미니청소기",
        refineChips: ["#원룸 머리카락", "#차량 겸용", "#BLDC 모터"],
        avgUnitCost: 34000,
        products: [
          {
            id: "vac-bldc",
            name: "에어슬림 BLDC 항공모터 무선 미니청소기",
            thumb: THUMBS.miniVacuum,
            mallStar: "★4.8",
            realStar: "★4.7",
            price: 42900,
            otherMallPrice: 49900,
            unitCost: 42900,
            unitPriceText: "중량 520g · BLDC 모터",
            specText: "C타입 고속충전 · 무료배송",
            deliveryType: "rocket",
            coupangQuery: "BLDC 무선 핸디 미니청소기",
            trustScore: 89,
            scores: { balance: 92, price: 80, quality: 94 },
            breakdown: { ad: 8, ai: 4, spam: 5, pos: 72, neg: 6, neu: 5 },
            topKeywords: [
              { label: "차량 매트 모래흡입", count: 49, tone: "pos" },
              { label: "스텐필터 물세척", count: 35, tone: "pos" },
              { label: "2단 모드 소음", count: 7, tone: "neu" }
            ],
            posSummary: "BLDC 모터라 차량 발판 모래알과 원룸 머리카락까지 시원하게 빨아들임",
            negSummary: "터보 2단 모드 작동 시 드라이기 수준의 고음 소음이 있음",
            repurchaseSummary: "차량용 구매 후 집 책상용 추가 구매 언급 17% · 두 달 후 흡입력 유지",
            quotes: [
              { kwIdx: 0, highlight: "차량 매트 모래흡입", tag: "실구매 · 두 달 실사용", text: "BLDC 모터라 차량 매트 모래흡입이 시원시원해서 세차장 갈 일 줄었어요." },
              { kwIdx: 1, highlight: "스텐필터 물세척", tag: "실구매 · 원룸 자취", text: "스텐필터 물세척만 해주면 흡입력이 처음 그대로 유지됩니다." },
              { kwIdx: 2, highlight: "2단 모드 소음", tag: "실구매 · 한 달 사용", text: "흡입력이 센 만큼 2단 모드 소음은 드라이기 정도로 납니다." }
            ]
          },
          {
            id: "vac-trap",
            name: "초강력 태풍흡입 무선 핸디 미니청소기",
            thumb: THUMBS.miniVacuum,
            mallStar: "★4.8",
            realStar: "★2.7",
            price: 19900,
            otherMallPrice: 24900,
            unitCost: 19900,
            unitPriceText: "중량 380g · 일반모터",
            specText: "USB 충전식 · 일반택배",
            deliveryType: "standard",
            coupangQuery: "무선 핸디 미니청소기",
            trustScore: 41,
            scores: { balance: 62, price: 89, quality: 48 },
            breakdown: { ad: 40, ai: 15, spam: 9, pos: 18, neg: 14, neu: 4 },
            topKeywords: [
              { label: "가벼운 무게", count: 17, tone: "pos" },
              { label: "흡입력 급감", count: 14, tone: "neg" },
              { label: "배터리 10분방전", count: 11, tone: "neg" }
            ],
            posSummary: "생수병보다 가벼워 책상 위 지우개 가루 정도는 간편하게 치울 수 있음",
            negSummary: "포토리뷰 이벤트를 빼면 머리카락·모래는 못 빨아들이고 2주 뒤 배터리가 급격히 줄어듦",
            repurchaseSummary: "수령 당일 사은품 필터 이벤트 후기 64% · 한 달 후 실사용 불만 집중",
            quotes: [
              { kwIdx: 1, highlight: "흡입력 급감", tag: "실구매 · 3주 사용", text: "조금만 먼지 차도 흡입력 급감이 심해서 머리카락도 못 빨아들여요." },
              { kwIdx: 2, highlight: "배터리 10분방전", tag: "실구매 · 한 달 사용", text: "2주 지나니 완충해도 배터리 10분방전이라 차 한 대 다 못 치웁니다." },
              { kwIdx: 0, highlight: "가벼운 무게", tag: "실구매 · 책상용", text: "지우개 가루 치우기엔 손목 무리 없는 가벼운 무게예요." }
            ]
          }
        ]
      }
    };

    const state = {
      page: 1,
      historyStack: [],
      category: "probiotics",
      analyzedId: "prob-trap",
      checkoutId: "prob-core",
      searchKeywordTitle: "",
      unlistedFallbackMsg: "",
      sortTab: "balance",
      quotesOpen: true,
      selectedKeywordIdx: 1,
      includeShipping: true,
      verifiedIds: new Set(["prot-gold", "prot-power", "prob-core", "prob-family"]),
      timers: []
    };

    function formatKRW(n) {
      return Number(n).toLocaleString("ko-KR") + "원";
    }

    function formatKRWStyled(n, unitSizeCls) {
      const uCls = unitSizeCls || "text-[0.82em] font-semibold ml-[0.5px]";
      return '<span class="tnum">' + Number(n).toLocaleString("ko-KR") + '</span><span class="' + uCls + '">원</span>';
    }

    function escapeHtml(s) {
      return String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function highlightPhraseHtml(text, phrase, tone) {
      const safeText = escapeHtml(text);
      if (!phrase) return safeText;
      const safePhrase = escapeHtml(phrase);
      if (!safeText.includes(safePhrase)) return safeText;
      const cls = tone === "pos"
        ? "font-bold text-[#047857]"
        : (tone === "neg"
          ? "font-bold text-[#E11D48]"
          : "font-bold text-[#191F28]");
      return safeText.split(safePhrase).join('<span class="' + cls + '">' + safePhrase + '</span>');
    }

    function getProduct(catKey, prodId) {
      const cat = CATALOG[catKey] || CATALOG.protein;
      return cat.products.find(function (p) { return p.id === prodId; }) || cat.products[0];
    }

    function isUrlLike(str) {
      const v = (str || "").trim().toLowerCase();
      return (
        v.startsWith("http://") ||
        v.startsWith("https://") ||
        v.includes("coupang.com") ||
        v.includes("smartstore") ||
        v.includes("naver.com") ||
        v.includes("11st.co.kr") ||
        v.includes("gmarket") ||
        v.includes("/vp/products/")
      );
    }

    function resolveCategoryInfo(raw) {
      const q = (raw || "").trim().toLowerCase();
      if (q.includes("프로틴") || q.includes("단백질") || q.includes("웨이") || q.includes("wpi") || q.includes("보충제") || q.includes("신타") || q.includes("prot")) {
        return { cat: "protein", exact: true };
      }
      if (q.includes("가습기") || q.includes("통세척") || q.includes("스텐") || q.includes("hum")) {
        return { cat: "humidifier", exact: true };
      }
      if (q.includes("세럼") || q.includes("앰플") || q.includes("수분") || q.includes("시카") || q.includes("화장품") || q.includes("serum")) {
        return { cat: "serum", exact: true };
      }
      if (q.includes("이어폰") || q.includes("노캔") || q.includes("블루투스") || q.includes("헤드폰") || q.includes("ear")) {
        return { cat: "earbuds", exact: true };
      }
      if (q.includes("청소기") || q.includes("흡입") || q.includes("bldc") || q.includes("vac")) {
        return { cat: "vacuum", exact: true };
      }
      if (q.includes("유산균") || q.includes("락토") || q.includes("프로바이오") || q.includes("prob")) {
        return { cat: "probiotics", exact: true };
      }
      if (q.includes("비타민") || q.includes("오메가") || q.includes("루테인") || q.includes("영양제") || q.includes("홍삼") || q.includes("콜라겐")) {
        return { cat: "probiotics", exact: false };
      }
      return { cat: "protein", exact: false };
    }

    function matchCategoryFromText(raw) {
      return resolveCategoryInfo(raw).cat;
    }

    function matchProductFromUrlOrText(raw) {
      const q = (raw || "").trim().toLowerCase();
      const catKey = matchCategoryFromText(q);
      const list = CATALOG[catKey].products;

      for (let i = 0; i < list.length; i++) {
        if (q.includes(list[i].id)) return { cat: catKey, id: list[i].id };
      }
      if (q.includes("60포") || q.includes("코어")) return { cat: "probiotics", id: "prob-core" };
      if (q.includes("100억") || q.includes("냉장")) return { cat: "probiotics", id: "prob-lacto" };
      if (q.includes("50포") || q.includes("패밀리")) return { cat: "probiotics", id: "prob-family" };
      if (q.includes("골드") && catKey === "protein") return { cat: "protein", id: "prot-gold" };
      if (q.includes("임팩트")) return { cat: "protein", id: "prot-impact" };
      return { cat: catKey, id: list[0].id };
    }

    function defaultKeywordIndexForProduct(p) {
      if (p.trustScore < 60) {
        const negIdx = p.topKeywords.findIndex(function (k) { return k.tone === "neg"; });
        return negIdx >= 0 ? negIdx : 0;
      }
      return 0;
    }

    function clearTimers() {
      while (state.timers.length > 0) {
        clearTimeout(state.timers.pop());
      }
      document.getElementById("crawlOverlay").classList.add("hidden");
      document.getElementById("p1RadarSweep").classList.remove("fast");
    }

    function navigateTo(targetPage, pushHistory) {
      clearTimers();
      if (pushHistory !== false && state.page !== targetPage) {
        state.historyStack.push(state.page);
      }
      state.page = targetPage;

      const innerBar = document.getElementById("innerTopBar");
      const shareBtn = document.getElementById("p2ShareBtn");
      if (targetPage === 1) {
        innerBar.classList.add("hidden");
        shareBtn.classList.add("hidden");
      } else {
        innerBar.classList.remove("hidden");
        shareBtn.classList.toggle("hidden", targetPage !== 2);
        if (targetPage === 2) {
          document.getElementById("innerHeaderTitle").textContent = "리뷰 분석 리포트";
        } else if (targetPage === 3) {
          document.getElementById("innerHeaderTitle").textContent = state.searchKeywordTitle
            ? ("‘" + state.searchKeywordTitle + "’ 상품 비교")
            : "유사 상품 비교";
        } else if (targetPage === 4) {
          document.getElementById("innerHeaderTitle").textContent = "최저가 판매처";
        }
      }

      [1, 2, 3, 4].forEach(function (n) {
        const sec = document.getElementById("page" + n);
        if (n === targetPage) sec.classList.remove("hidden");
        else sec.classList.add("hidden");
      });

      if (targetPage === 1) syncSmartInputUI();
      if (targetPage === 2) renderPage2();
      if (targetPage === 3) renderPage3();
      if (targetPage === 4) renderPage4();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function triggerReviewCrawlAndGoPage2(catKey, prodId) {
      clearTimers();
      state.category = catKey;
      state.analyzedId = prodId;
      state.checkoutId = prodId;
      const p = getProduct(catKey, prodId);
      state.selectedKeywordIdx = defaultKeywordIndexForProduct(p);
      state.quotesOpen = true;
      if (!state.verifiedIds.has(prodId)) {
        const ex = p.breakdown.ad + p.breakdown.ai + p.breakdown.spam;
        bumpBriefingFilteredCount(ex);
      }
      state.verifiedIds.add(prodId);

      document.getElementById("p1RadarSweep").classList.add("fast");
      document.getElementById("crawlOverlayTitle").textContent = "“" + p.name + "” 분석 중...";
      document.getElementById("crawlOverlay").classList.remove("hidden");

      state.timers.push(setTimeout(function () {
        document.getElementById("crawlOverlay").classList.add("hidden");
        document.getElementById("p1RadarSweep").classList.remove("fast");
        navigateTo(2, true);
      }, 360));
    }

    function triggerKeywordSearchToPage3(rawKeyword) {
      const cleaned = (rawKeyword || "").trim() || "프로틴";
      const resolved = resolveCategoryInfo(cleaned);
      state.category = resolved.cat;
      const displayKw = cleaned.length > 12 ? CATALOG[resolved.cat].keywordLabel : cleaned;
      state.searchKeywordTitle = displayKw;
      state.unlistedFallbackMsg = resolved.exact
        ? ""
        : ("‘" + displayKw + "’ 실시간 쇼핑 API 연동 전 데모 화면입니다. 가장 유사한 ‘" + CATALOG[resolved.cat].keywordLabel + "’ 비교 예시를 표시해요.");
      document.getElementById("p3SearchInput").value = displayKw;
      navigateTo(3, true);
    }

    /* =====================================================================
       Page 1 Smart Input Real-Time Detection UI (Monochrome Linear SVGs)
       ===================================================================== */
    const p1Input = document.getElementById("p1SmartInput");
    const p1DetectBadge = document.getElementById("p1DetectBadge");
    const p1PasteOrClear = document.getElementById("p1PasteOrClearBtn");
    const p1RefineRow = document.getElementById("p1RefineTagsRow");
    const p1SubmitLabel = document.getElementById("p1SubmitLabel");
    const p1InputIcon = document.getElementById("p1InputIcon");

    function syncSmartInputUI() {
      const val = p1Input.value.trim();
      if (!val) {
        p1InputIcon.innerHTML = ICONS.search;
        p1DetectBadge.classList.add("hidden");
        p1PasteOrClear.textContent = "붙여넣기";
        p1PasteOrClear.className = "px-2.5 py-1 rounded-lg bg-[#E5F7EF] hover:bg-[#D1F2E4] text-[#059669] text-[0.68rem] font-bold whitespace-nowrap flex-none transition";
        p1RefineRow.classList.add("hidden");
        p1SubmitLabel.textContent = "상품 검색 · 링크 분석하기";
        return;
      }

      p1PasteOrClear.innerHTML = ICONS.clearX;
      p1PasteOrClear.className = "w-6 h-6 rounded-full text-[#8B95A1] hover:text-[#333D4B] hover:bg-[#E5E8EB]/60 flex items-center justify-center flex-none transition";

      if (isUrlLike(val)) {
        p1InputIcon.innerHTML = ICONS.link;
        p1DetectBadge.textContent = "링크 분석";
        p1DetectBadge.className = "px-2 py-0.5 rounded-md bg-[#E5F7EF] text-[#059669] text-[0.64rem] font-bold whitespace-nowrap flex-none";
        p1RefineRow.classList.add("hidden");
        p1SubmitLabel.textContent = "이 상품 리뷰 분석하기";
      } else {
        p1InputIcon.innerHTML = ICONS.search;
        p1DetectBadge.textContent = "키워드 검색";
        p1DetectBadge.className = "px-2 py-0.5 rounded-md bg-[#F2F4F6] text-[#4E5968] text-[0.64rem] font-bold whitespace-nowrap flex-none";

        const matchedCat = matchCategoryFromText(val);
        const chips = CATALOG[matchedCat].refineChips || [];
        p1RefineRow.innerHTML = chips.map(function (c) {
          return '<button type="button" data-refine-tag="' + escapeHtml(c) + '" class="refine-chip px-2.5 py-1 rounded-lg bg-[#F2F4F6] hover:bg-[#E5E8EB] text-[0.67rem] font-semibold text-[#4E5968] transition">' + escapeHtml(c) + '</button>';
        }).join("");
        p1RefineRow.classList.remove("hidden");

        p1RefineRow.querySelectorAll(".refine-chip").forEach(function (chipBtn) {
          chipBtn.addEventListener("click", function () {
            const tagWord = chipBtn.getAttribute("data-refine-tag").replace("#", "");
            const baseKw = CATALOG[matchedCat].keywordLabel;
            p1Input.value = baseKw + " " + tagWord;
            syncSmartInputUI();
          });
        });

        const shortKw = val.length > 10 ? (val.slice(0, 10) + "…") : val;
        p1SubmitLabel.textContent = "‘" + shortKw + "’ 추천 상품 비교하기";
      }
    }

    /* =====================================================================
       Criteria Info Bottom Sheet ('ⓘ' Buttons on Page 2)
       ===================================================================== */
    function openCriteriaSheet(mode) {
      const modal = document.getElementById("infoSheetModal");
      const titleEl = document.getElementById("infoSheetTitle");
      const bodyEl = document.getElementById("infoSheetBody");

      if (mode === "trust") {
        titleEl.textContent = "리뷰 신뢰지수 산출 기준";
        bodyEl.innerHTML =
          '<p class="font-medium text-[#4E5968]">협찬·체험단·AI 반복 문구를 걷어낸 뒤, 실제 내돈내산 후기의 밀도와 작성일 분산도로 진위를 평가합니다.</p>' +
          '<div class="rounded-2xl bg-[#F8FAFC] p-3.5 space-y-1.5 text-[0.72rem] tnum">' +
            '<div><strong class="text-[#059669]">80~100점 (강력 검증):</strong> 실사용 장기 후기 비중이 높고 광고 거품이 적음</div>' +
            '<div><strong class="text-[#0D9488]">60~79점 (검증 통과):</strong> 홍보글을 제외해도 실구매 만족도가 무난함</div>' +
            '<div><strong class="text-[#E11D48]">40~59점 (광고후기 주의):</strong> 체험단·이벤트 비중이 높아 대안 비교 권장</div>' +
            '<div><strong class="text-[#BE123C]">0~39점 (허수 심각):</strong> 단기 복붙·협찬 편중으로 구매 비추천</div>' +
            '<div><strong class="text-[#6B7684]">30건 미만 (판정 보류):</strong> 신규 브랜드 억울한 오판 방지를 위해 점수 보류</div>' +
          '</div>';
      } else if (mode === "pick") {
        titleEl.textContent = "상품 추천지수 및 컬러 등급 기준";
        bodyEl.innerHTML =
          '<p class="font-medium text-[#4E5968]">리뷰 거품과 무관하게 <strong>단위당 가격(45%) + 핵심 용량·스펙(35%) + 최저가·배송 조건(20%)</strong>만으로 산출합니다.</p>' +
          '<div class="rounded-2xl bg-[#F8FAFC] p-3.5 space-y-1.5 text-[0.72rem] tnum">' +
            '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full bg-[#EEF5FF] text-[#2563EB] font-bold">85~100점</span><span>동급 최상위 가성비·스펙 (로열 블루)</span></div>' +
            '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full bg-[#E8F6FE] text-[#0284C7] font-bold">70~84점</span><span>가격·스펙 균형 양호 (틸 스카이)</span></div>' +
            '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full bg-[#FEF5DC] text-[#B45309] font-bold">55~69점</span><span>가격·스펙 기준 무난 (앰버 옐로우)</span></div>' +
            '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full bg-[#F2F4F6] text-[#4E5968] font-bold">0~54점</span><span>동급 대비 단가 비쌈 (슬레이트 그레이)</span></div>' +
          '</div>';
      } else {
        titleEl.textContent = "전체 후기 100건 2그룹 분류 기준";
        bodyEl.innerHTML =
          '<p class="font-medium text-[#4E5968]">최근 후기 100건을 무채색 제외 그룹과 시맨틱 실사용 그룹으로 분리해 체감 별점을 재계산합니다.</p>' +
          '<div class="rounded-2xl bg-[#F8FAFC] p-3.5 space-y-1.5 text-[0.72rem]">' +
            '<div><strong class="text-[#4E5968]">분석 제외(무채색 3종):</strong> 광고·체험단 표기, 문장 유사도 85% 이상 반복·AI 의심, 10자 미만 단순 적립금 후기</div>' +
            '<div><strong class="text-[#059669]">실사용 유효(컬러 3종):</strong> 일정 기간 실사용 근거가 확인된 긍정(초록)·중립(노랑)·부정(코랄) 평가</div>' +
          '</div>';
      }

      modal.classList.remove("hidden");
    }

    /* =====================================================================
       Page 2 Renderer
       ===================================================================== */
    function renderPage2() {
      const p = getProduct(state.category, state.analyzedId);
      const b = p.breakdown;
      const excludedPct = b.ad + b.ai + b.spam;
      const validPct = b.pos + b.neg + b.neu;

      const trustTier = evaluateTrustTier(p.trustScore, validPct);
      const pickScore = p.scores[state.sortTab] || p.scores.balance;
      const pickTier = evaluatePickTier(pickScore);

      document.getElementById("p2ShareToast").classList.add("hidden");
      document.getElementById("p2Thumb").src = p.thumb;
      document.getElementById("p2Thumb").alt = p.name;
      document.getElementById("p2Title").textContent = p.name;
      document.getElementById("p2RequestLink").href = "/requests/new?product=" + encodeURIComponent(p.name);
      document.getElementById("p2SpecSub").textContent = p.specText;
      document.getElementById("p2MallStar").textContent = "쇼핑몰 " + p.mallStar;

      const realStarEl = document.getElementById("p2RealStar");
      realStarEl.textContent = "실제 체감 " + p.realStar;
      realStarEl.className = p.trustScore >= 60 ? "font-bold text-[#059669]" : "font-bold text-[#E11D48]";
      document.getElementById("p2VerdictOneLine").textContent = trustTier.oneLine;

      // Left Trust Score Card (Borderless Tone-on-Tone Pastel Surface)
      document.getElementById("p2TrustCard").className = "rounded-[1.375rem] p-4 shadow-[0_3px_12px_rgba(15,23,42,0.025)] " + trustTier.cardBg;
      document.getElementById("p2TrustInfoBtn").className = "w-5 h-5 rounded-full flex items-center justify-center transition " + trustTier.infoBtnCls;
      document.getElementById("p2TrustDenom").className = "text-[0.78rem] font-semibold " + trustTier.denomCls;

      const tScoreEl = document.getElementById("p2TrustScore");
      if (trustTier.code === "HOLD") {
        tScoreEl.textContent = "보류";
      } else {
        tScoreEl.innerHTML = '<span class="tnum">' + p.trustScore + '</span><span class="text-[0.7em] font-bold ml-[1px]">점</span>';
      }
      tScoreEl.className = "text-[1.55rem] font-bold leading-none " + trustTier.textCls;

      const tTierEl = document.getElementById("p2TrustTierLabel");
      tTierEl.innerHTML = (trustTier.isWarn ? ICONS.warnFill : ICONS.checkSmall) + '<span>' + escapeHtml(trustTier.badgeText) + '</span>';
      tTierEl.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[0.67rem] font-bold mt-2.5 " + trustTier.pillCls;

      // Right Pick Score Card (Borderless 4-Tier Tone-on-Tone Pastel Surface)
      document.getElementById("p2PickCard").className = "rounded-[1.375rem] p-4 shadow-[0_3px_12px_rgba(15,23,42,0.025)] " + pickTier.cardBg;
      document.getElementById("p2PickInfoBtn").className = "w-5 h-5 rounded-full flex items-center justify-center transition " + pickTier.infoBtnCls;
      document.getElementById("p2PickDenom").className = "text-[0.78rem] font-semibold " + pickTier.denomCls;

      const pScoreEl = document.getElementById("p2PickScore");
      pScoreEl.innerHTML = '<span class="tnum">' + pickScore + '</span><span class="text-[0.7em] font-bold ml-[1px]">점</span>';
      pScoreEl.className = "text-[1.55rem] font-bold leading-none " + pickTier.scoreCls;

      const pTierEl = document.getElementById("p2PickTierLabel");
      pTierEl.innerHTML = ICONS.checkSmall + '<span>' + escapeHtml(pickTier.label) + '</span>';
      pTierEl.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[0.67rem] font-bold mt-2.5 " + pickTier.cardPillCls;

      // Text-Free 6-Segment Stacked Bar (Strictly 3 Cool Grays + White Divider + Semantic 3-Colors)
      document.getElementById("p2CompositionBar").innerHTML =
        '<div style="width:' + b.ad + '%" class="h-full bg-[#64748B]" title="광고·체험단 ' + b.ad + '%"></div>' +
        '<div style="width:' + b.ai + '%" class="h-full bg-[#94A3B8] border-l border-white/50" title="반복·AI ' + b.ai + '%"></div>' +
        '<div style="width:' + b.spam + '%" class="h-full bg-[#CBD5E1] border-l border-white/50" title="단순 ' + b.spam + '%"></div>' +
        '<div class="w-[3px] h-full bg-white flex-none"></div>' +
        '<div style="width:' + b.pos + '%" class="h-full bg-[#10B981]" title="긍정 ' + b.pos + '%"></div>' +
        '<div style="width:' + b.neu + '%" class="h-full bg-[#F59E0B] border-l border-white/50" title="중립 ' + b.neu + '%"></div>' +
        '<div style="width:' + b.neg + '%" class="h-full bg-[#F43F5E] border-l border-white/50" title="부정 ' + b.neg + '%"></div>';

      document.getElementById("p2ExcludedGroupTitle").textContent = "분석 제외 후기 " + excludedPct + "%";
      document.getElementById("p2ExAd").textContent = b.ad + "%";
      document.getElementById("p2ExAi").textContent = b.ai + "%";
      document.getElementById("p2ExSpam").textContent = b.spam + "%";

      document.getElementById("p2ValidGroupTitle").textContent = "실사용 유효 후기 " + validPct + "%";
      document.getElementById("p2ValPos").textContent = b.pos + "%";
      document.getElementById("p2ValNeu").textContent = b.neu + "%";
      document.getElementById("p2ValNeg").textContent = b.neg + "%";

      // Clickable Keyword Filter Pills
      const activeIdx = state.selectedKeywordIdx;
      const kwRow = document.getElementById("p2TopKeywordsRow");
      kwRow.innerHTML = p.topKeywords.map(function (kw, idx) {
        const isSelected = state.quotesOpen && activeIdx === idx;
        let btnCls = "bg-[#F8FAFC] ring-1 ring-inset ring-[#E5E8EB] text-[#333D4B] hover:bg-[#F2F4F6]";
        if (isSelected) {
          if (kw.tone === "neg") {
            btnCls = "bg-[#FFF1F3] ring-[1.5px] ring-inset ring-[#F43F5E] text-[#E11D48]";
          } else if (kw.tone === "pos") {
            btnCls = "bg-[#EAF9F2] ring-[1.5px] ring-inset ring-[#10B981] text-[#047857]";
          } else {
            btnCls = "bg-[#F2F4F6] ring-[1.5px] ring-inset ring-[#64748B] text-[#191F28]";
          }
        }
        return (
          '<button type="button" data-kw-idx="' + idx + '" class="p2-kw-chip px-3 py-1 rounded-full text-[0.71rem] font-semibold inline-flex items-center gap-1 tnum transition ' + btnCls + '">' +
            (isSelected ? ICONS.checkSmall : '') +
            '<span>' + escapeHtml(kw.label) + ' ' + kw.count + '건</span>' +
          '</button>'
        );
      }).join("");

      kwRow.querySelectorAll(".p2-kw-chip").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const clickedIdx = Number(btn.getAttribute("data-kw-idx"));
          if (state.quotesOpen && state.selectedKeywordIdx === clickedIdx) {
            state.selectedKeywordIdx = -1;
          } else {
            state.selectedKeywordIdx = clickedIdx;
            state.quotesOpen = true;
          }
          renderPage2();
        });
      });

      document.getElementById("p2PosSummary").textContent = p.posSummary;
      document.getElementById("p2NegSummary").textContent = p.negSummary;
      document.getElementById("p2RepurchaseSummary").textContent = p.repurchaseSummary;

      // Seamless Borderless Concentric Inset Quote Drawer
      const drawerShell = document.getElementById("p2QuoteDrawerShell");
      const rawBox = document.getElementById("p2RawQuotesBox");
      const activeKw = activeIdx >= 0 ? p.topKeywords[activeIdx] : null;
      const filteredQuotes = activeKw
        ? p.quotes.filter(function (q) { return q.kwIdx === activeIdx; })
        : p.quotes;
      const quotesToRender = filteredQuotes.length > 0 ? filteredQuotes : p.quotes;

      if (!state.quotesOpen) {
        drawerShell.className = "mt-3.5 rounded-[0.875rem] bg-[#F8FAFC] overflow-hidden transition";
      } else if (activeKw && activeKw.tone === "pos") {
        drawerShell.className = "mt-3.5 rounded-[0.875rem] bg-[#EFFAF5] overflow-hidden transition";
      } else if (activeKw && activeKw.tone === "neg") {
        drawerShell.className = "mt-3.5 rounded-[0.875rem] bg-[#FFF5F6] overflow-hidden transition";
      } else {
        drawerShell.className = "mt-3.5 rounded-[0.875rem] bg-[#F6F8FA] overflow-hidden transition";
      }

      rawBox.innerHTML = quotesToRender.map(function (q) {
        const kwObj = p.topKeywords[q.kwIdx] || { tone: "neu" };
        return (
          '<p class="text-[0.74rem] text-[#191F28] font-medium leading-relaxed">' +
            '“' + highlightPhraseHtml(q.text, q.highlight, kwObj.tone) + '”' +
          '</p>'
        );
      }).join("");

      rawBox.classList.toggle("hidden", !state.quotesOpen);
      document.getElementById("p2ToggleQuotesBtn").innerHTML = state.quotesOpen
        ? ('<span>원문 접기</span>' + ICONS.chevronUp)
        : ('<span>원문 보기</span>' + ICONS.chevronDown);
    }

    /* =====================================================================
       Page 3 Renderer (Borderless Cards + Cross-Lines Removed -> Symmetrical Soft Score Blocks)
       ===================================================================== */
    function renderPage3() {
      const cat = CATALOG[state.category];
      document.getElementById("innerHeaderTitle").textContent = state.searchKeywordTitle
        ? ("‘" + state.searchKeywordTitle + "’ 상품 비교")
        : "유사 상품 비교";

      const fallbackEl = document.getElementById("p3FallbackNotice");
      if (state.unlistedFallbackMsg) {
        fallbackEl.textContent = state.unlistedFallbackMsg;
        fallbackEl.classList.remove("hidden");
      } else {
        fallbackEl.classList.add("hidden");
      }

      if (!document.getElementById("p3SearchInput").value.trim()) {
        document.getElementById("p3SearchInput").value = state.searchKeywordTitle || cat.keywordLabel;
      }

      document.querySelectorAll(".p3-sort-tab").forEach(function (btn) {
        const k = btn.getAttribute("data-p3-sort");
        if (k === state.sortTab) {
          btn.className = "p3-sort-tab pb-2 -mb-[1px] border-b-2 border-[#191F28] text-[0.8rem] font-bold text-[#191F28] transition";
        } else {
          btn.className = "p3-sort-tab pb-2 text-[0.8rem] font-semibold text-[#8B95A1] hover:text-[#4E5968] transition";
        }
      });

      const avgUnit = cat.avgUnitCost || (
        cat.products.reduce(function (acc, item) { return acc + (item.unitCost || item.price); }, 0) / cat.products.length
      );

      const items = cat.products.map(function (p) {
        return Object.assign({}, p, { currentPickScore: p.scores[state.sortTab] || p.scores.balance });
      });

      if (state.sortTab === "price") {
        items.sort(function (a, b) { return (a.unitCost || a.price) - (b.unitCost || b.price); });
      } else {
        items.sort(function (a, b) { return b.currentPickScore - a.currentPickScore; });
      }

      const stack = document.getElementById("p3CardsStack");
      stack.innerHTML = items.map(function (p, idx) {
        const rank = idx + 1;
        const isFirst = rank === 1;
        const isVerified = state.verifiedIds.has(p.id);
        const shipLabel = p.deliveryType === "standard" ? "일반배송" : "무료배송";
        const pickTier = evaluatePickTier(p.currentPickScore);

        const basisCost = p.unitCost || p.price;
        const savePct = avgUnit > 0 ? Math.round(((avgUnit - basisCost) / avgUnit) * 100) : 0;
        const savingsBadgeHtml = savePct >= 5
          ? '<span class="px-1.5 py-0.5 rounded-md bg-[#E5F7EF] text-[#059669] text-[0.63rem] font-bold whitespace-nowrap flex-none tnum">평균 대비 -' + savePct + '%</span>'
          : '';

        // Left Soft-Tinted Score Block (Zero Cross-Lines, Crisp Linear SVGs)
        let leftTrustBlockHtml = "";
        if (!isVerified) {
          leftTrustBlockHtml =
            '<div class="rounded-[0.875rem] bg-[#F3F5F8] group-hover:bg-[#EAEFF5] px-3 py-2 flex items-center justify-between gap-2 transition">' +
              '<div class="flex items-center gap-2 min-w-0">' +
                '<span class="text-[#4E5968]">' + ICONS.search + '</span>' +
                '<div class="leading-tight min-w-0">' +
                  '<span class="block text-[0.64rem] font-medium text-[#6B7684] truncate">리뷰 신뢰지수</span>' +
                  '<strong class="block text-[0.82rem] font-bold text-[#191F28] mt-0.5">분석</strong>' +
                '</div>' +
              '</div>' +
              '<span class="text-[#8B95A1]">' + ICONS.chevronRight + '</span>' +
            '</div>';
        } else if (p.trustScore >= 60) {
          leftTrustBlockHtml =
            '<div class="rounded-[0.875rem] bg-[#EAF9F2] px-3 py-2 flex items-center gap-2">' +
              '<span class="text-[#059669]">' + ICONS.checkCircle + '</span>' +
              '<div class="leading-tight min-w-0">' +
                '<span class="block text-[0.64rem] font-medium text-[#059669]/80 truncate">리뷰 신뢰지수</span>' +
                '<strong class="block text-[0.84rem] font-bold text-[#047857] tnum mt-0.5">' + p.trustScore + '<span class="text-[0.78em] font-semibold ml-[0.5px]">점</span></strong>' +
              '</div>' +
            '</div>';
        } else {
          leftTrustBlockHtml =
            '<div class="rounded-[0.875rem] bg-[#FFF1F3] px-3 py-2 flex items-center gap-2">' +
              '<span class="text-[#E11D48]">' + ICONS.alertTriangle + '</span>' +
              '<div class="leading-tight min-w-0">' +
                '<span class="block text-[0.64rem] font-medium text-[#E11D48]/80 truncate">리뷰 신뢰지수</span>' +
                '<strong class="block text-[0.84rem] font-bold text-[#E11D48] tnum mt-0.5">' + p.trustScore + '<span class="text-[0.78em] font-semibold ml-[0.5px]">점</span></strong>' +
              '</div>' +
            '</div>';
        }

        // Right 4-Tier Color-Coded Pick Score Block
        const rightPickBlockHtml =
          '<div class="rounded-[0.875rem] ' + pickTier.p3BlockBg + ' px-3 py-2 flex items-center gap-2">' +
            '<span class="' + pickTier.p3IconCls + '">' + ICONS.awardMedal + '</span>' +
            '<div class="leading-tight min-w-0">' +
              '<span class="block text-[0.64rem] font-medium ' + pickTier.p3SubCls + ' truncate">상품 추천지수</span>' +
              '<strong class="block text-[0.84rem] font-bold ' + pickTier.p3NumCls + ' tnum mt-0.5">' + p.currentPickScore + '<span class="text-[0.78em] font-semibold ml-[0.5px]">점</span></strong>' +
            '</div>' +
          '</div>';

        const thumbBadgeHtml = isFirst
          ? '<span class="absolute top-0 left-0 px-1.5 h-5 rounded-br-[0.7rem] bg-[#10B981] text-white text-[0.6rem] font-extrabold tracking-tight flex items-center gap-1 shadow-sm tnum">' +
              '<span>1</span><span>BEST</span>' +
            '</span>'
          : '<span class="absolute top-0 left-0 w-5 h-5 rounded-br-[0.7rem] bg-[#10B981] text-white text-[0.65rem] font-extrabold flex items-center justify-center shadow-sm tnum">' +
              rank +
            '</span>';

        return (
          '<button type="button" data-p3-item="' + p.id + '" class="p3-item-card surface-card w-full text-left block group hover:shadow-[0_6px_20px_rgba(15,23,42,0.065)] transition">' +
            '<!-- Upper Info Row (Uniform Fixed 3-Line Height) -->' +
            '<div class="px-3.5 pt-3.5 pb-2.5 flex items-center gap-3.5">' +
              '<div class="studio-thumb relative w-16 h-16 p-1 overflow-hidden flex-none">' +
                '<img src="' + p.thumb + '" alt="' + escapeHtml(p.name) + '" class="w-full h-full object-cover rounded-[0.65rem]" />' +
                thumbBadgeHtml +
              '</div>' +

              '<div class="min-w-0 flex-1">' +
                '<h3 class="text-[0.89rem] font-bold track-title text-[#191F28] truncate group-hover:text-[#059669] transition">' +
                  escapeHtml(p.name) +
                '</h3>' +
                '<div class="flex items-center gap-1.5 mt-1 min-w-0 tnum">' +
                  '<span class="text-[0.73rem] font-medium text-[#4E5968] truncate">' + escapeHtml(p.unitPriceText) + '</span>' +
                  savingsBadgeHtml +
                '</div>' +
                '<p class="text-[0.75rem] font-medium text-[#8B95A1] truncate mt-0.5 tnum">' +
                  '<strong class="font-bold text-[#191F28]">최저 ' + formatKRW(p.price) + '</strong> · ' + shipLabel +
                '</p>' +
              '</div>' +
            '</div>' +

            '<!-- Bottom Symmetrical Soft-Tinted Score Blocks (Cross-Hair Lines Removed!) -->' +
            '<div class="px-3.5 pb-3.5 grid grid-cols-2 gap-2">' +
              leftTrustBlockHtml +
              rightPickBlockHtml +
            '</div>' +
          '</button>'
        );
      }).join("");

      stack.querySelectorAll(".p3-item-card").forEach(function (cardBtn) {
        cardBtn.addEventListener("click", function () {
          const pid = cardBtn.getAttribute("data-p3-item");
          triggerReviewCrawlAndGoPage2(state.category, pid);
        });
      });
    }

    /* =====================================================================
       Page 4 Renderer (Borderless #2~#4 Cards + Exclusive Emerald #1 Card + Tabular Price Column)
       ===================================================================== */
    function buildSkyscannerOffers(p) {
      const cpShip = p.deliveryType === "standard" ? 2500 : 0;
      const cpBenefit = p.deliveryType === "fresh"
        ? "로켓프레시 무료 · 내일 새벽 도착 보장"
        : (p.deliveryType === "rocket" ? "무료배송 · 내일 도착 보장" : "일반택배 · 2일 내 출고");

      const mid11Price = Math.round(((p.price + p.otherMallPrice) / 2) / 100) * 100;
      const naverBase = Math.max(p.price + 600, p.otherMallPrice - 1500);

      const sellers = [
        {
          id: "coupang",
          name: p.deliveryType === "standard" ? "쿠팡" : "쿠팡 로켓배송",
          avatarText: "C",
          avatarBg: "bg-[#E11D48] text-white",
          itemPrice: p.price,
          shipFee: cpShip,
          subDetail: cpShip === 0 ? cpBenefit : ("단품 " + formatKRW(p.price) + " + 배송비 2,500원"),
          isFastestFree: cpShip === 0,
          isCoupang: true,
          url: "https://www.coupang.com/np/search?q=" + encodeURIComponent(p.coupangQuery)
        },
        {
          id: "11st",
          name: "11번가",
          avatarText: "11",
          avatarBg: "bg-[#F43F5E] text-white",
          itemPrice: mid11Price,
          shipFee: 0,
          subDetail: "무료배송 · 모레 도착 예정",
          isFastestFree: false,
          isCoupang: false,
          url: "https://search.11st.co.kr/Search.tmall?kwd=" + encodeURIComponent(p.coupangQuery)
        },
        {
          id: "naver",
          name: "네이버 스마트스토어",
          avatarText: "N",
          avatarBg: "bg-[#10B981] text-white",
          itemPrice: naverBase,
          shipFee: 2500,
          subDetail: "단품 " + formatKRW(naverBase) + " + 배송비 2,500원",
          isFastestFree: false,
          isCoupang: false,
          url: "https://search.shopping.naver.com/search/all?query=" + encodeURIComponent(p.coupangQuery)
        },
        {
          id: "gmarket",
          name: "G마켓",
          avatarText: "G",
          avatarBg: "bg-[#2563EB] text-white",
          itemPrice: p.otherMallPrice,
          shipFee: 2500,
          subDetail: "단품 " + formatKRW(p.otherMallPrice) + " + 배송비 2,500원",
          isFastestFree: false,
          isCoupang: false,
          url: "https://browse.gmarket.co.kr/search?keyword=" + encodeURIComponent(p.coupangQuery)
        }
      ];

      sellers.forEach(function (s) {
        s.comparePrice = state.includeShipping ? (s.itemPrice + s.shipFee) : s.itemPrice;
      });

      sellers.sort(function (a, b) {
        if (a.comparePrice !== b.comparePrice) return a.comparePrice - b.comparePrice;
        return (a.itemPrice + a.shipFee) - (b.itemPrice + b.shipFee);
      });

      return sellers;
    }

    function renderPage4() {
      const p = getProduct(state.category, state.checkoutId);
      const pickScore = p.scores[state.sortTab] || p.scores.balance;
      const pickTier = evaluatePickTier(pickScore);

      document.getElementById("p4Thumb").src = p.thumb;
      document.getElementById("p4Thumb").alt = p.name;
      document.getElementById("p4Title").textContent = p.name;
      document.getElementById("p4SpecUnit").textContent = p.unitPriceText + " · " + p.specText;
      document.getElementById("p4Toast").classList.add("hidden");

      const trustChipCls = p.trustScore >= 60
        ? "bg-[#E5F7EF] text-[#047857]"
        : "bg-[#FFF1F3] text-[#E11D48]";

      document.getElementById("p4DualPills").innerHTML =
        '<button type="button" id="p4ViewTrustBtn" class="px-2.5 py-0.5 rounded-full text-[0.68rem] font-bold ' + trustChipCls + '">' +
          '리뷰 신뢰 ' + p.trustScore + '점' +
        '</button>' +
        '<span class="px-2.5 py-0.5 rounded-full text-[0.68rem] font-bold ' + pickTier.p4PillCls + '">' +
          '상품 추천 ' + pickScore + '점' +
        '</span>';

      document.getElementById("p4ViewTrustBtn").addEventListener("click", function () {
        state.analyzedId = p.id;
        navigateTo(2, true);
      });

      document.getElementById("p4CompareMetaText").textContent = state.includeShipping
        ? "판매처 4곳 비교 · 배송비 포함 기준"
        : "판매처 4곳 비교 · 단품 가격 기준";
      document.getElementById("p4SortModeBtn").innerHTML =
        '<span>' + (state.includeShipping ? "최저가순" : "단품가순") + '</span>' + ICONS.chevronDown;

      const sellers = buildSkyscannerOffers(p);
      const lowest = sellers[0].comparePrice;
      const maxSavings = Math.max(0, sellers[sellers.length - 1].comparePrice - lowest);

      const stackEl = document.getElementById("p4SellersStack");
      stackEl.innerHTML = sellers.map(function (s, idx) {
        const diff = s.comparePrice - lowest;

        if (idx === 0) {
          const ribbonLabel = s.isFastestFree ? "최적 · 최저가" : "최저가 1위";
          const feeSubNote = s.shipFee === 0 ? "(추가 배송비 없음)" : "(배송비 포함 최저)";
          return (
            '<div class="best-emerald-card p-3.5">' +
              '<div class="flex flex-wrap items-center gap-1.5 mb-2 tnum">' +
                '<span class="px-2.5 py-0.5 rounded-full bg-[#0B9E6D] text-white text-[0.67rem] font-bold">' +
                  ribbonLabel +
                '</span>' +
                (maxSavings > 0
                  ? '<span class="px-2.5 py-0.5 rounded-full bg-[#E5F7EF] text-[#059669] text-[0.67rem] font-bold">' +
                      formatKRW(maxSavings) + ' 절약' +
                    '</span>'
                  : '') +
              '</div>' +

              '<div class="flex items-start justify-between gap-2">' +
                '<div class="min-w-0">' +
                  '<div class="flex items-center gap-2">' +
                    '<span class="w-6 h-6 rounded-full text-[0.64rem] font-extrabold flex items-center justify-center flex-none ' + s.avatarBg + '">' +
                      s.avatarText +
                    '</span>' +
                    '<strong class="text-[0.88rem] font-bold track-title text-[#191F28] truncate">' + escapeHtml(s.name) + '</strong>' +
                  '</div>' +
                  '<p class="text-[0.74rem] font-bold text-[#059669] mt-1 tnum">' + escapeHtml(s.subDetail) + '</p>' +
                '</div>' +

                '<div class="text-right flex-none tnum">' +
                  '<strong class="block text-[1.42rem] font-bold text-[#191F28] leading-none">' + formatKRWStyled(s.comparePrice, "text-[0.76em] font-bold ml-[1px]") + '</strong>' +
                  '<span class="block text-[0.65rem] font-medium text-[#8B95A1] mt-1">' + feeSubNote + '</span>' +
                '</div>' +
              '</div>' +

              '<div class="mt-2.5 flex justify-end">' +
                '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener noreferrer" data-mall="' + escapeHtml(s.name) + '" data-cp="' + (s.isCoupang ? '1' : '0') + '" class="p4-outlink-btn px-4 py-2 rounded-[0.7rem] bg-[#0B9E6D] hover:bg-[#09895E] text-white text-xs font-bold inline-flex items-center gap-1 shadow-sm transition">' +
                  '<span>최저가 이동</span>' +
                  ICONS.arrowUpRight +
                '</a>' +
              '</div>' +
            '</div>'
          );
        }

        // #2~#4 Borderless Elevated White Cards + Tabular Right-Aligned Price Column
        return (
          '<div class="surface-card rounded-[1.15rem] px-3.5 py-2.5 flex items-center justify-between gap-2">' +
            '<div class="min-w-0 flex-1">' +
              '<div class="flex items-center gap-2">' +
                '<span class="w-6 h-6 rounded-full text-[0.63rem] font-extrabold flex items-center justify-center flex-none ' + s.avatarBg + '">' +
                  s.avatarText +
                '</span>' +
                '<strong class="text-[0.78rem] font-bold track-title text-[#191F28] truncate">' + escapeHtml(s.name) + '</strong>' +
              '</div>' +
              '<p class="text-[0.68rem] font-medium text-[#6B7684] truncate mt-0.5 tnum">' + escapeHtml(s.subDetail) + '</p>' +
            '</div>' +

            '<div class="flex items-center gap-2.5 flex-none">' +
              '<div class="text-right tnum">' +
                '<strong class="block text-[0.9rem] font-bold text-[#191F28] leading-snug">' + formatKRWStyled(s.comparePrice, "text-[0.82em] font-semibold ml-[0.5px]") + '</strong>' +
                '<span class="block text-[0.65rem] font-medium text-[#8B95A1]">(+' + formatKRW(diff) + ')</span>' +
              '</div>' +
              '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener noreferrer" data-mall="' + escapeHtml(s.name) + '" data-cp="' + (s.isCoupang ? '1' : '0') + '" class="p4-outlink-btn px-2.5 py-1.5 rounded-[0.65rem] bg-[#F2F4F6] hover:bg-[#E5E8EB] text-[#333D4B] text-xs font-semibold inline-flex items-center gap-0.5 transition">' +
                '<span>선택</span>' +
                ICONS.chevronRight +
              '</a>' +
            '</div>' +
          '</div>'
        );
      }).join("");

      stackEl.querySelectorAll(".p4-outlink-btn").forEach(function (a) {
        a.addEventListener("click", function () {
          const mall = a.getAttribute("data-mall");
          const isCp = a.getAttribute("data-cp") === "1";
          const toast = document.getElementById("p4Toast");
          toast.textContent = isCp
            ? mall + " 최저가 페이지를 새 탭으로 열었습니다. 이동 후 24시간 내 쿠팡 결제 시 3% 제휴 수수료가 집계됩니다."
            : mall + " 판매 페이지를 새 탭으로 열었습니다.";
          toast.classList.remove("hidden");
        });
      });
    }

    /* =====================================================================
       Event Listeners Wiring
       ===================================================================== */
    p1Input.addEventListener("input", syncSmartInputUI);

    p1PasteOrClear.addEventListener("click", async function () {
      if (p1Input.value.trim().length > 0) {
        p1Input.value = "";
        syncSmartInputUI();
        p1Input.focus();
        return;
      }
      try {
        if (navigator.clipboard && navigator.clipboard.readText) {
          const clip = await navigator.clipboard.readText();
          if (clip && clip.trim()) {
            p1Input.value = clip.trim();
            syncSmartInputUI();
            return;
          }
        }
      } catch {
        // Fallback sample link when iframe restricts clipboard read
      }
      p1Input.value = "https://www.coupang.com/vp/products/prob-trap";
      syncSmartInputUI();
    });

    document.getElementById("p1SmartForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const raw = p1Input.value.trim();
      if (!raw) {
        p1Input.value = "프로틴";
        syncSmartInputUI();
        triggerKeywordSearchToPage3("프로틴");
        return;
      }
      if (isUrlLike(raw)) {
        state.searchKeywordTitle = "";
        state.unlistedFallbackMsg = "";
        const target = matchProductFromUrlOrText(raw);
        triggerReviewCrawlAndGoPage2(target.cat, target.id);
      } else {
        triggerKeywordSearchToPage3(raw);
      }
    });

    document.querySelectorAll(".radar-pin-btn").forEach(function (pin) {
      pin.addEventListener("click", function () {
        const cat = pin.getAttribute("data-radar-cat");
        const id = pin.getAttribute("data-radar-id");
        state.searchKeywordTitle = "";
        state.unlistedFallbackMsg = "";
        triggerReviewCrawlAndGoPage2(cat, id);
      });
    });

    let filteredTodayCount = 1284;
    function bumpBriefingFilteredCount(delta) {
      filteredTodayCount += delta;
      const el = document.getElementById("p1BriefCountNum");
      if (el) el.textContent = filteredTodayCount.toLocaleString("ko-KR");
    }

    document.querySelectorAll(".p1-brief-rank-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const kw = btn.getAttribute("data-brief-kw") || "프로틴";
        p1Input.value = kw;
        syncSmartInputUI();
        triggerKeywordSearchToPage3(kw);
      });
    });

    document.getElementById("p1SampleKeywordBtn").addEventListener("click", function () {
      p1Input.value = "프로틴";
      syncSmartInputUI();
      triggerKeywordSearchToPage3("프로틴");
    });

    document.getElementById("p1SampleLinkBtn").addEventListener("click", function () {
      p1Input.value = "https://www.coupang.com/vp/products/prob-trap";
      syncSmartInputUI();
      state.searchKeywordTitle = "";
      state.unlistedFallbackMsg = "";
      triggerReviewCrawlAndGoPage2("probiotics", "prob-trap");
    });

    document.getElementById("innerBackBtn").addEventListener("click", function () {
      if (state.historyStack.length > 0) {
        const prev = state.historyStack.pop();
        navigateTo(prev, false);
      } else {
        navigateTo(1, false);
      }
    });

    document.getElementById("innerHomeBtn").addEventListener("click", function () {
      state.historyStack = [];
      navigateTo(1, false);
    });

    document.getElementById("p2ShareBtn").addEventListener("click", function () {
      const p = getProduct(state.category, state.analyzedId);
      const pickScore = p.scores[state.sortTab] || p.scores.balance;
      const summaryText = "[리뷰시그널] " + p.name + " | 리뷰 신뢰지수 " + p.trustScore + "점 · 상품 추천지수 " + pickScore + "점";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summaryText);
        }
      } catch {
        // Fallback silently
      }
      const toastEl = document.getElementById("p2ShareToast");
      toastEl.textContent = "분석 요약 문구를 복사했어요: " + summaryText;
      toastEl.classList.remove("hidden");
    });

    document.getElementById("p2TrustInfoBtn").addEventListener("click", function () {
      openCriteriaSheet("trust");
    });
    document.getElementById("p2PickInfoBtn").addEventListener("click", function () {
      openCriteriaSheet("pick");
    });
    document.getElementById("p2BarInfoBtn").addEventListener("click", function () {
      openCriteriaSheet("bar");
    });
    document.getElementById("infoSheetCloseBtn").addEventListener("click", function () {
      document.getElementById("infoSheetModal").classList.add("hidden");
    });
    document.getElementById("infoSheetModal").addEventListener("click", function (e) {
      if (e.target.id === "infoSheetModal") {
        document.getElementById("infoSheetModal").classList.add("hidden");
      }
    });

    document.getElementById("p2ToggleQuotesBtn").addEventListener("click", function () {
      state.quotesOpen = !state.quotesOpen;
      renderPage2();
    });

    document.getElementById("p2GoCompareBtn").addEventListener("click", function () {
      state.searchKeywordTitle = "";
      state.unlistedFallbackMsg = "";
      document.getElementById("p3SearchInput").value = CATALOG[state.category].keywordLabel;
      navigateTo(3, true);
    });

    document.getElementById("p2GoLowestSellerBtn").addEventListener("click", function () {
      state.checkoutId = state.analyzedId;
      navigateTo(4, true);
    });

    document.getElementById("p3ReSearchForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const kw = document.getElementById("p3SearchInput").value.trim() || CATALOG[state.category].keywordLabel;
      const resolved = resolveCategoryInfo(kw);
      state.category = resolved.cat;
      state.searchKeywordTitle = kw;
      state.unlistedFallbackMsg = resolved.exact
        ? ""
        : ("‘" + kw + "’ 실시간 쇼핑 API 연동 전 데모 화면입니다. 가장 유사한 ‘" + CATALOG[resolved.cat].keywordLabel + "’ 비교 예시를 표시해요.");
      renderPage3();
    });

    document.querySelectorAll(".p3-sort-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        state.sortTab = tab.getAttribute("data-p3-sort");
        renderPage3();
      });
    });

    document.getElementById("p4SortModeBtn").addEventListener("click", function () {
      state.includeShipping = !state.includeShipping;
      renderPage4();
    });

    // Pre-fill '프로틴' on Page 1 initial load
    p1Input.value = "프로틴";
    navigateTo(1, false);
  
  return function cleanupReviewSignalV2() {
    clearTimers();
  };
}
