/**
 * 악기까지 살피는 전문성 · PREMIUM PIANO CARE
 * 허브와 개별 사이트(클래식·재즈)에서 같은 파일을 사용한다. 상담 버튼·CTA는 두지 않는다.
 * 흐름: 필요성 → 자체 조율 역량 → 프리미엄 예약 고객 케어 → 맺음말.
 */
import { Piano, BookOpen, Wrench } from "lucide-react";
import { BEYOND_PERFORMANCE as D } from "@/data/beyondPerformance";

const SERIF = "var(--font-serif-kr)";
const DISPLAY = "var(--font-display-en)";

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
  text = "#F0EFE9",
  sub = "rgba(240,239,233,0.70)",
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
          <p className="t7" style={{ color: accent }}>
            {D.eyebrow}
          </p>
          <h2
            className="t2 mt-4"
            style={{ color: "#fff", wordBreak: "keep-all" }}
          >
            {D.title}
          </h2>
          <div aria-hidden className="mt-6 h-px w-14" style={{ background: accent }} />

          <p
            className="t5 mt-7"
            style={{ color: text, wordBreak: "keep-all" }}
          >
            <Lines lines={D.lead} />
          </p>

          {/* 왜 필요한가 */}
          <div className="t6 mt-6 space-y-3" style={{ color: sub, wordBreak: "keep-all" }}>
            {D.why.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>

          {/* 자체 조율 역량 */}
          <p className="n3 mt-5" style={{ color: sub, wordBreak: "keep-all" }}>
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

          <ul className="mt-7" style={{ borderTop: "1px solid rgba(240,239,233,0.10)" }}>
            {D.points.map((p, i) => {
              const Icon = ICONS[i];
              return (
                <li key={p} className="flex items-center gap-4 py-3.5" style={{ borderBottom: "1px solid rgba(240,239,233,0.10)" }}>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{ border: "1px solid rgba(240,239,233,0.10)", color: accent }}
                    aria-hidden
                  >
                    <Icon className="h-[17px] w-[17px]" strokeWidth={1.4} />
                  </span>
                  <span className="t6" style={{ color: text, wordBreak: "keep-all" }}>
                    {p}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* 담당자 프로필: 이미지 + 이름·직함·이력 */}
        <figure className={`${revealClass} order-1 px-2 sm:px-0 lg:order-2`} style={{ transitionDelay: "120ms" }}>
          <div className="mx-auto max-w-[400px]">
            <div className="relative overflow-hidden" style={{ background: "#0B0B0E" }}>
              <img
                src="/images/piano-care-profile-v2.webp"
                alt={D.imageAlt}
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full object-cover"
                style={{ aspectRatio: "4 / 5" }}
              />
              <span aria-hidden className="pointer-events-none absolute inset-2.5" style={{ border: "1px solid rgba(240,239,233,0.10)" }} />
            </div>
            <figcaption className="mt-5 text-left" style={{ wordBreak: "keep-all" }} data-profile>
              <p className="t5 flex flex-wrap items-baseline gap-x-2.5" style={{ color: "#fff" }}>
                <span className="font-semibold">{D.profile.name}</span>
                <span aria-hidden className="h-3 w-px self-center" style={{ background: accent }} />
                <span className="font-medium" style={{ color: accent }}>{D.profile.role}</span>
              </p>
              <ul className="t7 mt-3.5 space-y-1.5" style={{ color: sub }}>
                {D.profile.career.map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <span aria-hidden className="mt-[0.62em] h-px w-2.5 shrink-0" style={{ background: accent }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </figcaption>
          </div>
        </figure>
      </div>

      {/* PREMIUM PIANO CARE — 프리미엄 예약 고객 케어 (상세 안내는 여기에만 둔다) */}
      <div
        className={`${revealClass} relative mt-14 px-5 py-10 text-center sm:px-10 sm:py-12 md:mt-16`}
        style={{ border: "1px solid rgba(240,239,233,0.10)", background: "#16171C" }}
        data-piano-care
      >
        <span aria-hidden className="absolute left-0 right-0 top-0 h-px" style={{ background: "rgba(240,239,233,0.10)" }} />
        <p className="t7" style={{ color: accent }}>
          {D.care.eyebrow}
        </p>
        <h3
          className="t3 mx-auto mt-4 max-w-md"
          style={{ color: "#fff", wordBreak: "keep-all", textWrap: "balance" }}
        >
          {D.care.titleByVariant[variant]}
        </h3>
        <p
          className="t6 mx-auto mt-5 max-w-xl"
          style={{ color: sub, wordBreak: "keep-all", textWrap: "balance" }}
        >
          {D.care.lead}
        </p>

        {/* 대상 상품 */}
        <ul
          className={`mx-auto mt-8 grid max-w-xl grid-cols-1 gap-x-8 ${multi ? "sm:grid-cols-2" : ""}`}
          style={{ borderTop: "1px solid rgba(240,239,233,0.10)" }}
        >
          {products.map((pr, i) => (
            <li
              key={`${pr.name}${pr.detail}${i}`}
              className="flex items-center justify-center gap-3 py-3.5"
              style={{ borderBottom: "1px solid rgba(240,239,233,0.10)" }}
            >
              <span aria-hidden className="inline-block h-1 w-1 shrink-0 rotate-45" style={{ background: accent }} />
              <span className="t6" style={{ color: text, wordBreak: "keep-all" }}>
                {pr.name}
                {pr.detail && <span className="ml-1.5 font-normal" style={{ color: sub }}>{pr.detail}</span>}
              </span>
            </li>
          ))}
        </ul>

        {/* 제공 조건 */}
        <div className="t7 mx-auto mt-6 flex max-w-xl flex-col items-center gap-1.5 sm:flex-row sm:justify-center sm:gap-6" style={{ color: sub, wordBreak: "keep-all" }}>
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
          <span className="h-px flex-1" style={{ background: "rgba(240,239,233,0.10)" }} />
          <span className="mx-2 inline-block h-1.5 w-1.5 rotate-45" style={{ background: accent }} />
          <span className="h-px flex-1" style={{ background: "rgba(240,239,233,0.10)" }} />
        </div>
        <blockquote className="t6" style={{ color: text, wordBreak: "keep-all" }}>
          <Lines lines={D.quote} />
        </blockquote>
        <p className="t7 mt-7" style={{ color: sub, opacity: 0.8, wordBreak: "keep-all" }}>
          {D.note}
        </p>
      </div>
    </div>
  );
}
