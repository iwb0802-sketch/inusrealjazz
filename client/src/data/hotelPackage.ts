/**
 * 호텔 웨딩 프리미엄 패키지 — 단일 데이터 소스
 * 본식 클래식(피아노 N중주) + 피로연 재즈(재즈 N중주) 구성.
 * 금액은 priceTable.ts 의 [2026, 2027 확정] 쌍이며, 현재 phase에 맞는 값을 컴포넌트가 고른다.
 * 허브(inusmusic-main)와 개별 사이트(inusclassic / inusrealjazz)에 같은 파일을 둔다.
 */
import { HOTEL } from "@/data/priceTable";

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
    { key: "trio", name: "Trio", ceremony: "피아노 3중주", reception: "재즈 3중주", price: HOTEL.trio },
    { key: "quartet", name: "Quartet", ceremony: "피아노 4중주", reception: "재즈 4중주", price: HOTEL.quartet },
    { key: "quintet", name: "Quintet", ceremony: "피아노 5중주", reception: "재즈 5중주", price: HOTEL.quintet },
  ],
  option: {
    label: "Jazz Singer Option",
    title: "피로연 재즈 싱어 추가",
    price: HOTEL.option,
    desc: [
      ["피로연에", "재즈 싱어가", "함께해", "식사와", "2부 진행에", "보컬 라이브를", "더합니다."],
    ],
  },
  /** 전환 전(pre)에만 표시 — 전환 후에는 각주 블록 전체를 숨긴다 */
  footnote: [
    "※ 표기 금액은 현재(2026) 예약 기준입니다.",
    "2027년 1월부터 본 패키지 가격이 조정되며, 2027.01 예정가를 구성별로 함께 안내해 드립니다.",
  ],
} as const;
