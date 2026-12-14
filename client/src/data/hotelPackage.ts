/**
 * 호텔 웨딩 프리미엄 패키지 — 단일 데이터 소스
 * 본식 클래식(피아노 N중주) + 피로연 재즈(재즈 N중주) 구성.
 * 금액은 2026년 가격 인상 전 기준이며, 인상 후 금액은 미정이므로 데이터에 담지 않는다.
 * 허브(inusmusic-main)와 개별 사이트(inusclassic / inusrealjazz)에 같은 파일을 둔다.
 */
export const HOTEL_PACKAGE = {
  eyebrow: "HOTEL WEDDING COLLECTION",
  title: "호텔 웨딩 프리미엄 패키지",
  flow: ["CLASSIC CEREMONY", "JAZZ RECEPTION"] as const,
  /** 의미 단위 묶음: 묶음 안에서는 줄바꿈하지 않는다 */
  lead: [
    ["품격 있는", "클래식 선율로", "시작하는", "본식부터"],
    ["세련된", "재즈가 흐르는", "피로연까지,"],
    ["호텔 웨딩에", "어울리는", "특별한 음악을", "경험해 보세요."],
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
      ["더욱 풍성하고", "감각적인", "피로연을", "원하신다면"],
      ["재즈 싱어를", "추가하여", "한층 특별한", "분위기를", "연출하실 수 있습니다."],
    ],
  },
  footnote: [
    "※ 표기 금액은 2026년 가격 인상 전 기준입니다.",
    "2027년 연주 상품 가격 조정에 따라 본 패키지 가격도 인상될 예정이며, 인상 후 금액은 확정되는 대로 안내해 드립니다.",
  ],
} as const;
