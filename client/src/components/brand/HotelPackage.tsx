/**
 * 호텔 웨딩 프리미엄 패키지 — 클래식 본식 → 재즈 피로연 구성 안내 블록
 * 허브와 개별 사이트(클래식·재즈)에서 같은 파일을 사용한다.
 * 가격 인상 후 금액은 미정이므로 PriceDeltaPending(확정 후 안내)만 표기한다.
 */
import { HOTEL_PACKAGE as D } from "@/data/hotelPackage";
import { PRICE_UPDATE_COPY as COPY, won } from "@/data/priceUpdate";
import { PriceDeltaPending } from "@/components/brand/PriceUpdate";

const SERIF = "'Noto Serif KR', 'Playfair Display', serif";
const DISPLAY = "'Playfair Display', 'Cormorant Garamond', serif";
const CORMORANT = "'Cormorant Garamond', 'Playfair Display', serif";

function Lines({ lines }: { lines: readonly (readonly string[])[] }) {
  return (
    <>
      {lines.map((chunks, i) => (
        <span key={i} className="block">
          {chunks.map((c, j) => (
            <span key={j}>
              {j > 0 && " "}
              <span className="inline-block">{c}</span>
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

export default function HotelPackage({
  accent,
  text = "#F5EFE6",
  sub = "rgba(245,239,230,0.6)",
  revealClass = "",
  className = "",
}: {
  accent: string;
  text?: string;
  sub?: string;
  /** 각 페이지의 스크롤 reveal 클래스 (fade-in-up / fade-in-section) */
  revealClass?: string;
  className?: string;
}) {
  const goldLine = `linear-gradient(90deg, transparent, ${accent}, transparent)`;
  return (
    <div className={`mx-auto w-full max-w-5xl ${className}`} data-hotel-package>
      {/* 헤더 */}
      <div className={`${revealClass} text-center`}>
        <div aria-hidden className="mx-auto mb-8 h-[2px] w-24" style={{ background: goldLine }} />
        <p className="text-[11px] tracking-[0.34em] sm:text-xs" style={{ color: accent, fontFamily: DISPLAY }}>
          {D.eyebrow}
        </p>
        <h3
          className="mt-4 text-[1.6rem] font-bold leading-snug sm:text-3xl"
          style={{ color: "#fff", fontFamily: SERIF, wordBreak: "keep-all" }}
        >
          {D.title}
        </h3>

        {/* 흐름: 클래식 본식 → 재즈 피로연 */}
        <div className="mx-auto mt-7 flex max-w-md px-1.5 min-[400px]:px-0 items-center justify-center gap-2 min-[400px]:gap-3 sm:gap-4" aria-hidden>
          <span className="whitespace-nowrap text-[9px] tracking-[0.08em] min-[400px]:text-[10px] min-[400px]:tracking-[0.18em] sm:text-[11px] sm:tracking-[0.26em]" style={{ color: accent, fontFamily: DISPLAY }}>
            {D.flow[0]}
          </span>
          <span className="flex min-w-6 flex-1 items-center">
            <span className="h-px flex-1" style={{ background: `${accent}66` }} />
            <span className="mx-1.5 inline-block h-1.5 w-1.5 rotate-45" style={{ background: accent }} />
            <span className="h-px flex-1" style={{ background: `${accent}66` }} />
          </span>
          <span className="whitespace-nowrap text-[9px] tracking-[0.08em] min-[400px]:text-[10px] min-[400px]:tracking-[0.18em] sm:text-[11px] sm:tracking-[0.26em]" style={{ color: accent, fontFamily: DISPLAY }}>
            {D.flow[1]}
          </span>
        </div>

        <p className="mx-auto mt-8 max-w-xl text-[14px] leading-[1.95] sm:text-[15px]" style={{ color: sub, wordBreak: "keep-all" }}>
          <Lines lines={D.lead} />
        </p>
      </div>

      {/* 3개 패키지 비교 */}
      <div className={`${revealClass} mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-5`} style={{ transitionDelay: "120ms" }}>
        {D.tiers.map((t, i) => (
          <div
            key={t.key}
            className="relative flex flex-col p-1.5"
            style={{ border: `1px solid ${accent}40`, background: `linear-gradient(180deg, ${accent}14 0%, ${accent}05 100%)` }}
            data-hotel-tier={t.key}
          >
            <span aria-hidden className="absolute left-0 right-0 top-0 h-px" style={{ background: goldLine }} />
            <div className="flex flex-1 flex-col px-5 pb-6 pt-7 text-center" style={{ border: `1px solid ${accent}1f` }}>
              <p className="text-[10px] tracking-[0.3em]" style={{ color: sub, fontFamily: DISPLAY }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-1 text-[1.5rem] font-semibold leading-tight" style={{ color: accent, fontFamily: DISPLAY }}>
                {t.name}
              </p>

              <div className="mt-6">
                <p className="text-[10px] tracking-[0.22em]" style={{ color: sub, fontFamily: DISPLAY }}>
                  CEREMONY · 본식
                </p>
                <p className="mt-1.5 text-[15px] font-medium" style={{ color: text, fontFamily: SERIF }}>
                  <span className="whitespace-nowrap">{t.ceremony}</span>
                </p>
              </div>

              <div aria-hidden className="mx-auto my-4 flex w-full max-w-[120px] items-center">
                <span className="h-px flex-1" style={{ background: `${accent}55` }} />
                <span className="mx-2 inline-block h-1 w-1 rotate-45" style={{ background: accent }} />
                <span className="h-px flex-1" style={{ background: `${accent}55` }} />
              </div>

              <div>
                <p className="text-[10px] tracking-[0.22em]" style={{ color: sub, fontFamily: DISPLAY }}>
                  RECEPTION · 피로연
                </p>
                <p className="mt-1.5 text-[15px] font-medium" style={{ color: text, fontFamily: SERIF }}>
                  <span className="whitespace-nowrap">{t.reception}</span>
                </p>
              </div>

              <p className="mt-7 whitespace-nowrap text-[1.85rem] font-bold leading-none" style={{ color: "#fff", fontFamily: DISPLAY }}>
                {won(t.price)}
                <span className="ml-0.5 text-sm font-normal" style={{ color: sub }}>원</span>
              </p>

              <PriceDeltaPending accent={accent} text={text} sub={sub} />
            </div>
          </div>
        ))}
      </div>

      {/* 재즈 싱어 옵션 */}
      <div
        className={`${revealClass} relative mx-auto mt-6 max-w-3xl px-6 py-8 text-center sm:px-10`}
        style={{ border: `1px solid ${accent}40`, background: `${accent}0a`, transitionDelay: "200ms" }}
        data-hotel-option
      >
        <span aria-hidden className="absolute left-0 right-0 top-0 h-px" style={{ background: goldLine }} />
        <p className="text-[11px] tracking-[0.3em]" style={{ color: accent, fontFamily: DISPLAY }}>
          {D.option.label.toUpperCase()}
        </p>
        <p className="mt-3 text-lg font-semibold sm:text-xl" style={{ color: "#fff", fontFamily: SERIF, wordBreak: "keep-all" }}>
          {D.option.title}
        </p>
        <p className="mt-3 whitespace-nowrap text-[1.6rem] font-bold leading-none" style={{ color: accent, fontFamily: DISPLAY }}>
          +{won(D.option.price)}
          <span className="ml-0.5 text-sm font-normal" style={{ color: sub }}>원</span>
        </p>
        <p className="mx-auto mt-5 max-w-md text-[13px] leading-[1.9] sm:text-sm" style={{ color: sub, wordBreak: "keep-all" }}>
          <Lines lines={D.option.desc} />
        </p>
        <div className="mx-auto mt-5 max-w-xs">
          <PriceDeltaPending accent={accent} text={text} sub={sub} variant="line" className="text-center" />
        </div>
      </div>

      {/* 각주 + 상담 */}
      <div className={`${revealClass} mx-auto mt-8 max-w-2xl text-center`} style={{ transitionDelay: "260ms" }}>
        <p className="text-[12px] font-medium leading-[1.9]" style={{ color: accent, wordBreak: "keep-all" }}>
          {D.footnote[0]}
        </p>
        <p className="mt-1 text-[12px] leading-[1.9]" style={{ color: sub, opacity: 0.85, wordBreak: "keep-all" }}>
          {D.footnote[1]}
        </p>
        <p className="mt-1 text-[11px] leading-relaxed" style={{ color: sub, opacity: 0.7, wordBreak: "keep-all" }}>
          {COPY.footnote}
        </p>
        <a
          href={COPY.kakao}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[13px] font-medium tracking-wide transition-colors duration-300"
          style={{ color: accent, border: `1px solid ${accent}66` }}
        >
          카카오톡으로 상담하기
        </a>
      </div>
    </div>
  );
}
