import { useState, type ReactNode } from "react";

/** 의미 단위 덩어리: 줄바꿈이 필요하면 덩어리 사이에서만 일어난다 */
export function Chunk({ children }: { children: ReactNode }) {
  return <span className="inline-block whitespace-nowrap">{children}</span>;
}

/** 줄바꿈 보호: 괄호·따옴표 안은 한 덩어리(+뒤따르는 짧은 말), 마지막 두 단어는 붙여서 한두 글자만 다음 줄에 남는 현상 방지 */
function protect(text: string): ReactNode {
  const NB = "\u00a0";
  const segs = text.split(/(\([^)]*\)|‘[^’]*’)/).filter((x) => x !== "");
  const isGroup = (x: string) => /^(\(|‘)/.test(x);
  const out: ReactNode[] = [];
  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    if (isGroup(seg)) {
      const next = segs[i + 1];
      const tail = next !== undefined && !isGroup(next) && next.trim().split(/\s+/).length === 1 ? next.replace(/^ /, NB) : "";
      out.push(<span key={i} className="whitespace-nowrap">{seg + tail}</span>);
      if (tail) i++;
    } else {
      const w = seg.split(" ");
      out.push(w.length >= 2 && !seg.includes(NB) && i === segs.length - 1 ? [...w.slice(0, -2), w.slice(-2).join(NB)].join(" ") : seg);
    }
  }
  return out.length === 1 ? out[0] : <>{out}</>;
}

/** 이력 한 줄: 가운뎃점은 고정, 두 줄이 되면 내어쓰기로 정렬. "A · B" 형태는 A/B를 덩어리로 유지 */
function Cred({ children }: { children: string }) {
  const parts = children.split(" · ");
  return (
    <p className="t7 text-[#F0EFE9]/65 break-keep flex gap-1.5" style={{ wordBreak: "keep-all" }}>
      <span aria-hidden="true" className="shrink-0">·</span>
      <span className="min-w-0">
        {parts.map((t, i) => (
          <span key={i}>
            {i > 0 && "\u00a0· "}
            <span className="inline">{i === parts.length - 1 ? protect(t) : t}</span>
          </span>
        ))}
      </span>
    </p>
  );
}

type Player = { img: string; bright: number; name: string; nameKo: string; career: string[] };

const WEDDING = "웨딩·행사 연주 경력 8년 이상";

/** 기본 노출 3명 */
const featuredPlayers: Player[] = [
  {
    img: "/images/artists/wai-jun.webp", bright: 1.45, name: "Wai, Jun", nameKo: "와이준 · Piano",
    career: [
      WEDDING,
      "이탈리아 노르마 시립 Accademia Musicale IL SEMINARIO 수료",
      "일본 가나자와 재즈 페스티벌 공연",
      "2019 임영웅 개인 콘서트 메인 세션",
      "멜론라디오 피아니스트 세션 (아이유·지코·트와이스·거미·박정현·크러쉬 등)",
      "문화콘서트 ‘난장’ 세션 (노을·송하예)",
      "김연자·박상민·알리·유채훈 등 다수 아티스트 공연 세션",
      "클래식·찬송가 재즈 편곡 및 음반 활동",
      "대한민국 미래경영대상·문화경영대상·가치경영대상 수상 (2021·2022·2026)",
    ],
  },
  {
    img: "/images/artists/lee-geonhee.webp", bright: 0.95, name: "Lee, Geon-Hee", nameKo: "이건희 · Saxophone",
    career: [
      WEDDING,
      "동아방송예술대학교 실용음악과 졸업",
      "해군 군악대 전역",
      "제1·2회 전주재즈페스티벌 메인스테이지 및 서브스테이지 공연",
      "제77·78주년 경찰의 날 기념행사 공연",
      "제11·12·13회 공주색소폰앙상블 공연",
      "안성맞춤랜드 ‘재즈의 밤’ 등 다수 재즈 공연",
      "DIMA Jazz Orchestra 공연 및 ‘All Rise’ 색소폰 녹음 참여",
      "다수 아티스트 음반 색소폰 세션 참여",
    ],
  },
  {
    img: "/images/artists/kim-soyeon.webp", bright: 0.95, name: "Kim, So-Yeon", nameKo: "김소연 · Double Bass",
    career: [
      WEDDING,
      "경희대학교 일반대학원 포스트모던음악학과 석사과정 수료",
      "서울공연예술고등학교 · 단국대학교 생활음악과 졸업",
      "밴드 피카소 정규 1집 앨범 ‘채색’ 발매",
      "일본 초청 공연",
      "천안국제재즈페스티벌 공연",
      "경주황오재즈페스티벌 공연",
      "인천국제공항 및 다수 문화재단 기획 공연",
      "삼성디스플레이 등 다수 기업 행사 공연",
      "다양한 재즈클럽 라이브 연주 활동",
    ],
  },
];

/** 접이식(기본 접힘) 3명 */
const morePlayers: Player[] = [
  { img: "/images/artists/nam-seungyeon.webp", bright: 1.4, name: "Nam, Seung-Yeon", nameKo: "남승연 · 재즈피아노", career: [WEDDING, "동아방송대 실용음악과 졸업", "인천 펜타포트 음악축제 세션 참여", "국악 퓨전 공연 피아노 세션", "선데이재즈브런치 피아노 연주자", "재즈밴드 활동 및 재즈클럽 공연 다수"] },
  { img: "/images/artists/kim-hyunbae.webp", bright: 0.85, name: "Kim, Hyun-Bae", nameKo: "김현배 · 콘트라베이스", career: [WEDDING, "재능대 재즈음악과 재즈 베이스 전공", "모스틀리 팝스 오케스트라 세션", "제천국제음악영화제 준우승/관객투표상", "일본 Kanazawa Jazz Street 초청 공연", "미국대사관 독립기념일 행사 초청"] },
  { img: "/images/artists/joo-hyojin.webp", bright: 0.7, name: "Joo, Hyo-Jin", nameKo: "주효진 · 드러머", career: [WEDDING, "숭실대 콘서바토리 실용음악과 졸업", "용산구청장 표창장 수상", "평택 미군기지 캠프 험프리스 공연", "재즈밴드 New Traditional Ensemble", "부기우기, 숨길 등 재즈클럽 연주 다수"] },
];

function PlayerCard({ p, lazy }: { p: Player; lazy: boolean }) {
  return (
    <div className="art-deco-frame p-6 bg-[#1A2332]/50 rounded gold-glow transition-all duration-500 h-full">
      <div className="w-14 h-14 rounded-full border border-[rgba(240,239,233,0.10)] overflow-hidden mb-4 mx-auto">
        <img
          {...(lazy ? { loading: "lazy" as const, decoding: "async" as const } : {})}
          src={p.img}
          alt={p.name}
          className="w-full h-full object-cover"
          style={{ filter: `grayscale(100%) contrast(1.05) brightness(${p.bright})` }}
        />
      </div>
      <div className="text-center mb-4">
        <h3 className="t3 en text-[#F0EFE9]">{p.name}</h3>
        <p className="t7 text-[#F0EFE9]/65">{p.nameKo}</p>
      </div>
      <div className="space-y-1">
        {p.career.map((c) => <Cred key={c}>{c}</Cred>)}
      </div>
    </div>
  );
}

/** 대표 연주자 6명: 기본 3명 + 더 보기(접이식). 접이식 동작·전환은 클래식 사이트와 동일 */
export default function JazzPlayers({ lazy = false }: { lazy?: boolean }) {
  const [showMore, setShowMore] = useState(false);
  return (
    <>
      <div className="grid md:grid-cols-3 gap-6 stagger-children items-stretch">
        {featuredPlayers.map((p) => (
          <PlayerCard key={p.name} p={p} lazy={lazy} />
        ))}
      </div>

      <div className="text-center mt-8">
        <button
          type="button"
          onClick={() => setShowMore((v) => !v)}
          aria-expanded={showMore}
          aria-controls="more-performers"
          className="t7 inline-flex items-center justify-center px-7 py-3 min-h-[44px] border border-[#c9a96e]/40 text-[#c9a96e] rounded-full bg-[#c9a96e]/5 hover:bg-[#c9a96e]/10 hover:border-[#c9a96e]/70 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#c9a96e] transition-colors duration-500"
        >
          {showMore ? "대표 연주자 접기 ↑" : "대표 연주자 더 보기 ↓"}
        </button>
      </div>

      <div
        id="more-performers"
        style={{
          display: "grid",
          gridTemplateRows: showMore ? "1fr" : "0fr",
          opacity: showMore ? 1 : 0,
          visibility: showMore ? "visible" : "hidden",
          transition: showMore
            ? "grid-template-rows 700ms cubic-bezier(0.23, 1, 0.32, 1), opacity 600ms ease 120ms, visibility 0s"
            : "grid-template-rows 600ms cubic-bezier(0.23, 1, 0.32, 1), opacity 300ms ease, visibility 0s linear 600ms",
        }}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid md:grid-cols-3 gap-6 pt-6 items-stretch">
            {morePlayers.map((p) => (
              <PlayerCard key={p.name} p={p} lazy={lazy} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
