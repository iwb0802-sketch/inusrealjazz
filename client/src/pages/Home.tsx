/**
 * INUSMUSIC - 웨딩 재즈 라이브 연주 랜딩페이지
 * Design: Midnight Jazz Lounge — Art Deco + Premium Jazz Club Mood
 * Colors: Deep Navy (#0A1628) + Warm Gold (#C9A96E) + Mint (#5BBCB4) accent
 * Typography: Noto Serif KR (제목) + Pretendard (본문) + Cormorant Garamond (영문·숫자)
 */

import BeyondPerformance from "@/components/brand/BeyondPerformance";
import { useEffect, useRef, useState } from "react";
import InusCardPopup from "@/components/InusCardPopup";
import FloatingButtons from "@/components/FloatingButtons";
import QuickNav from "@/components/QuickNav";
import HeroProof from "@/components/brand/HeroProof";
import ServiceCrossNav from "@/components/brand/ServiceCrossNav";

import { PriceNotice, PriceDelta } from "@/components/brand/PriceUpdate";
import HotelPackage from "@/components/brand/HotelPackage";
import { JAZZ_UPDATE, byKey } from "@/data/priceUpdate";
import { JAZZ, won } from "@/data/priceTable";
import { usePhase, pick } from "@/lib/pricePhase";
import VenueVideoGallery, { type VenueVideo, type VenueVideoTheme } from "@/components/VenueVideoGallery";
import BrandLogo from "@/components/brand/BrandLogo";
import { NB } from "@/components/NB";
const PU_JAZZ = { accent: "#C9A96E", text: "#FFFFFF", sub: "rgba(240,239,233,0.70)", serif: "var(--font-display-en)" };
const jazzNext = (k: string) => byKey(JAZZ_UPDATE, k)!;

// ===== Asset URLs =====
const HERO_IMG = '/images/jazz/hero-jazz.webp';
const INSTRUMENTS_IMG = '/images/jazz/jazz-live-piano.webp';
const ABSTRACT_IMG = '/images/jazz/jazz-abstract-gold.webp';

const REVIEWS = [
  '/images/reviews/review-1.webp',
  '/images/reviews/review-2.webp',
  '/images/reviews/review-3.webp',
  '/images/reviews/review-4.webp',
  '/images/reviews/review-5.webp',
  '/images/reviews/review-6.webp',
];

// 서비스 드롭다운 항목
const SERVICE_ITEMS = [
  { label: '메인홈페이지', url: 'https://www.inusmusic.com/' },
  { label: '결혼식사회', url: 'https://inusmc.co.kr' },
  { label: '클래식연주', url: 'https://www.inusclassic.kr/' },
  { label: '뮤지컬웨딩', url: 'https://inusmw.kr/' },
  { label: '축가', url: 'https://inusmusic.kr/' },
  { label: '모바일청첩장', url: 'https://inuscard.com' },
  { label: '음원편집', url: 'https://www.inusmusic.com/audio', badge: 'NEW' },
  { label: '식전영상제작', url: 'https://www.inusmusic.com/prewedding-video', badge: 'NEW' },
  { label: '완성패키지', url: 'https://www.inusmusic.com/package' },
];

// ===== Hooks =====
function useIntersectionObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in-section, .stagger-children').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

// ===== Accordion Component =====
function Accordion({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="art-deco-frame bg-[#1A2332]/50 rounded-lg overflow-hidden">
      <button
        className="w-full text-left p-6 flex items-center justify-between"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-4">
          <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#5BBCB4]/10 flex items-center justify-center">
            {icon}
          </span>
          <span className="t6 text-[#F0EFE9]">{title}</span>
        </div>
        <svg
          className={`w-5 h-5 text-[#5BBCB4] transition-transform duration-300 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`accordion-content ${open ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  );
}

// ===== QnA Accordion =====
function QnaItem({ question, children }: { question: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="art-deco-frame bg-[#1A2332]/50 rounded-lg overflow-hidden">
      <button
        className="w-full text-left p-6 flex items-center justify-between"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-4">
          <span className="t7 flex-shrink-0 w-10 h-10 rounded-full bg-[#5BBCB4]/10 flex items-center justify-center text-[#5BBCB4]">Q</span>
          <span className="t6 text-[#F0EFE9]">{question}</span>
        </div>
        <svg
          className={`w-5 h-5 text-[#5BBCB4] transition-transform duration-300 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`accordion-content ${open ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  );
}

const venueVideos: VenueVideo[] = [
  { id: "XAN4ESU8sIc", orientation: "landscape", venue: "그랜드 하얏트 서울", scene: "피로연", ensemble: "재즈 4중주 + 싱어", song: "\u201CL-O-V-E\u201D" },
  { id: "rSFJDF6mflc", orientation: "portrait", venue: "노보텔 호텔", scene: "부모님 입장", ensemble: "재즈 4중주", song: "\u201CWave\u201D" },
  { id: "uoECPC4tqFo", orientation: "landscape", venue: "보넬리가든", scene: "식전연주", ensemble: "재즈 3중주", song: "\u201CQuando Quando Quando\u201D" },
  { id: "Wm9hDZaBgtU", orientation: "portrait", venue: "가든 W 스튜디오", scene: "야외웨딩 신랑 입장", ensemble: "재즈 3중주 + 보컬", song: "\u201CCan\u2019t Take My Eyes Off You\u201D" },
  { id: "c0mbcKRVFuo", orientation: "landscape", venue: "리버사이드 호텔", scene: "신부 입장", ensemble: "재즈 4중주", song: "\u201CSomeday My Prince Will Come\u201D" },
  { id: "eyzLh_HgJkg", orientation: "portrait", venue: "몬드리안 서울 이태원", scene: "행진", ensemble: "재즈 3중주", song: "\u201CIl Mondo\u201D" },
];

const venueTheme: VenueVideoTheme = {
  accent: "#C9A96E",
  text: "#F0EFE9",
  muted: "rgba(240,239,233,0.70)",
  cardBg: "rgba(26,35,50,0.6)",
  border: "rgba(240,239,233,0.10)",
  borderHover: "rgba(91,188,180,0.50)",
  serif: "var(--font-display-en)",
  radius: "0.5rem",
  tint: "rgba(10,22,40,0.6)",
};

// ===== Main Component =====
/* 실적 숫자: 숫자 / 한글 단위 / 기호(+, %) 분리 표기 */
function StatText({ value }: { value: string }) {
  const m = value.match(/^([\d.,]+)([가-힣]*)([+%]*)$/);
  if (!m) return <>{value}</>;
  return (
    <>
      {m[1]}
      {m[2] && <span className="stat-unit">{m[2]}</span>}
      {m[3] && <span className="stat-sym">{m[3]}</span>}
    </>
  );
}

export default function Home() {
  const phase = usePhase();
  const JP = (k: string) => won(pick(JAZZ[k], phase));
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [floatingVisible, setFloatingVisible] = useState(false);
    const [videoFabOpen, setVideoFabOpen] = useState(false);
  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const reviewScrollRef = useRef<HTMLDivElement>(null);
  const serviceDropdownRef = useRef<HTMLDivElement>(null);

  useIntersectionObserver();

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setHeaderScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hero intersection for floating buttons
  useEffect(() => {
    if (!heroRef.current) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        setFloatingVisible(!entry.isIntersecting);
      });
    }, { threshold: 0.3 });
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Review auto-slide
  useEffect(() => {
    const reviewScroll = reviewScrollRef.current;
    if (!reviewScroll) return;
    const SLIDE_INTERVAL = 4000;
    const SLIDE_AMOUNT = 340;
    let paused = false;

    const interval = setInterval(() => {
      if (paused) return;
      const maxScroll = reviewScroll.scrollWidth - reviewScroll.clientWidth;
      if (reviewScroll.scrollLeft >= maxScroll - 10) {
        reviewScroll.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        reviewScroll.scrollBy({ left: SLIDE_AMOUNT, behavior: 'smooth' });
      }
    }, SLIDE_INTERVAL);

    const pause = () => { paused = true; };
    const resume = () => { paused = false; };
    reviewScroll.addEventListener('mouseenter', pause);
    reviewScroll.addEventListener('mouseleave', resume);
    reviewScroll.addEventListener('touchstart', pause, { passive: true });
    reviewScroll.addEventListener('touchend', () => setTimeout(resume, 2000));

    return () => clearInterval(interval);
  }, []);

  // 비디오 FAB 외부 클릭 시 닫기
  useEffect(() => {
    if (!videoFabOpen) return;
    const handler = () => setVideoFabOpen(false);
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [videoFabOpen]);

  // 서비스 드롭다운 외부 클릭 시 닫기
  useEffect(() => {
    if (!serviceDropdownOpen) return;
    const handler = (e: MouseEvent) => {
      if (serviceDropdownRef.current && !serviceDropdownRef.current.contains(e.target as Node)) {
        setServiceDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [serviceDropdownOpen]);

  // Smooth scroll
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <div className="svc-page min-h-screen bg-[#0A1628] text-[#F0EFE9]">

      {/* 팝업 */}
      <InusCardPopup />

      {/* ============ HEADER / NAV ============ */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        id="main-header"
        style={{
          background: headerScrolled ? 'rgba(10, 22, 40, 0.95)' : 'transparent',
          backdropFilter: headerScrolled ? 'blur(10px)' : 'none',
          boxShadow: headerScrolled ? '0 1px 0 rgba(240,239,233,0.10)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2" onClick={(e) => { e.preventDefault(); scrollTo('#hero'); }}>
            <BrandLogo service="Jazz Wedding" hideServiceOnMobile onPhoto />
          </a>

          {/* 데스크탑 네비게이션 */}
          <nav className="hidden md:flex items-center gap-6">
            {[
              { label: '소개', href: '#jazz-info' },
              { label: '영상', href: '#videos' },
              { label: '후기', href: '#reviews' },
              { label: '견적', href: '#pricing' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="b3 text-[#F0EFE9]/85 hover:text-[#5BBCB4] transition-colors duration-300"
                onClick={(e) => { e.preventDefault(); scrollTo(item.href); }}
              >
                {item.label}
              </a>
            ))}

            {/* 서비스 드롭다운 */}
            <div className="relative" ref={serviceDropdownRef}>
              <button
                className="b3 flex items-center gap-1 text-[#F0EFE9]/85 hover:text-[#5BBCB4] transition-colors duration-300"
                onClick={() => setServiceDropdownOpen(!serviceDropdownOpen)}
              >
                서비스
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${serviceDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {serviceDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-44 rounded-lg overflow-hidden  border border-[rgba(240,239,233,0.10)] z-50"
                  style={{ background: 'rgba(10, 22, 40, 0.97)', backdropFilter: 'none' }}
                >
                  {SERVICE_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="b3 flex items-center gap-2 px-4 py-3 text-[#F0EFE9]/85 hover:text-[#5BBCB4] hover:bg-[#5BBCB4]/10 transition-all duration-200"
                      onClick={() => setServiceDropdownOpen(false)}
                    >
                      <span className="w-1 h-1 rounded-full bg-[#C9A96E]/50 flex-shrink-0" />
                      {item.label}
                      {item.badge && (
                        <span className="t8 ml-auto text-[#0A1628] bg-[#7ECEC1] px-1.5 py-0.5 rounded-full">{item.badge}</span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* 모바일 햄버거 버튼 */}
          <button
            id="menu-toggle"
            className={`relative w-11 h-11 flex flex-col items-center justify-center gap-1.5 z-[60] rounded-full border border-[rgba(240,239,233,0.10)] bg-[#1A2332]/30  menu-btn-pulse ${menuOpen ? 'menu-open' : ''}`}
            aria-label="메뉴"
            onClick={() => { const next = !menuOpen; setMenuOpen(next); window.dispatchEvent(new CustomEvent("mainNavToggle", { detail: { open: next } })); }}
          >
            <span className="menu-bar w-6 h-[2px] bg-[#F0EFE9] transition-all duration-500 origin-center" />
            <span className="menu-bar w-4 h-[2px] bg-[#F0EFE9] transition-all duration-500 origin-center" />
            <span className="menu-bar w-6 h-[2px] bg-[#F0EFE9] transition-all duration-500 origin-center" />
          </button>
        </div>
      </header>

      {/* ============ FULLSCREEN MENU OVERLAY ============ */}
      <div
        id="menu-overlay"
        className={`fixed inset-0 z-[55] transition-opacity duration-700 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-[#0A1628]/97 " />
        <button
          id="menu-close"
          className="absolute top-6 right-6 z-20 w-12 h-12 flex items-center justify-center group cursor-pointer"
          aria-label="메뉴 닫기"
          onClick={() => { setMenuOpen(false); window.dispatchEvent(new CustomEvent("mainNavToggle", { detail: { open: false } })); }}
        >
          <span className="absolute w-8 h-[2px] bg-[#F0EFE9] rotate-45 transition-all duration-300 group-hover:bg-[#5BBCB4] group-hover:w-9" />
          <span className="absolute w-8 h-[2px] bg-[#F0EFE9] -rotate-45 transition-all duration-300 group-hover:bg-[#5BBCB4] group-hover:w-9" />
        </button>
        <div className="relative z-10 h-full overflow-y-auto">
        <div className="min-h-full flex flex-col items-center justify-center py-20 px-4">
          <nav className="flex flex-col items-center gap-1">
            {[
              { label: '메인', href: '#hero' },
              { label: '소개', href: '#jazz-info' },
              { label: '영상', href: '#videos' },
              { label: '후기', href: '#reviews' },
              { label: '견적', href: '#pricing' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="b3 menu-item text-[#F0EFE9]/85 hover:text-[#5BBCB4] transition-all duration-500 py-2"
                data-text={item.label}
                onClick={(e) => { e.preventDefault(); scrollTo(item.href); }}
              >
                <span className="menu-item-text">{item.label}</span>
              </a>
            ))}

            {/* 서비스 드롭다운 */}
            <div className="flex flex-col items-center">
              <button
                className="b3 menu-item text-[#F0EFE9]/85 hover:text-[#5BBCB4] transition-all duration-500 py-2 flex items-center gap-3"
                onClick={() => setMobileServiceOpen(!mobileServiceOpen)}
              >
                <span className="menu-item-text">서비스</span>
                <svg
                  className={`w-6 h-6 md:w-8 md:h-8 transition-transform duration-300 text-[#5BBCB4]/60 ${mobileServiceOpen ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileServiceOpen && (
                <div className="flex flex-col items-center gap-0.5 pb-2">
                  {SERVICE_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="b3 flex items-center gap-2 text-[#F0EFE9]/85 hover:text-[#5BBCB4] transition-colors duration-300 py-1"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                      {item.badge && (
                        <span className="t8 text-[#0A1628] bg-[#7ECEC1] px-1.5 py-0.5 rounded-full">{item.badge}</span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>
          <div className="gold-line w-20 mt-8 mb-6" />
          <a href="https://pf.kakao.com/_wxovaM/chat" target="_blank" rel="noopener" className="b2 text-[#5BBCB4]/60 hover:text-[#5BBCB4] transition-colors duration-300">
            KAKAO TALK CONSULTATION
          </a>
        </div>
        </div>
      </div>

      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="hero" ref={heroRef}>
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Jazz Wedding" className="w-full h-full object-cover object-[center_30%] sm:object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/70 via-[#0A1628]/50 to-[#0A1628]" />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 65% 50% at 50% 52%, rgba(10,22,40,0.62) 0%, rgba(10,22,40,0.3) 62%, transparent 100%)" }} />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="gold-line w-24 mx-auto mb-8" />
          <p className="lbl text-[#C9A96E] mb-4">Premium Jazz Wedding</p>
          <h1 className="t1 text-[#F0EFE9] mb-6 break-keep" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6), 0 4px 20px rgba(0,0,0,0.4)' }}>
            <span className="text-[#5BBCB4]">재즈</span>가 흐르면<br />
            결혼식이 근사해집니다.
          </h1>
          <p className="t5 text-[#F0EFE9]/85 max-w-2xl mx-auto mb-10" style={{ textShadow: "0 1px 10px rgba(0,0,0,0.6)" }}>
            식전 연주부터 행진까지, <br className="sm:hidden" />
            자연스럽게 흐르는 음악으로<br />
            하객의 몰입도를 끌어올리는 <br className="sm:hidden" />
            프리미엄 재즈 라이브 연주
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://pf.kakao.com/_wxovaM/chat" target="_blank" rel="noopener" className="b1 bg-[#5BBCB4] hover:bg-[#5BBCB4]/85  px-8 py-3.5 rounded transition-all duration-300 text-[#0D0E12]">
              카카오톡 상담
            </a>
            <a href="#about" className="b1 border border-[rgba(240,239,233,0.10)] hover:border-[#5BBCB4] text-[#5BBCB4] px-8 py-3.5 rounded transition-all duration-300" onClick={(e) => { e.preventDefault(); scrollTo('#about'); }}>
              자세한 내용보기
            </a>
          </div>
          <HeroProof pricingHref="#pricing" className="mt-8" />
          <div className="gold-line w-24 mx-auto mt-8" />
        </div>
        <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer" onClick={(e) => { e.preventDefault(); scrollTo('#about'); }}>
          <span className="t7 text-[#5BBCB4]/50">SCROLL</span>
          <svg className="w-4 h-4 text-[#5BBCB4]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
        </a>
      </section>

      {/* ============ 1. 이너스 연혁 ============ */}
      <section className="py-20 md:py-28 relative" id="about">
        <div className="max-w-5xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-16">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Since 2015</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">10년의 경험,<br />40,000쌍의 예식</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 stagger-children">
            {[
              { num: '2015', label: '설립연도' },
              { num: '10년+', label: '웨딩 진행 경험' },
              { num: '5,000+', label: '누적 후기' },
              { num: '40,000쌍+', label: '진행 실적' },
            ].map((item) => (
              <div key={item.label} className="art-deco-frame p-4 md:p-6 text-center bg-[#1A2332]/50 rounded">
                <p className="stat stat--jz text-[#C9A96E] mb-2"><StatText value={item.num} /></p>
                <p className="stat-lbl text-[#F0EFE9]/65">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3. 재즈 설명 ============ */}
      <section className="py-20 md:py-28 relative" id="jazz-info">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in-section">
              <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Jazz Performance</p>
              <h2 className="t2 text-[#F0EFE9] mb-6">
                식순마다 다른 곡과 템포로<br />
                <span className="text-[#5BBCB4]">이어지는 라이브 연주</span>
              </h2>
              <p className="t7 text-[#F0EFE9]/65 mb-8">
                <span className="block">화촉점화에는 보사노바, 신랑 입장에는 스윙처럼</span>
                <span className="block">식순마다 어울리는 곡을 골라</span>
                <span className="block">예식의 흐름을 음악으로 이어 갑니다.</span>
                <span className="block mt-2">2015년부터 4만 쌍 이상의 예식을 진행한 경험으로</span>
                <span className="block">홀의 규모와 분위기에 맞춰 연주합니다.</span>
              </p>
              <div className="space-y-3 stagger-children">
                {[
                  '외국인 연주자 구성 가능',
                  '명문 음대 출신 & 현역 연주자 구성',
                  '학생 연주자 없이 검증된 인원 운영',
                  '예식 주간 사전 체크 + 당일 리허설 진행',
                  '공간과 분위기에 맞춘 맞춤 연주 제안',
                  '피아노 조율 마스터 교육과정 수료 인력 보유',
                  '1부 클래식 / 2부 재즈 등 유연한 구성 가능',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="text-[#5BBCB4] mt-0.5">✓</span>
                    <span className="t7 text-[#F0EFE9]/70">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="fade-in-section">
              <div className="art-deco-frame rounded-lg overflow-hidden">
                <img src={INSTRUMENTS_IMG} width={800} height={1000} alt="웨딩 현장에서 연주하는 이너스뮤직 재즈 피아노 연주자" className="w-full aspect-[4/5] object-cover object-[50%_50%]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4. 강점 + 추천 + 시스템 (통합) ============ */}
      <section className="py-20 md:py-28 bg-[#1A2332]/30 relative">
        <div className="max-w-5xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-12">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Why INUS MUSIC</p>
            <h2 className="t2 text-[#F0EFE9] mb-3 whitespace-nowrap">이너스뮤직의 기준</h2>
            <p className="t7 text-[#F0EFE9]/65 mt-5 max-w-xl mx-auto">
              호텔과 하우스 웨딩처럼 <span className="text-[#5BBCB4]">공간의 분위기</span>를 중요하게 생각하는 예식에 어울리는 연주입니다.
            </p>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            <div className="art-deco-frame p-8 bg-[#1A2332]/60 rounded gold-glow transition-all duration-500">
              <div className="w-14 h-14 rounded-full bg-[#5BBCB4]/10 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-[#5BBCB4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <h3 className="t3 text-[#F0EFE9] mb-3">오디션으로 선별한<br className="md:hidden" /> 현역 연주자</h3>
              <p className="t7 text-[#F0EFE9]/65">공연과 재즈클럽에서 활동 중인 현역 연주자로 팀을 구성하고, 예식 분위기에 맞는 편성과 선곡을 제안합니다.</p>
            </div>
            <div className="art-deco-frame p-8 bg-[#1A2332]/60 rounded gold-glow transition-all duration-500">
              <div className="w-14 h-14 rounded-full bg-[#5BBCB4]/10 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-[#5BBCB4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="t3 text-[#F0EFE9] mb-3">예식 당일까지<br className="md:hidden" /> 이어지는 관리</h3>
              <p className="t7 text-[#F0EFE9]/65">예식 주간 사전 확인부터 당일 이중 체크, 예비 인력 대기까지 진행 전 과정을 관리합니다.</p>
            </div>
            <div className="art-deco-frame p-8 bg-[#1A2332]/60 rounded gold-glow transition-all duration-500">
              <div className="w-14 h-14 rounded-full bg-[#5BBCB4]/10 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-[#5BBCB4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
              </div>
              <h3 className="t3 text-[#F0EFE9] mb-3">4만 쌍의 경험으로<br className="md:hidden" /> 제안하는 구성</h3>
              <p className="t7 text-[#F0EFE9]/65">2015년부터 4만 쌍 이상의 예식을 진행하며 쌓은 경험으로, 예식 규모와 예산에 맞는 편성을 안내합니다.</p>
            </div>
          </div>
          <div className="mt-12 art-deco-frame p-6 md:p-8 bg-[#1A2332]/60 rounded fade-in-section">
            <p className="t3 text-center text-[#F0EFE9] mb-2">
              예식 당일의 변수까지 <span className="text-[#5BBCB4]">시스템</span>으로 대비합니다
            </p>
            <p className="t7 text-center text-[#F0EFE9]/65 mb-7">당일 진행이 걱정되지 않도록 세 단계로 확인합니다.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { title: '전속 계약 진행', sub: 'No-show 걱정 없음' },
                { title: '이중 체크', sub: '예식 2시간 전 / 1시간 전' },
                { title: '예비 연주자 대기', sub: '만일의 상황 대비' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 justify-center sm:justify-start">
                  <span className="t7 text-[#5BBCB4] mt-0.5">✓</span>
                  <div>
                    <p className="t7 text-[#F0EFE9]">{item.title}</p>
                    <p className="t7 text-[#F0EFE9]/65 mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 5. 완성형 웨딩 패키지 ============ */}
      <section className="py-20 md:py-28 bg-[#1A2332]/30">
        <div className="max-w-5xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-14">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Complete Package</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">완성형 웨딩 패키지</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="art-deco-frame p-10 md:p-14 bg-[#1A2332]/60 rounded text-center">
              <div className="w-14 h-14 rounded-full bg-[#5BBCB4]/10 flex items-center justify-center mb-6 mx-auto">
                <svg className="w-7 h-7 text-[#5BBCB4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
              </div>
              <p className="t6 text-[#F0EFE9]/85 mb-2">
                사회 · 축가 · 연주 · 뮤지컬웨딩을<br />한 팀이 함께 준비합니다.
              </p>
              <div className="gold-line w-12 mx-auto my-6" />
              <p className="t6 text-[#F0EFE9] mb-2">
                각 식순이 자연스럽게 이어지도록<br />예식 전체의 흐름을 세심하게 설계합니다.
              </p>
              <div className="mb-8" />
              <a href="https://www.inusmusic.com/package" target="_blank" rel="noopener" className="b1 inline-block bg-[#5BBCB4] hover:bg-[#5BBCB4]/85  px-8 py-3 rounded transition-all duration-300 text-[#0D0E12]">
                완성형 패키지 자세히 보기
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 6. 연주 영상 ============ */}
      <section className="py-20 md:py-28" id="videos">
        <div className="max-w-5xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-14">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Performance Video</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">재즈 연주 영상</h2>
            <p className="t7 text-[#F0EFE9]/65 mt-3">실제 예식에서 진행된 재즈 라이브 연주를 확인해 보세요.</p>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <VenueVideoGallery videos={venueVideos} theme={venueTheme} gridClassName="stagger-children" cardClassName="art-deco-frame" />
        </div>
      </section>

      {/* ============ 7. 후기 ============ */}
      <section className="py-20 md:py-28 bg-[#1A2332]/30" id="reviews">
        <div className="max-w-6xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-14">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Real Reviews</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">실제 고객 후기</h2>
            <p className="t7 text-[#F0EFE9]/65 mt-3">재즈 연주로 예식을 진행한 고객들이 남긴 후기입니다.</p>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="relative">
            <div className="review-scroll flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory" id="review-scroll" ref={reviewScrollRef}>
              {REVIEWS.map((src, i) => (
                <div key={i} className="flex-shrink-0 w-72 md:w-80 snap-center">
                  <div className="art-deco-frame rounded-lg overflow-hidden bg-[#1A2332]/60 gold-glow transition-all duration-500">
                    <img src={src} alt={`재즈 연주 후기 ${i + 1}`} className="w-full h-auto" loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => reviewScrollRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-10 h-10 rounded-full bg-[#1A2332]/80 border border-[rgba(240,239,233,0.10)] items-center justify-center text-[#5BBCB4] hover:bg-[#5BBCB4]/15 transition-all duration-300 hidden md:flex"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button
              onClick={() => reviewScrollRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-10 h-10 rounded-full bg-[#1A2332]/80 border border-[rgba(240,239,233,0.10)] items-center justify-center text-[#5BBCB4] hover:bg-[#5BBCB4]/15 transition-all duration-300 hidden md:flex"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
          <div className="text-center mt-8">
            <a href="http://musicin.godohosting.com/bbs/board.php?bo_table=forum" target="_blank" rel="noopener" className="b1 inline-block border border-[rgba(240,239,233,0.10)] hover:border-[#5BBCB4] text-[#5BBCB4] px-8 py-3 rounded transition-all duration-300">
              실제 고객 후기 전체보기
            </a>
          </div>
        </div>
      </section>

      {/* ============ 8. 재즈 진행 안내 ============ */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-16">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Process</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">재즈 연주 진행 안내</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="hidden md:grid md:grid-cols-5 gap-4 stagger-children">
            {[
              { num: '01', title: '상담', desc: '편성과 금액 안내' },
              { num: '02', title: '계약', desc: '일정 확정과 계약' },
              { num: '03', title: '선곡', desc: '곡 리스트 확정과 선곡 상담' },
              { num: '04', title: '최종 확인', desc: '예식 4~5일 전 안심전화로 곡과 진행 확인' },
              { num: '05', title: '예식 진행', desc: '예식 50분 전 도착, 리허설 후 연주' },
            ].map((s) => (
              <div key={s.num} className="art-deco-frame p-5 text-center bg-[#1A2332]/50 rounded">
                <p className="t3 en text-[#C9A96E] mb-2">{s.num}</p>
                <p className="t7 text-[#F0EFE9] mb-1">{s.title}</p>
                <p className="t7 text-[#F0EFE9]/65"><NB>{s.desc}</NB></p>
              </div>
            ))}
          </div>
          <div className="md:hidden stagger-children">
            <div className="grid grid-cols-3 gap-3 mb-3">
              {[
                { num: '01', title: '상담', desc: '편성과 금액 안내' },
                { num: '02', title: '계약', desc: '일정 확정과 계약' },
                { num: '03', title: '선곡', desc: '곡 리스트 확정과 선곡 상담' },
              ].map((s) => (
                <div key={s.num} className="art-deco-frame p-3 min-[400px]:p-4 text-center bg-[#1A2332]/50 rounded">
                  <p className="t3 en text-[#C9A96E] mb-1">{s.num}</p>
                  <p className="t8 text-[#F0EFE9] mb-0.5">{s.title}</p>
                  <p className="t7 text-[#F0EFE9]/65"><NB>{s.desc}</NB></p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-[66%] max-[399px]:max-w-full mx-auto">
              {[
                { num: '04', title: '최종 확인', desc: '예식 4~5일 전 안심전화로 곡과 진행 확인' },
                { num: '05', title: '예식 진행', desc: '예식 50분 전 도착, 리허설 후 연주' },
              ].map((s) => (
                <div key={s.num} className="art-deco-frame p-3 min-[400px]:p-4 text-center bg-[#1A2332]/50 rounded">
                  <p className="t3 en text-[#C9A96E] mb-1">{s.num}</p>
                  <p className="t8 text-[#F0EFE9] mb-0.5">{s.title}</p>
                  <p className="t7 text-[#F0EFE9]/65"><NB>{s.desc}</NB></p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 9. 재즈 악기 구성 안내 ============ */}
      <section className="py-20 md:py-28 bg-[#1A2332]/30">
        <div className="max-w-5xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-14">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Ensemble</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">재즈 악기 구성 안내</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {[
              { title: '재즈 3중주', sub: 'Trio', instruments: '재즈피아노 · 콘트라베이스 · 드럼' },
              { title: '재즈 4중주', sub: 'Quartet', instruments: '재즈피아노 · 콘트라베이스 · 드럼 · 색소폰' },
              { title: '재즈 5중주', sub: 'Quintet', instruments: '재즈 피아노 · 콘트라베이스 · 드럼 · 색소폰 2대' },
              { title: '외국인 연주자 구성', sub: 'Foreign Musician', instruments: '재즈 3중주부터 1~2인 추가 가능 (추가 금액 발생)' },
              { title: '재즈팀 + 재즈싱어', sub: 'Jazz Vocal', instruments: '연주팀 + 재즈 보컬리스트' },
            ].map((s) => (
              <div key={s.title} className="art-deco-frame p-6 bg-[#1A2332]/60 rounded gold-glow transition-all duration-500">
                <div className="mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#5BBCB4]"><path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
                </div>
                <h3 className="t3 en text-[#F0EFE9]">{s.title}</h3>
                <p className="t8 caps text-[#F0EFE9]/65 uppercase mb-3">{s.sub}</p>
                <p className="t7 text-[#F0EFE9]/65">{s.instruments}</p>
              </div>
            ))}
          </div>

          {/* 맞춤 앙상블 구성 안내 */}
          <div className="mt-10 md:mt-12 art-deco-frame bg-[#1A2332]/60 rounded px-6 py-9 md:px-12 md:py-12">
            <div className="text-center">
              <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Custom Ensemble</p>
              <h3 className="t3 text-[#F0EFE9] mb-4 break-keep">두 분의 예식에 맞춘 앙상블</h3>
              <p className="t6 text-[#F0EFE9]/85 break-keep">
                정해진 편성에 머물지 않고,<br className="sm:hidden" /> 두 분이 그리는 예식의 분위기에 맞춰<br className="hidden sm:block" /> 다양한 앙상블을 구성할 수 있습니다.
              </p>
              <div className="gold-line w-12 mx-auto mt-7 mb-8" />
            </div>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
              {[
                { no: '01', label: 'Custom', text: '고객의 취향과 예식 분위기에 따라 악기 구성을 커스텀할 수 있습니다.' },
                { no: '02', label: 'Add-on', text: '트럼펫 및 비브라폰 연주자를 추가할 수 있습니다.' },
                { no: '03', label: 'Consulting', text: '예식의 분위기와 음악적 취향에 맞는 최적의 악기 조합은 상담 시 안내해 드립니다.' },
              ].map((c) => (
                <div key={c.no} className="text-center md:px-2">
                  <p className="t8 caps text-[#C9A96E]/70 uppercase mb-2">{c.no} · {c.label}</p>
                  <p className="t7 text-[#F0EFE9]/70 break-keep">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 10. 재즈 곡 리스트 ============ */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-14">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Song List</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">재즈 곡 리스트</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="space-y-4">
            <Accordion title="재즈 곡 리스트" icon={<svg className="w-5 h-5 text-[#5BBCB4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>}>
              <div className="px-4 pb-6 overflow-x-auto">
                <table className="t6 w-full min-w-[46rem] md:min-w-0 text-left">
                  <thead>
                    <tr className="border-b border-[rgba(240,239,233,0.10)]">
                      <th className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">식순</th>
                      <th className="py-3 px-3 text-[#F0EFE9] font-medium">재즈연주곡</th>
                      <th className="py-3 px-3 text-[#F0EFE9] font-medium">영화음악</th>
                      <th className="py-3 px-3 text-[#F0EFE9] font-medium">가요/팝송</th>
                      <th className="py-3 px-3 text-[#5BBCB4] font-medium">애니/드라마OST</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#F0EFE9]/60">
                    <tr className="border-b border-[rgba(240,239,233,0.10)]"><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">화촉점화</td><td className="t7 py-3 px-3">Lucky Southern, Meditation, Desafinado, Blue Bossa, Autumn Leaves, Wave</td><td className="t7 py-3 px-3"><NB>I Will(러브어페어), I Will Wait For You(쉘부르의 우산), 하울의 움직이는 성</NB></td><td className="t7 py-3 px-3">You Are The Sunshine Of My Life, 가을이 오면, 청혼, Je Te Veux, Love Me Tender</td><td className="t7 py-3 px-3"><NB>꽃날(황진이OST), 봄날 벚꽃 그리고 너, 봄바람</NB></td></tr>
                    <tr className="border-b border-[rgba(240,239,233,0.10)]"><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">신랑입장</td><td className="t7 py-3 px-3">Take Five, Mo Better Blues, Wave, Blue Bossa</td><td className="t7 py-3 px-3"><NB>Raiders March(인디아나존스), Departure(굿럭), He's a Pirate(캐리비안해적)</NB></td><td className="t7 py-3 px-3">Mai Piu, My Way, Can't Take My Eyes Off You, Viva La Vida</td><td className="t7 py-3 px-3">Take Five, Flying</td></tr>
                    <tr className="border-b border-[rgba(240,239,233,0.10)]"><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">신부입장</td><td className="t7 py-3 px-3"><NB>Loving You(Kenny G), A Child Is Born, Alice In Wonderland</NB></td><td className="t7 py-3 px-3"><NB>She(노팅힐), All I Ask Of You(오페라의 유령), Bridal Waltz</NB></td><td className="t7 py-3 px-3"><NB>Beauty And The Beast, The Rose, A Whole New World(알라딘)</NB></td><td className="t7 py-3 px-3">Someday My Prince Will Come, Can't Help Falling In Love, Isn't She Lovely</td></tr>
                    <tr className="border-b border-[rgba(240,239,233,0.10)]"><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">내빈인사</td><td className="t7 py-3 px-3">Misty, When I Fall In Love, Someday My Prince Will Come</td><td className="t7 py-3 px-3"><NB>The Whole Nine Yards(냉정과 열정사이), I Will(러브어페어)</NB></td><td className="t7 py-3 px-3"><NB>사랑의 서약, 감사(김동률), Open Arms, Perhaps Love</NB></td><td className="t7 py-3 px-3"><NB>또 다시(센과 치히로), When You Wish Upon A Star, Over The Rainbow, Moon River</NB></td></tr>
                    <tr><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">행진</td><td className="t7 py-3 px-3">Feel So Good, All Of Me, Cheek To Cheek, Let There Be Love</td><td className="t7 py-3 px-3"><NB>Departure(굿럭), A Lover's Concerto(접속), Another Day Of Sun(라라랜드)</NB></td><td className="t7 py-3 px-3"><NB>Isn't She Lovely, Je T'aime, LOVE(나탈리콜), 축혼행진곡(재즈ver.)</NB></td><td className="t7 py-3 px-3">Let There Be Love, Dream A Little Dream Of Me</td></tr>
                  </tbody>
                </table>
              </div>
            </Accordion>
            <Accordion title="재즈팀 + 재즈싱어" icon={<svg className="w-5 h-5 text-[#5BBCB4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>}>
              <div className="px-4 pb-6">
                <div className="art-deco-frame p-4 bg-[#1A2332]/40 rounded mb-4">
                  <p className="t7 text-[#F0EFE9]/65">화촉점화·신랑 입장·신부 입장·행진을 노래로 진행하며, 원하시면 축가도 함께합니다.</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="t6 w-full min-w-[32rem] md:min-w-0 text-left">
                    <thead>
                      <tr className="border-b border-[rgba(240,239,233,0.10)]">
                        <th className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">식순</th>
                        <th className="py-3 px-3 text-[#F0EFE9] font-medium">재즈연주곡</th>
                        <th className="py-3 px-3 text-[#F0EFE9] font-medium">가요/팝송</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#F0EFE9]/60">
                      <tr className="border-b border-[rgba(240,239,233,0.10)]"><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">화촉점화</td><td className="t7 py-3 px-3">At Last, Fly Me To The Moon, Autumn Leaves</td><td className="t7 py-3 px-3">가을이 오면, 청혼, Love Me Tender</td></tr>
                      <tr className="border-b border-[rgba(240,239,233,0.10)]"><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">신랑입장</td><td className="t7 py-3 px-3">Feeling Good, All Of Me, L-O-V-E</td><td className="t7 py-3 px-3">My Way, Can't Take My Eyes Off You</td></tr>
                      <tr className="border-b border-[rgba(240,239,233,0.10)]"><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">신부입장</td><td className="t7 py-3 px-3">The Way You Look Tonight, My Funny Valentine</td><td className="t7 py-3 px-3">Beauty And The Beast, A Whole New World</td></tr>
                      <tr className="border-b border-[rgba(240,239,233,0.10)]"><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">축가</td><td className="t7 py-3 px-3">What A Wonderful World, Dream A Little Dream Of Me</td><td className="t7 py-3 px-3">사랑의 서약, Perhaps Love</td></tr>
                      <tr><td className="py-3 px-3 text-[#F0EFE9] font-medium whitespace-nowrap">행진</td><td className="t7 py-3 px-3">Cheek To Cheek, Let There Be Love</td><td className="t7 py-3 px-3"><NB>Isn't She Lovely, 축혼행진곡(재즈ver.)</NB></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </Accordion>
          </div>
          <div className="mt-8 max-w-2xl mx-auto art-deco-frame p-6 bg-[#1A2332]/40 rounded text-center fade-in-section">
            <p className="t7 text-[#F0EFE9]/65">
              <span className="text-[#5BBCB4] font-medium">곡 리스트에 없는 곡</span>도 <span className="text-[#5BBCB4] font-medium">악보가 있다면 연주할 수 있습니다.</span>
              <span className="block">예약 후 신청해 주세요.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ============ 11. 연주 순서 ============ */}
      <section className="py-20 md:py-28 bg-[#1A2332]/30">
        <div className="max-w-4xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-14">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Performance Order</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">연주 순서</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <Accordion title="전체 연주 순서 보기" icon={<svg className="w-5 h-5 text-[#5BBCB4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>}>
            <div className="px-4 pb-6">
              {[
                { num: '1', title: '식전 연주', desc: '예식 15분 전부터 클래식 소품곡, 영화음악OST, 팝송, 재즈 등 조용하고 잔잔한 분위기 연출' },
                { num: '2', title: '화촉점화', desc: '양가 어머니의 촛불점화 시 잔잔한 곡 연주' },
                { num: '3', title: '신랑입장', desc: '신랑입장에 맞는 웅장한 곡 연주' },
                { num: '4', title: '신부입장', desc: '신부입장에 맞는 선율이 아름다운 곡 연주' },
                { num: '5', title: '예물교환', desc: '피아노 독주로 잔잔한 곡 연주' },
                { num: '6', title: '축가 & 축주', desc: '축가반주 서비스(반주 가능한 곡에 한함), 축하연주 서비스(신청자에 한함)' },
                { num: '7', title: '양가부모님 & 내빈인사', desc: '피아노 독주로 잔잔한 곡 연주' },
                { num: '8', title: '행진', desc: '행진에 맞는 웅장한 곡 연주' },
                { num: '9', title: '식후곡', desc: '분위기 정돈을 위해 1곡 연주' },
                { num: '10', title: '피로연연주', desc: (
                  <span className="block break-keep">
                    <span className="flex items-start gap-1.5"><span aria-hidden="true">·</span><span>사진 촬영 종료 후부터<br className="sm:hidden" /> 내빈 인사 전까지 연주 <br className="sm:hidden" /><span className="whitespace-nowrap text-[#C9A96E]/90">(1인당 50,000원 추가)</span></span></span>
                    <span className="flex items-start gap-1.5 mt-1"><span aria-hidden="true">·</span><span>내빈 인사까지 연장 시 <br className="sm:hidden" /><span className="whitespace-nowrap text-[#C9A96E]/90">1인당 30,000원 추가</span></span></span>
                  </span>
                ) },
              ].map((s) => (
                <div key={s.num} className="flex gap-4 md:gap-6 py-4 border-b border-[rgba(240,239,233,0.10)] hover:bg-[#1A2332]/30 transition-colors px-2 rounded">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#5BBCB4]/10 border border-[rgba(240,239,233,0.10)] flex items-center justify-center">
                    <span className="t7 text-[#C9A96E]">{s.num}</span>
                  </div>
                  <div>
                    <h4 className="t4 text-[#F0EFE9] mb-1">{s.title}</h4>
                    <p className="t7 text-[#F0EFE9]/65"><NB>{s.desc}</NB></p>
                  </div>
                </div>
              ))}
            </div>
          </Accordion>
        </div>
      </section>

      {/* ============ 12-13. 연주자 프로필 ============ */}
      <section className="py-20 md:py-28" id="profiles">
        <div className="max-w-6xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-10">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Our Musicians</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">재즈 연주자 프로필</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="flex flex-col items-center justify-center gap-1 mb-14">
            <p className="stat stat--n1 text-[#C9A96E]">100<span className="stat-unit">명</span><span className="stat-sym">+</span></p>
            <p className="t7 text-[#F0EFE9]/65">검증된 재즈 연주자 풀 보유 · 예식에 맞는 최적의 편성으로 배정</p>
            <p className="t7 text-[#F0EFE9]/65 max-w-2xl mx-auto text-center break-keep mt-4">
              <span className="inline-block whitespace-nowrap">모든 연주는 현역 전문 연주자가 담당하며,</span>{' '}
              <span className="inline-block whitespace-nowrap">학생 연주자는 배정하지 않습니다.</span>{' '}
              <span className="inline-block whitespace-nowrap">요청하시는 고객께는 예식 주간에</span>{' '}
              <span className="inline-block whitespace-nowrap">실제 배정된 연주자의 프로필을 제공해 드립니다.</span>
            </p>
            <p className="t7 text-[#F0EFE9]/65 max-w-2xl mx-auto text-center break-keep mt-5">
              <span className="inline-block whitespace-nowrap">대표 연주자 모두 8년 이상의 웨딩·행사 연주 경력을 바탕으로</span>{' '}
              <span className="inline-block whitespace-nowrap">예식의 흐름을 섬세하게 이해하고,</span>{' '}
              <span className="inline-block whitespace-nowrap">다양한 현장 상황에 능숙하게 대응합니다.</span>
            </p>
          </div>
          <p className="lbl text-center text-[#F0EFE9]/65 uppercase mb-4">Representative Members</p>
          <div className="art-deco-frame p-8 md:p-10 bg-[#1A2332]/50 rounded-lg mb-10">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 w-20 h-20 rounded-full border-2 border-[rgba(240,239,233,0.10)] overflow-hidden">
                <img src="/images/artists/jung-wooyeon.webp" alt="정우연" className="w-full h-full object-cover" style={{ filter: 'grayscale(100%) contrast(1.05) brightness(1.3)' }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="t3 en text-[#F0EFE9]">Jeong, Woo-Yeon</h3>
                  <span className="t8 bg-[#5BBCB4]/10 text-[#C9A96E] px-2 py-0.5 rounded">재즈팀장</span>
                </div>
                <p className="t7 text-[#F0EFE9]/65 mb-4">정우연</p>
                <div className="t7 grid md:grid-cols-2 gap-x-6 gap-y-1 text-[#F0EFE9]/65">
                  <p>· 웨딩·행사 연주 경력 8년 이상</p>
                  <p>· 백제예술대학 실용음악과 졸업</p>
                  <p>· Piano Skills Certificate 1 Grade 소지</p>
                  <p>· 대전 Pops Orchestra 협연</p>
                  <p>· 재즈페스티벌 자라섬 Off Band 연주</p>
                  <p>· 2014년 자라섬 재즈콩쿠르 본선진출</p>
                  <p>· 크라우스마파이 세미나 Trio 초청연주</p>
                  <p>· 다수 재즈클럽 트리오/쿼텟/퀸텟 연주</p>
                  <p>· JJK Trio 1집 Live at Club JAZ 발매</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 stagger-children">
            {[
              { img: '/images/artists/nam-seungyeon.webp', bright: 1.4, name: 'Nam, Seung-Yeon', nameKo: '남승연 · 재즈피아노', career: ['웨딩·행사 연주 경력 8년 이상', '동아방송대 실용음악과 졸업', '인천 펜타포트 음악축제 세션 참여', '국악 퓨전 공연 피아노 세션', '선데이재즈브런치 피아노 연주자', '재즈밴드 활동 및 재즈클럽 공연 다수'] },
              { img: '/images/artists/kim-hyunbae.webp', bright: 0.85, name: 'Kim, Hyun-Bae', nameKo: '김현배 · 콘트라베이스', career: ['웨딩·행사 연주 경력 8년 이상', '재능대 재즈음악과 재즈 베이스 전공', '모스틀리 팝스 오케스트라 세션', '제천국제음악영화제 준우승/관객투표상', '일본 Kanazawa Jazz Street 초청 공연', '미국대사관 독립기념일 행사 초청'] },
              { img: '/images/artists/joo-hyojin.webp', bright: 0.7, name: 'Joo, Hyo-Jin', nameKo: '주효진 · 드러머', career: ['웨딩·행사 연주 경력 8년 이상', '숭실대 콘서바토리 실용음악과 졸업', '용산구청장 표창장 수상', '평택 미군기지 캠프 험프리스 공연', '재즈밴드 New Traditional Ensemble', '부기우기, 숨길 등 재즈클럽 연주 다수'] },
            ].map((p) => (
              <div key={p.name} className="art-deco-frame p-6 bg-[#1A2332]/50 rounded gold-glow transition-all duration-500">
                <div className="w-14 h-14 rounded-full border border-[rgba(240,239,233,0.10)] overflow-hidden mb-4 mx-auto">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover" style={{ filter: `grayscale(100%) contrast(1.05) brightness(${p.bright})` }} />
                </div>
                <div className="text-center mb-4">
                  <h3 className="t3 en text-[#F0EFE9]">{p.name}</h3>
                  <p className="t7 text-[#F0EFE9]/65">{p.nameKo}</p>
                </div>
                <div className="t7 space-y-1 text-[#F0EFE9]/65">
                  {p.career.map((c) => <p key={c}>· {c}</p>)}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 art-deco-frame p-6 bg-[#1A2332]/30 rounded flex flex-col md:flex-row items-center justify-center gap-3 text-center">
            <p className="t3 en text-[#C9A96E]">+96<span className="t7 text-[#F0EFE9]/65 ml-1">명</span></p>
            <p className="t7 text-[#F0EFE9]/65">피아노 · 베이스 · 드럼 · 보컬 등 검증된 연주자들이 예식 스타일에 맞춰 함께합니다</p>
          </div>
        </div>
      </section>

      {/* ============ 악기까지 살피는 전문성 · PREMIUM PIANO CARE (클래식과 동일하게 가격 안내 바로 앞) ============ */}
      <section id="expertise" className="py-20 md:py-28 overflow-hidden bg-[#1A2332]/30 scroll-mt-24">
        <div className="container">
          <BeyondPerformance variant="jazz" accent="#C9A96E" revealClass="fade-in-section" />
        </div>
      </section>

      {/* ============ 14-15. 가격 안내 ============ */}
      <section className="py-20 md:py-28 relative overflow-hidden" id="pricing">
        <div className="absolute inset-0">
          <img src={ABSTRACT_IMG} alt="배경" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-[#0A1628]/90" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-14">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Pricing</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">본식 연주 금액안내</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="mb-14"><PriceNotice {...PU_JAZZ} /></div>
          <div className="hidden md:grid md:grid-cols-5 gap-4 mb-10 stagger-children">
            {[
              { key: 'solo', name: 'Piano Solo', price: JP('solo') },
              { key: 'duo', name: 'Duo (2중주)', price: JP('duo') },
              { key: 'trio', name: 'Trio (3중주)', price: JP('trio') },
              { key: 'quartet', name: 'Quartet (4중주)', price: JP('quartet') },
              { key: 'quintet', name: 'Quintet (5중주)', price: JP('quintet') },
            ].map((p) => (
              <div key={p.name} className="price-highlight p-5 rounded text-center flex flex-col gold-glow transition-all duration-500">
                <p className="t7 text-[#C9A96E] mb-2 whitespace-nowrap">{p.name.split(' (')[0]}{p.name.includes(' (') && <span className="t7 block text-[#F0EFE9]/65 mt-0.5">{p.name.split(' (')[1].replace(')', '')}</span>}</p>
                <p className="n2 text-[#F0EFE9]">{p.price}<span className="text-[#F0EFE9]/65"><span className="won">원</span></span></p>
                <PriceDelta {...PU_JAZZ} now={jazzNext(p.key).now} next={jazzNext(p.key).next} />
              </div>
            ))}
          </div>
          <div className="md:hidden mb-10 stagger-children">
            <div className="grid grid-cols-3 gap-3 mb-3">
              {[
                { key: 'solo', name: 'Piano Solo', price: JP('solo') },
                { key: 'duo', name: 'Duo (2중주)', price: JP('duo') },
                { key: 'trio', name: 'Trio (3중주)', price: JP('trio') },
              ].map((p) => (
                <div key={p.name} className="price-highlight px-2 py-4 rounded text-center flex flex-col">
                  <p className="t8 text-[#C9A96E] mb-1 whitespace-nowrap">{p.name.split(' (')[0]}{p.name.includes(' (') && <span className="t7 block text-[#F0EFE9]/65 mt-0.5">{p.name.split(' (')[1].replace(')', '')}</span>}</p>
                  <p className="n3 text-[#F0EFE9] whitespace-nowrap">{p.price}<span className="text-[#F0EFE9]/65">원</span></p>
                  <PriceDelta {...PU_JAZZ} compact now={jazzNext(p.key).now} next={jazzNext(p.key).next} />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-[66%] max-[399px]:max-w-full mx-auto">
              {[
                { key: 'quartet', name: 'Quartet (4중주)', price: JP('quartet') },
                { key: 'quintet', name: 'Quintet (5중주)', price: JP('quintet') },
              ].map((p) => (
                <div key={p.name} className="price-highlight px-2 py-4 rounded text-center flex flex-col">
                  <p className="t8 text-[#C9A96E] mb-1 whitespace-nowrap">{p.name.split(' (')[0]}{p.name.includes(' (') && <span className="t7 block text-[#F0EFE9]/65 mt-0.5">{p.name.split(' (')[1].replace(')', '')}</span>}</p>
                  <p className="n3 text-[#F0EFE9] whitespace-nowrap">{p.price}<span className="text-[#F0EFE9]/65">원</span></p>
                  <PriceDelta {...PU_JAZZ} compact now={jazzNext(p.key).now} next={jazzNext(p.key).next} />
                </div>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-24 md:mb-28">
            <div className="art-deco-frame p-6 bg-[#1A2332]/50 rounded md:col-span-2">
              <h4 className="t3 text-[#F0EFE9] mb-4 md:mb-6">Jazz Vocal (재즈 싱어)</h4>
              <div className="md:grid md:grid-cols-2 md:gap-x-0">
              <div className="md:pr-8">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="t7 text-[#F0EFE9]/65 break-keep">본식 5곡 구성</p>
                  <p className="n3 text-[#C9A96E] whitespace-nowrap">{JP("vocal")}<span className="text-[#F0EFE9]/65">원</span></p>
                </div>
                <p className="t7 text-[#F0EFE9]/65 mt-1 break-keep">화촉점화/신랑입장/신부입장/축가 서비스/행진</p>
                <PriceDelta {...PU_JAZZ} variant="line" className="mt-3 pt-3 border-t border-[rgba(240,239,233,0.10)]" now={jazzNext("vocal").now} next={jazzNext("vocal").next} />
              </div>
              <div className="mt-5 pt-5 border-t border-[rgba(240,239,233,0.10)] md:mt-0 md:pt-0 md:border-t-0 md:border-l md:pl-8">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="t7 text-[#F0EFE9]/65 break-keep">2부 피로연 추가 <span className="t7 text-[#F0EFE9]/65">(5~6곡 구성)</span></p>
                  <p className="n3 text-[#C9A96E] whitespace-nowrap">+{JP("receptionVocal")}<span className="text-[#F0EFE9]/65">원</span></p>
                </div>
                <p className="t7 text-[#F0EFE9]/65 mt-1 break-keep">식사 및 리셉션 분위기에 맞춘 라이브 진행</p>
                <PriceDelta {...PU_JAZZ} variant="line" className="mt-3 pt-3 border-t border-[rgba(240,239,233,0.10)]" now={jazzNext("reception").now} next={jazzNext("reception").next} />
              </div>
              </div>
            </div>
          </div>
          <div className="mb-24 md:mb-28">
            <HotelPackage accent="#C9A96E" text="#F0EFE9" sub="rgba(240,239,233,0.70)" revealClass="fade-in-section" />
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="art-deco-frame p-6 bg-[#1A2332]/50 rounded md:col-span-2">
              <h4 className="t3 en text-[#F0EFE9] mb-3">Foreign Musician Option</h4>
              <p className="n3 text-[#F0EFE9]/65">외국인 연주자 1인 추가 <span className="text-[#C9A96E] font-semibold">+50,000원</span></p>
              <p className="t7 text-[#F0EFE9]/65 mt-1">최대 1~2인까지 추가 가능 (재즈 3중주부터)</p>
            </div>
          </div>
          <div className="art-deco-frame p-6 md:p-8 bg-[#1A2332]/50 rounded mb-10">
            <h4 className="t3 en text-[#F0EFE9] mb-1">Additional Instrument Option</h4>
            <p className="t7 text-[#F0EFE9]/65 mb-5 break-keep">기존 연주 구성에 연주자를 추가할 경우의 추가 금액입니다.</p>
            <div className="t7 grid grid-cols-[1.25fr_1fr_1fr] gap-x-3 pb-3 border-b border-[rgba(240,239,233,0.10)] text-[#5BBCB4]">
              <span>추가 악기</span>
              <span className="text-right">본식 추가 금액</span>
              <span className="text-right">2부 추가 진행 시</span>
            </div>
            {[
              { name: '트럼펫 연주자 1인', main: '+300,000', second: '+100,000' },
              { name: '비브라폰 연주자 1인', main: '+400,000', second: '+150,000' },
            ].map((r, i) => (
              <div key={r.name} className={`grid grid-cols-[1.25fr_1fr_1fr] gap-x-3 items-center py-4 ${i === 0 ? 'border-b border-[rgba(240,239,233,0.10)]' : ''}`}>
                <span className="t7 text-[#F0EFE9]/80 break-keep">{r.name}</span>
                <span className="n3 text-right text-[#F0EFE9] whitespace-nowrap">{r.main}<span className="text-[#F0EFE9]/65">원</span></span>
                <span className="n3 text-right text-[#C9A96E] whitespace-nowrap">{r.second}<span className="text-[#F0EFE9]/65">원</span></span>
              </div>
            ))}
            <p className="t7 text-[#F0EFE9]/65 mt-4 pt-4 border-t border-[rgba(240,239,233,0.10)] text-center break-keep">
              두 분의 취향과 예식 분위기에 맞는<br className="sm:hidden" /> 최적의 악기 구성은 상담을 통해<br className="sm:hidden" /> 안내해 드립니다.
            </p>
          </div>
          <div className="text-center mb-10">
            <div className="gold-line-thick w-24 mx-auto mb-8" />
            <h3 className="t3 text-[#F0EFE9] mb-4">피로연 연주 금액안내</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="art-deco-frame p-6 bg-[#1A2332]/50 rounded text-center">
              <p className="t7 text-[#F0EFE9]/65 mb-2">2부 피로연 연주 요청 시</p>
              <p className="n3 text-[#C9A96E]">1인당 50,000<span className="text-[#F0EFE9]/65">원</span></p>
              <p className="t7 text-[#F0EFE9]/65 mt-1">추가</p>
            </div>
            <div className="art-deco-frame p-6 bg-[#1A2332]/50 rounded text-center">
              <p className="t7 text-[#F0EFE9]/65 mb-2">기본 연주 범위</p>
              <p className="t7 text-[#F0EFE9]/70">사진 촬영 종료 후부터<br />내빈 인사 전까지</p>
            </div>
            <div className="art-deco-frame p-6 bg-[#1A2332]/50 rounded text-center">
              <p className="t7 text-[#F0EFE9]/65 mb-2">연장 진행 시</p>
              <p className="n3 text-[#C9A96E]">1인당 30,000<span className="text-[#F0EFE9]/65">원</span></p>
              <p className="t7 text-[#F0EFE9]/65 mt-2">내빈인사까지 연주 진행을<br />원하실 경우 추가</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 18. 퀵 메뉴 ============ */}
      <section className="py-16 md:py-20" id="contact">
        <div className="max-w-3xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-10">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Quick Menu</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">바로가기</h2>
            <div className="gold-line w-16 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto stagger-children">
            {[
              { label: '실제 영상 확인', desc: '실제 예식 재즈 연주 영상', url: 'https://www.youtube.com/playlist?list=PL1QdKg932DWLkqIf_-IO0qwHaWp2z7pd1' },
              { label: '이너스 예식 일정', desc: '진행 중인 예식 일정 확인', url: 'https://www.inusmc.co.kr/weekend-performance' },
              { label: '카카오톡 상담', desc: '가장 빠른 상담 · 견적 문의', url: 'https://pf.kakao.com/_wxovaM/chat' },
            ].map((m, i) => (
              <a key={m.label} href={m.url} target="_blank" rel="noopener" className={`art-deco-frame flex items-center gap-4 px-6 py-6 bg-[#1A2332]/50 rounded gold-glow transition-all duration-500 hover:bg-[#1A2332]/80 group ${i === 2 ? 'sm:col-span-2 sm:justify-center' : ''}`}>
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#5BBCB4]/10 flex items-center justify-center text-[#5BBCB4] group-hover:bg-[#5BBCB4]/15 transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </div>
                <div className="text-left">
                  <p className="t6 text-[#F0EFE9] group-hover:text-[#5BBCB4] transition-colors duration-300">{m.label}</p>
                  <p className="t7 text-[#F0EFE9]/65 mt-1">{m.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Q&A ============ */}
      <section className="py-20 md:py-28 bg-[#1A2332]/30" id="qna">
        <div className="max-w-4xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-14">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Q & A</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">자주 묻는 질문</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="space-y-4">
            <QnaItem question="예식 당일 펑크가 걱정돼요.">
              <div className="px-6 pb-6">
                <div className="flex items-start gap-4">
                  <span className="t7 flex-shrink-0 w-10 h-10 rounded-full bg-[#5BBCB4]/20 flex items-center justify-center text-[#5BBCB4]">A</span>
                  <div>
                    <p className="t7 text-[#F0EFE9] mb-3">예식 당일까지 세 단계로 확인합니다.</p>
                    <div className="t7 space-y-2 text-[#F0EFE9]/65 mb-4">
                      <p className="flex items-start gap-2"><span className="text-[#C9A96E]">◆</span> 예식 당일 2시간 전, 연주자 준비 상태 1차 체크</p>
                      <p className="flex items-start gap-2"><span className="text-[#C9A96E]">◆</span> 예식 1시간 전, 현장 도착 여부 2차 확인</p>
                      <p className="flex items-start gap-2"><span className="text-[#C9A96E]">◆</span> 만일의 상황 대비, 예비 연주자 대기</p>
                    </div>
                    <p className="t7 text-[#F0EFE9]/65 mb-4">또한 모든 연주자는 업체와 전속 계약 체결 후 진행되며, 사전 관리 시스템을 통해 철저히 관리됩니다.</p>
                    <div className="bg-[#1A2332]/60 rounded p-4 text-center">
                      <p className="t7 text-[#F0EFE9]/65 mb-1">그 결과, 지금까지</p>
                      <p className="t3 en text-[#C9A96E]">0<span className="t3">%</span></p>
                      <p className="t7 text-[#F0EFE9]/65">NO-SHOW — 펑크율 0% 유지</p>
                    </div>
                  </div>
                </div>
              </div>
            </QnaItem>
            <QnaItem question="연주자들은 학생인가요?">
              <div className="px-6 pb-6">
                <div className="flex items-start gap-4">
                  <span className="t7 flex-shrink-0 w-10 h-10 rounded-full bg-[#5BBCB4]/20 flex items-center justify-center text-[#5BBCB4]">A</span>
                  <div>
                    <p className="t7 text-[#F0EFE9] mb-3">아닙니다.</p>
                    <div className="t7 space-y-2 text-[#F0EFE9]/65 mb-4">
                      <p className="flex items-start gap-2"><span className="text-[#C9A96E] flex-shrink-0">✓</span><span>명문 실용음대 출신 연주자들로 구성</span></p>
                      <p className="flex items-start gap-2"><span className="text-[#C9A96E] flex-shrink-0">✓</span><span>공연과 재즈클럽에서 활동 중인 현역 연주자만 선별</span></p>
                      <p className="flex items-start gap-2"><span className="text-[#C9A96E] flex-shrink-0">✓</span><span>학생 연주자는 배정하지 않으며, 내부 기준과 오디션을 통과한 연주자만 배정</span></p>
                    </div>
                    <p className="t7 text-[#F0EFE9]/65 mb-4">또한 <span className="text-[#5BBCB4] font-medium">100명 이상</span>의 연주자 풀을 보유하고 있어 예식 일정에 맞춰 안정적인 진행이 가능합니다.</p>
                    <div className="t7 space-y-2 text-[#F0EFE9]/65 mb-4">
                      <p className="flex items-start gap-2"><span className="text-[#C9A96E] flex-shrink-0">✓</span><span>요청하시면 실제 배정된 연주자의 <span className="inline-block whitespace-nowrap">프로필(학력 및 주요 경력)을</span> 확인하실 수 있습니다.</span></p>
                      <p className="flex items-start gap-2"><span className="text-[#C9A96E] flex-shrink-0">✓</span><span>연주자 배정은 늦어도 예식 주 화요일까지 완료되며, 요청하신 프로필은 예식 주 화요일부터 목요일 사이에 전달해 드립니다.</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </QnaItem>
          </div>
        </div>
      </section>

      {/* ============ 이벤트 ============ */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 fade-in-section">
          <div className="text-center mb-14">
            <p className="lbl lbl-mb text-[#C9A96E] uppercase mb-3">Special Event</p>
            <h2 className="t2 text-[#F0EFE9] mb-4">후기 참여 혜택</h2>
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="art-deco-frame p-8 bg-[#1A2332]/60 rounded">
              <div className="flex items-center gap-3 mb-4">
                <span className="t3 en text-[#C9A96E]">01</span>
                <h3 className="t4 text-[#F0EFE9]">숨고 리뷰 이벤트 참여 혜택</h3>
              </div>
              <ul className="t7 space-y-2 text-[#F0EFE9]/65">
                <li className="flex items-start gap-2"><span className="text-[#5BBCB4] mt-0.5">✓</span><span>숨고 리뷰 작성 시 <span className="text-[#5BBCB4] font-medium">2만원 할인</span> 혜택</span></li>
                <li className="flex items-start gap-2"><span className="text-[#5BBCB4] mt-0.5">✓</span><span>결혼 준비에 꼭 필요한 <span className="text-[#5BBCB4] font-medium">웨딩 준비 체크리스트</span> 제공</span></li>
              </ul>
            </div>
            <div className="art-deco-frame p-8 bg-[#1A2332]/60 rounded">
              <div className="flex items-center gap-3 mb-4">
                <span className="t3 en text-[#C9A96E]">02</span>
                <h3 className="t4 text-[#F0EFE9]">블로그 후기 참여 혜택</h3>
              </div>
              <p className="t7 text-[#F0EFE9]/65">블로그 후기 작성 시 <span className="text-[#5BBCB4] font-medium">추가 혜택</span>을 제공합니다.</p>
              <a href="https://blog.naver.com/inusmusics/220652958346" target="_blank" rel="noopener" className="t8 inline-block mt-4 border border-[rgba(240,239,233,0.10)] hover:border-[#5BBCB4] text-[#5BBCB4] px-5 py-2 rounded transition-all duration-300">
                자세히 알아보기
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceCrossNav current="jazz" background="#0A1628" />

      {/* ============ FOOTER ============ */}
      <footer className="py-12 border-t border-[rgba(240,239,233,0.10)]">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="font-display text-[#C9A96E] text-xl font-bold tracking-wider mb-3">INUS MUSIC</p>
          <p className="t7 text-[#F0EFE9]/65 uppercase mb-6">Premium Jazz Wedding Live</p>
          <div className="gold-line w-12 mx-auto mb-6" />
          <div className="t7 text-[#F0EFE9]/65 space-y-1 mb-6">
            <p>대표자: 신유진 &nbsp;|&nbsp; 사업자번호: 299-90-00178</p>
            <p>사무실 주소: 서울 광진구 자양로 165 4층</p>
            <p>TEL: <a href="tel:02-423-2772" className="hover:text-[#5BBCB4] transition-colors duration-300">02-423-2772</a></p>
          </div>
          <p className="t7 text-[#F0EFE9]/65">© 2015-2026 INUS MUSIC. All rights reserved.</p>
        </div>
      </footer>

            {/* ============ Floating Buttons (하단 바) ============ */}
      <FloatingButtons />

      {/* ============ Side QuickNav (오른쪽 사이드 메뉴) ============ */}
      <QuickNav />

    </div>
  );
}
