/**
 * 상품 소개 영역(오케스트라 에디션 6·7·8중주 카드, 호텔 웨딩 프리미엄 패키지)에 쓰는 핵심 혜택 한 줄.
 * 상세 안내와 조건은 "연주 그 이상의 전문성" 섹션(BeyondPerformance)에만 둔다.
 */
import { PIANO_CARE_TAG as T } from "@/data/beyondPerformance";

const DISPLAY = "var(--font-display-en)";

export default function PianoCareTag({
  accent,
  sub = "rgba(240,239,233,0.80)",
  className = "",
}: {
  accent: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[240px] text-center ${className}`} data-piano-care-tag>
      <div aria-hidden className="mx-auto mb-3 flex w-16 items-center">
        <span className="h-px flex-1" style={{ background: "rgba(240,239,233,0.10)" }} />
        <span className="mx-2 inline-block h-1 w-1 rotate-45" style={{ background: accent }} />
        <span className="h-px flex-1" style={{ background: "rgba(240,239,233,0.10)" }} />
      </div>
      <p className="t7" style={{ color: accent }}>
        {T.label}
      </p>
      <p className="t7 mt-1.5" style={{ color: sub, wordBreak: "keep-all" }}>
        {T.text}
      </p>
    </div>
  );
}
