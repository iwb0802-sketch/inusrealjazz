/**
 * 호텔 웨딩 프리미엄 패키지 — 클래식 본식 → 재즈 피로연 구성 안내 블록
 * 허브와 개별 사이트(클래식·재즈)에서 같은 파일을 사용한다.
 * 전환 전: 2026 현행가 + 2027.01 예정가(PriceDelta). 전환 후(2027-01-01 00:00 KST~): 2027 가격만 표기.
 */
import { HOTEL_PACKAGE as D } from "@/data/hotelPackage";
import { PRICE_UPDATE_COPY as COPY, won } from "@/data/priceUpdate";
import PianoCareTag from "@/components/brand/PianoCareTag";
import { PriceDelta } from "@/components/brand/PriceUpdate";
import { usePhase } from "@/lib/pricePhase";
import { pick } from "@/data/priceTable";

const SERIF = "var(--font-serif-kr)";
const DISPLAY = "var(--font-display-en)";
const CORMORANT = "var(--font-display-en)";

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
  text = "#F0EFE9",
  sub = "rgba(240,239,233,0.70)",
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
  const goldLine = "rgba(240,239,233,0.10)";
  const phase = usePhase();
  return (
    <div className={`mx-auto w-full max-w-5xl ${className}`} data-hotel-package>
      {/* 헤더 */}
      <div className={`${revealClass} text-center`}>
        <div aria-hidden className="mx-auto mb-8 h-[2px] w-24" style={{ background: goldLine }} />
        <p className="t7" style={{ color: accent }}>
          {D.eyebrow}
        </p>
        <h3
          className="t3 mt-4"
          style={{ color: "#fff", wordBreak: "keep-all" }}
        >
          {D.title}
        </h3>

        {/* 흐름: 클래식 본식 → 재즈 피로연 */}
        <div className="mx-auto mt-7 flex max-w-md px-1.5 min-[400px]:px-0 items-center justify-center gap-2 min-[400px]:gap-3 sm:gap-4" aria-hidden>
          <span className="t7 whitespace-nowrap min-[400px]:text-[10px] min-[400px]:tracking-[0.18em]" style={{ color: accent }}>
            {D.flow[0]}
          </span>
          <span className="flex min-w-6 flex-1 items-center">
            <span className="h-px flex-1" style={{ background: "rgba(240,239,233,0.10)" }} />
            <span className="mx-1.5 inline-block h-1.5 w-1.5 rotate-45" style={{ background: accent }} />
            <span className="h-px flex-1" style={{ background: "rgba(240,239,233,0.10)" }} />
          </span>
          <span className="t7 whitespace-nowrap min-[400px]:text-[10px] min-[400px]:tracking-[0.18em]" style={{ color: accent }}>
            {D.flow[1]}
          </span>
        </div>

        <p className="t6 mx-auto mt-8 max-w-xl" style={{ color: sub, wordBreak: "keep-all" }}>
          <Lines lines={D.lead} />
        </p>
        <PianoCareTag accent={accent} sub={sub} className="mt-7" />
      </div>

      {/* 3개 패키지 비교 */}
      <div className={`${revealClass} mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-5`} style={{ transitionDelay: "120ms" }}>
        {D.tiers.map((t, i) => (
          <div
            key={t.key}
            className="relative flex flex-col p-1.5"
            style={{ border: "1px solid rgba(201,169,110,0.40)", background: "#16171C" }}
            data-hotel-tier={t.key}
          >
            <span aria-hidden className="absolute left-0 right-0 top-0 h-px" style={{ background: goldLine }} />
            <div className="flex flex-1 flex-col px-5 pb-6 pt-7 text-center" style={{ border: "1px solid rgba(240,239,233,0.10)" }}>
              <p className="t7" style={{ color: sub }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="t3 mt-1" style={{ color: accent }}>
                {t.name}
              </p>

              <div className="mt-6">
                <p className="t7" style={{ color: sub }}>
                  CEREMONY · 본식
                </p>
                <p className="t6 mt-1.5" style={{ color: text }}>
                  <span className="whitespace-nowrap">{t.ceremony}</span>
                </p>
              </div>

              <div aria-hidden className="mx-auto my-4 flex w-full max-w-[120px] items-center">
                <span className="h-px flex-1" style={{ background: "rgba(240,239,233,0.10)" }} />
                <span className="mx-2 inline-block h-1 w-1 rotate-45" style={{ background: accent }} />
                <span className="h-px flex-1" style={{ background: "rgba(240,239,233,0.10)" }} />
              </div>

              <div>
                <p className="t7" style={{ color: sub }}>
                  RECEPTION · 피로연
                </p>
                <p className="t6 mt-1.5" style={{ color: text }}>
                  <span className="whitespace-nowrap">{t.reception}</span>
                </p>
              </div>

              <p className="n2 mt-7 whitespace-nowrap" style={{ color: "#fff" }}>
                {won(pick(t.price, phase))}
                <span className="ml-0.5" style={{ color: sub }}><span className="won">원</span></span>
              </p>

              <PriceDelta accent={accent} text={text} sub={sub} now={t.price[0]} next={t.price[1]} />
            </div>
          </div>
        ))}
      </div>

      {/* 재즈 싱어 옵션 */}
      <div
        className={`${revealClass} relative mx-auto mt-6 max-w-3xl px-6 py-8 text-center sm:px-10`}
        style={{ border: "1px solid rgba(240,239,233,0.10)", background: "#16171C", transitionDelay: "200ms" }}
        data-hotel-option
      >
        <span aria-hidden className="absolute left-0 right-0 top-0 h-px" style={{ background: goldLine }} />
        <p className="t7" style={{ color: accent }}>
          {D.option.label.toUpperCase()}
        </p>
        <p className="t3 mt-3" style={{ color: "#fff", wordBreak: "keep-all" }}>
          {D.option.title}
        </p>
        <p className="n2 mt-3 whitespace-nowrap" style={{ color: accent }}>
          +{won(pick(D.option.price, phase))}
          <span className="ml-0.5" style={{ color: sub }}><span className="won">원</span></span>
        </p>
        <p className="t7 mx-auto mt-5 max-w-md" style={{ color: sub, wordBreak: "keep-all" }}>
          <Lines lines={D.option.desc} />
        </p>
        {phase === "pre" && <div className="mx-auto mt-5 max-w-xs">
          <PriceDelta accent={accent} text={text} sub={sub} variant="line" className="text-center" now={D.option.price[0]} next={D.option.price[1]} />
        </div>}
      </div>

      {/* 각주 + 상담 */}
      {phase === "pre" && (
      <div className={`${revealClass} mx-auto mt-8 max-w-2xl text-center`} style={{ transitionDelay: "260ms" }}>
        <p className="t8" style={{ color: accent, wordBreak: "keep-all" }}>
          {D.footnote[0]}
        </p>
        <p className="t7 mt-1" style={{ color: sub, opacity: 0.85, wordBreak: "keep-all" }}>
          {D.footnote[1]}
        </p>
        <p className="t7 mt-1" style={{ color: sub, opacity: 0.7, wordBreak: "keep-all" }}>
          {COPY.footnote}
        </p>
      </div>
      )}
    </div>
  );
}
