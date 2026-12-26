/**
 * 하단 플로팅 버튼
 * 한 줄: [ ▶ 실황영상보기 ] [ 홈페이지·인스타·유튜브 pill ] [ 💬 카카오톡 상담 ]
 * 히어로 섹션(100vh) 지나면 나타남
 * Design: Midnight Jazz Lounge — Deep Navy (#0A1628) + Gold (#C9A96E) 테마
 */
import { useState, useEffect } from "react";
import { MessageCircle, Play, Globe } from "lucide-react";
import { useLiveGlow, LiveGlowLayer } from "@/components/LiveGlow";

// 네이버 블로그 아이콘 (SVG)
const NaverBlogIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24">
    <path
      d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z"
      fill="none"
      stroke="rgba(91,188,180,0.8)"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z"
      fill="currentColor"
    />
  </svg>
);

// 유튜브 아이콘 (SVG)
const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
      fill="none"
      stroke="rgba(255,80,80,0.85)"
      strokeWidth="0.8"
      strokeLinejoin="round"
    />
    <path
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
      fill="currentColor"
    />
  </svg>
);

// 인스타그램 아이콘
const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="ig-grad-float" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="5%" stopColor="#fdf497" />
        <stop offset="45%" stopColor="#fd5949" />
        <stop offset="60%" stopColor="#d6249f" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="6" ry="6" fill="url(#ig-grad-float)" />
    <rect x="7" y="7" width="10" height="10" rx="3" ry="3" fill="none" stroke="white" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="2.5" fill="none" stroke="white" strokeWidth="1.5" />
    <circle cx="16.5" cy="7.5" r="0.8" fill="white" />
  </svg>
);

// INUSMUSIC SNS 링크
const snsLinks = [
  {
    label: "홈페이지",
    href: "http://inusmusic.com/",
    icon: Globe,
    isLucide: true,
  },
  {
    label: "인스타그램",
    href: "https://www.instagram.com/inusmusic/",
    icon: InstagramIcon,
    isLucide: false,
  },
  {
    label: "유튜브",
    href: "https://www.youtube.com/channel/UC1zF6ZTCwMxzK9fEqI9ESLA",
    icon: YoutubeIcon,
    isLucide: false,
  },
];

export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);
  const live = useLiveGlow(visible);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setVisible(window.scrollY > heroHeight * 1.0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      data-bottom-bar
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 pointer-events-none ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      {/* 배경 그라데이션 — 페이지 하단 콘텐츠와 자연스럽게 분리 */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 to-transparent pointer-events-none" />

      {/* 한 줄: 영상보기 | SNS 아이콘 | 카톡상담 - 가운데 정렬 */}
      <div className="relative flex justify-center items-stretch px-4 pb-5 pt-3 gap-0">

        {/* 왼쪽: 실황영상보기 (재생목록 바로 연결) */}
        <a
          href="https://www.youtube.com/playlist?list=PL1QdKg932DWLkqIf_-IO0qwHaWp2z7pd1"
          target="_blank"
          rel="noopener noreferrer"
          className={`relative ${visible ? 'pointer-events-auto' : 'pointer-events-none'} flex items-center gap-2 px-2.5 min-[480px]:px-5 py-3 bg-[#0A1628] border border-[rgba(240,239,233,0.10)] border-r-0 text-[#F0EFE9]/80 hover:text-[#F0EFE9] hover:bg-[#122240] hover:border-[#5BBCB4]/70 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.25)]  group shrink-0`}
          style={{ borderRadius: '4px 0 0 4px' }}
          onPointerEnter={live.dismiss}
          onClick={live.dismiss}
        >
          {live.on && <LiveGlowLayer rgb="201,169,110" />}
          <Play className="max-[479px]:hidden w-3.5 h-3.5 text-[#5BBCB4] transition-transform duration-300 flex-shrink-0 group-hover:scale-110" strokeWidth={2} />
          <span className="b4 whitespace-nowrap">
            실황영상보기
          </span>
        </a>

        {/* 가운데: SNS 아이콘 */}
        <div className={`${visible ? 'pointer-events-auto' : 'pointer-events-none'} flex items-center bg-[#0A1628] border border-[rgba(240,239,233,0.10)] shadow-[0_8px_24px_rgba(0,0,0,0.25)]  shrink-0`}>
          {snsLinks.map((sns, i) => (
            <a
              key={sns.label}
              href={sns.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={sns.label}
              className={`flex items-center justify-center w-8 min-[480px]:w-10 h-full text-[#5BBCB4]/85 hover:text-[#5BBCB4] hover:bg-[#122240] transition-all duration-200 active:scale-95 ${
                i < snsLinks.length - 1 ? "border-r border-[rgba(240,239,233,0.10)]" : ""
              }`}
            >
              {sns.isLucide
                ? <sns.icon className="w-[13px] h-[13px]" strokeWidth={1.5} />
                : <sns.icon />
              }
            </a>
          ))}
        </div>

        {/* 오른쪽: 카카오톡 상담 — Gold 강조 */}
        <a
          href="https://pf.kakao.com/_wxovaM/chat"
          target="_blank"
          rel="noopener noreferrer"
          className={`${visible ? 'pointer-events-auto' : 'pointer-events-none'} flex items-center gap-2 px-2.5 min-[480px]:px-5 py-3 bg-[#5BBCB4]  hover:bg-[#5BBCB4]/85 border border-[#5BBCB4] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.25)]  group shrink-0 font-medium text-[#0D0E12]`}
          style={{ borderRadius: '0 4px 4px 0' }}
        >
          <MessageCircle className="max-[479px]:hidden w-3.5 h-3.5 group-hover:scale-110 transition-transform duration-300 flex-shrink-0" strokeWidth={2} />
          <span className="b4 whitespace-nowrap">
            카카오톡 상담
          </span>
        </a>

      </div>
    </div>
  );
}
