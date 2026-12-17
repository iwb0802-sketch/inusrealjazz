/**
 * 상품 소개 영역(오케스트라 에디션 6·7·8중주 카드, 호텔 웨딩 프리미엄 패키지)에 쓰는 핵심 혜택 한 줄.
 * 상세 안내와 조건은 "연주 그 이상의 전문성" 섹션(BeyondPerformance)에만 둔다.
 */
import { PIANO_CARE_TAG as T } from "@/data/beyondPerformance";

const DISPLAY = "'Playfair Display', 'Cormorant Garamond', serif";

export default function PianoCareTag({
  accent,
  sub = "rgba(245,239,230,0.6)",
  className = "",
}: {
  accent: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[240px] text-center ${className}`} data-piano-care-tag>
      <div aria-hidden className="mx-auto mb-3 flex w-16 items-center">
        <span className="h-px flex-1" style={{ background: `${accent}55` }} />
        <span className="mx-2 inline-block h-1 w-1 rotate-45" style={{ background: accent }} />
        <span className="h-px flex-1" style={{ background: `${accent}55` }} />
      </div>
      <p className="text-[10px] tracking-[0.26em]" style={{ color: accent, fontFamily: DISPLAY }}>
        {T.label}
      </p>
      <p className="mt-1.5 text-[11.5px] leading-snug" style={{ color: sub, wordBreak: "keep-all" }}>
        {T.text}
      </p>
    </div>
  );
}
