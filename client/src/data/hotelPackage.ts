/**
 * 호텔 웨딩 프리미엄 패키지 — 단일 데이터 소스
 * 본식 클래식(피아노 N중주) + 피로연 재즈(재즈 N중주) 구성.
 * 금액은 2027년 가격 조정 전 기준이며, 인상 후 금액은 미정이므로 데이터에 담지 않는다.
 * 허브(inusmusic-main)와 개별 사이트(inusclassic / inusrealjazz)에 같은 파일을 둔다.
 */
export const HOTEL_PACKAGE = {
  eyebrow: "HOTEL WEDDING COLLECTION",
  title: "호텔 웨딩 프리미엄 패키지",
  flow: ["CLASSIC CEREMONY", "JAZZ RECEPTION"] as const,
  /** 의미 단위 묶음: 묶음 안에서는 줄바꿈하지 않는다 */
  lead: [
    ["본식은", "피아노 앙상블이,", "피로연은", "재즈 앙상블이", "맡습니다."],
    ["호텔 예식의", "1부와 2부", "분위기에 맞춰", "설계한", "구성입니다."],
  ],
  tiers: [
    { key: "trio", name: "Trio", ceremony: "피아노 3중주", reception: "재즈 3중주", price: 530000 },
    { key: "quartet", name: "Quartet", ceremony: "피아노 4중주", reception: "재즈 4중주", price: 700000 },
    { key: "quintet", name: "Quintet", ceremony: "피아노 5중주", reception: "재즈 5중주", price: 870000 },
  ],
  option: {
    label: "Jazz Singer Option",
    title: "피로연 재즈 싱어 추가",
    price: 200000,
    desc: [
      ["피로연에", "재즈 싱어가", "함께해", "식사와", "2부 진행에", "보컬 라이브를", "더합니다."],
    ],
  },
  footnote: [
    "※ 표기 금액은 2027년 가격 조정 전 기준입니다.",
    "2027년 연주 상품 가격 조정에 따라 본 패키지 가격도 인상될 예정이며, 인상 후 금액은 확정되는 대로 안내해 드립니다.",
  ],
} as const;
