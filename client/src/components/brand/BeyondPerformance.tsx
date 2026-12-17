/**
 * 악기까지 살피는 전문성 · PREMIUM PIANO CARE
 * 허브와 개별 사이트(클래식·재즈)에서 같은 파일을 사용한다. 상담 버튼·CTA는 두지 않는다.
 * 흐름: 필요성 → 자체 조율 역량 → 프리미엄 예약 고객 케어 → 맺음말.
 */
import { Piano, BookOpen, Wrench } from "lucide-react";
import { BEYOND_PERFORMANCE as D } from "@/data/beyondPerformance";

const SERIF = "'Noto Serif KR', 'Playfair Display', serif";
const DISPLAY = "'Playfair Display', 'Cormorant Garamond', serif";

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

const ICONS = [Piano, BookOpen, Wrench];

export default function BeyondPerformance({
  accent,
  variant,
  text = "#F5EFE6",
  sub = "rgba(245,239,230,0.66)",
  revealClass = "",
  className = "",
}: {
  accent: string;
  /** 사이트별로 실제 판매 중인 상품만 혜택 대상으로 표기한다 (classic: 6·7·8중주 + 호텔, jazz: 호텔) */
  variant: "classic" | "jazz";
  text?: string;
  sub?: string;
  /** 각 페이지의 스크롤 reveal 클래스 (fade-in-up / fade-in-section) */
  revealClass?: string;
  className?: string;
}) {
  const products = D.care.products[variant];
  const multi = products.length > 1;

  return (
    <div className={`mx-auto w-full max-w-5xl ${className}`} data-beyond-performance>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.02fr] lg:gap-16">
        {/* 텍스트: 필요성 → 자체 조율 역량 */}
        <div className={`${revealClass} order-2 lg:order-1`}>
          <p className="text-[11px] tracking-[0.34em] sm:text-xs" style={{ color: accent, fontFamily: DISPLAY }}>
            {D.eyebrow}
          </p>
          <h2
            className="mt-4 text-[1.7rem] font-bold leading-snug sm:text-[2rem] lg:text-[2.2rem]"
            style={{ color: "#fff", fontFamily: SERIF, wordBreak: "keep-all" }}
          >
            {D.title}
          </h2>
          <div aria-hidden className="mt-6 h-px w-14" style={{ background: accent }} />

          <p
            className="mt-7 text-[1.2rem] leading-[1.7] sm:text-[1.35rem]"
            style={{ color: text, fontFamily: SERIF, wordBreak: "keep-all" }}
          >
            <Lines lines={D.lead} />
          </p>

          {/* 왜 필요한가 */}
          <div className="mt-6 space-y-3 text-[14px] leading-[1.95] sm:text-[15px]" style={{ color: sub, wordBreak: "keep-all" }}>
            {D.why.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>

          {/* 자체 조율 역량 */}
          <p className="mt-5 text-[14px] leading-[1.95] sm:text-[15px]" style={{ color: sub, wordBreak: "keep-all" }}>
            {D.body}
            {D.cost && (
              <>
                {" "}
                <span className="inline-block font-semibold" style={{ color: accent }}>
                  {D.cost}
                </span>
              </>
            )}
          </p>

          <ul className="mt-7" style={{ borderTop: `1px solid ${accent}33` }}>
            {D.points.map((p, i) => {
              const Icon = ICONS[i];
              return (
                <li key={p} className="flex items-center gap-4 py-3.5" style={{ borderBottom: `1px solid ${accent}33` }}>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{ border: `1px solid ${accent}66`, color: accent }}
                    aria-hidden
                  >
                    <Icon className="h-[17px] w-[17px]" strokeWidth={1.4} />
                  </span>
                  <span className="text-[14px] font-medium sm:text-[15px]" style={{ color: text, wordBreak: "keep-all" }}>
                    {p}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* 이미지 */}
        <figure className={`${revealClass} order-1 lg:order-2`} style={{ transitionDelay: "120ms" }}>
          <div className="relative">
            <img
              src="/images/piano-tuning.webp"
              alt={D.imageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
              style={{ objectPosition: "50% 60%" }}
            />
            <span aria-hidden className="pointer-events-none absolute inset-2.5" style={{ border: `1px solid ${accent}55` }} />
          </div>
          <figcaption className="mt-3 text-center text-[11px] tracking-[0.04em] lg:text-right" style={{ color: sub, opacity: 0.75 }}>
            {D.caption}
          </figcaption>
        </figure>
      </div>

      {/* PREMIUM PIANO CARE — 프리미엄 예약 고객 케어 (상세 안내는 여기에만 둔다) */}
      <div
        className={`${revealClass} relative mt-14 px-5 py-10 text-center sm:px-10 sm:py-12 md:mt-16`}
        style={{ border: `1px solid ${accent}4d`, background: `linear-gradient(180deg, ${accent}14 0%, ${accent}05 100%)` }}
        data-piano-care
      >
        <span aria-hidden className="absolute left-0 right-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
        <p className="text-[11px] tracking-[0.34em] sm:text-xs" style={{ color: accent, fontFamily: DISPLAY }}>
          {D.care.eyebrow}
        </p>
        <h3
          className="mx-auto mt-4 max-w-md text-[1.3rem] font-semibold leading-snug sm:text-[1.55rem]"
          style={{ color: "#fff", fontFamily: SERIF, wordBreak: "keep-all", textWrap: "balance" }}
        >
          {D.care.titleByVariant[variant]}
        </h3>
        <p
          className="mx-auto mt-5 max-w-xl text-[14px] leading-[1.95] sm:text-[15px]"
          style={{ color: sub, wordBreak: "keep-all", textWrap: "balance" }}
        >
          {D.care.lead}
        </p>

        {/* 대상 상품 */}
        <ul
          className={`mx-auto mt-8 grid max-w-xl grid-cols-1 gap-x-8 ${multi ? "sm:grid-cols-2" : ""}`}
          style={{ borderTop: `1px solid ${accent}33` }}
        >
          {products.map((pr, i) => (
            <li
              key={`${pr.name}${pr.detail}${i}`}
              className="flex items-center justify-center gap-3 py-3.5"
              style={{ borderBottom: `1px solid ${accent}33` }}
            >
              <span aria-hidden className="inline-block h-1 w-1 shrink-0 rotate-45" style={{ background: accent }} />
              <span className="text-[14px] font-medium sm:text-[15px]" style={{ color: text, fontFamily: SERIF, wordBreak: "keep-all" }}>
                {pr.name}
                {pr.detail && <span className="ml-1.5 font-normal" style={{ color: sub }}>{pr.detail}</span>}
              </span>
            </li>
          ))}
        </ul>

        {/* 제공 조건 */}
        <div className="mx-auto mt-6 flex max-w-xl flex-col items-center gap-1.5 text-[12.5px] leading-relaxed sm:flex-row sm:justify-center sm:gap-6 sm:text-[13px]" style={{ color: sub, wordBreak: "keep-all" }}>
          {D.care.conditions.map((c) => (
            <span key={c} className="flex items-center gap-2">
              <span aria-hidden className="h-px w-3 shrink-0" style={{ background: accent }} />
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* 맺음말 + 각주 */}
      <div className={`${revealClass} mx-auto mt-12 max-w-xl text-center`}>
        <div aria-hidden className="mx-auto mb-6 flex w-24 items-center">
          <span className="h-px flex-1" style={{ background: `${accent}66` }} />
          <span className="mx-2 inline-block h-1.5 w-1.5 rotate-45" style={{ background: accent }} />
          <span className="h-px flex-1" style={{ background: `${accent}66` }} />
        </div>
        <blockquote className="text-[14px] leading-[2] sm:text-[15px]" style={{ color: text, fontFamily: SERIF, wordBreak: "keep-all" }}>
          <Lines lines={D.quote} />
        </blockquote>
        <p className="mt-7 text-[11.5px] leading-[1.8] sm:text-xs" style={{ color: sub, opacity: 0.8, wordBreak: "keep-all" }}>
          {D.note}
        </p>
      </div>
    </div>
  );
}
