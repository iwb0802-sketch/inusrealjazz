/**
 * 연주 그 이상의 전문성 — 피아노 조율 마스터 교육과정 수료 인력 안내 (브랜드 신뢰도 콘텐츠)
 * 허브와 개별 사이트(클래식·재즈)에서 같은 파일을 사용한다. 상담 버튼·CTA는 두지 않는다.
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
  text = "#F5EFE6",
  sub = "rgba(245,239,230,0.66)",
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
  return (
    <div
      className={`mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.08fr] lg:gap-16 ${className}`}
      data-beyond-performance
    >
      {/* 텍스트 */}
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

        <p className="mt-6 text-[14px] leading-[1.95] sm:text-[15px]" style={{ color: sub, wordBreak: "keep-all" }}>
          {D.body}{" "}
          <span className="inline-block font-semibold" style={{ color: accent }}>
            {D.cost}
          </span>
        </p>

        <ul className="mt-8" style={{ borderTop: `1px solid ${accent}33` }}>
          {D.points.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <li
                key={p}
                className="flex items-center gap-4 py-4"
                style={{ borderBottom: `1px solid ${accent}33` }}
              >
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

        <blockquote
          className="mt-8 pl-5 text-[14px] leading-[1.95] sm:text-[15px]"
          style={{ borderLeft: `2px solid ${accent}`, color: sub, fontFamily: SERIF, wordBreak: "keep-all" }}
        >
          <Lines lines={D.quote} />
        </blockquote>

        <p className="mt-7 text-[11.5px] leading-[1.8] sm:text-xs" style={{ color: sub, opacity: 0.8, wordBreak: "keep-all" }}>
          {D.note}
        </p>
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
  );
}
