"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────
   TESTIMONIAL DATA
───────────────────────────────────── */
const REVIEWS = [
  {
    id: 1,
    name: "Sophia Marchetti",
    handle: "@sophiamarchetti",
    location: "Milan, Italy",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80",
    hotel: "Le Grand Palais",
    city: "Paris",
    hotelImg: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=75",
    rating: 5,
    date: "March 2025",
    tag: "Luxury Stay",
    review:
      "Haven made the whole trip effortless. From booking to check-out, every detail was handled beautifully. The hotel was even better in person — that rooftop view over Paris at sunrise is something I'll carry for years.",
  },
  {
    id: 2,
    name: "James Okafor",
    handle: "@jamesokafor",
    location: "Lagos, Nigeria",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    hotel: "Burj Al Views",
    city: "Dubai",
    hotelImg: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=75",
    rating: 5,
    date: "January 2025",
    tag: "Business Travel",
    review:
      "I travel for work every month and Haven is the only platform I trust. The verified listings mean no surprises — what you see is genuinely what you get. The Dubai property was flawless.",
  },
  {
    id: 3,
    name: "Yuki Tanaka",
    handle: "@yukitanaka",
    location: "Osaka, Japan",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
    hotel: "Ubud Jungle Villas",
    city: "Bali",
    hotelImg: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=75",
    rating: 5,
    date: "February 2025",
    tag: "Honeymoon",
    review:
      "We booked our honeymoon through Haven and it was absolutely magical. The Bali villa was surrounded by jungle — no noise, no crowds, just peace. The concierge arranged everything down to the sunset dinner.",
  },
  {
    id: 4,
    name: "Carlos Reyes",
    handle: "@carlosreyes",
    location: "Mexico City, Mexico",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
    hotel: "Manhattan Loft Hotel",
    city: "New York",
    hotelImg: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=75",
    rating: 4,
    date: "April 2025",
    tag: "City Break",
    review:
      "New York in 3 days — Haven had me covered. Great filtering, honest reviews, and the instant confirmation meant I could plan everything in under an hour. The Manhattan Loft was perfect for exploring on foot.",
  },
  {
    id: 5,
    name: "Amina Hassan",
    handle: "@aminahassan",
    location: "Cairo, Egypt",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
    hotel: "Santorini Cliffside",
    city: "Santorini",
    hotelImg: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&q=75",
    rating: 5,
    date: "May 2025",
    tag: "Solo Travel",
    review:
      "Travelling solo as a woman, I need to trust where I stay. Haven's verification badges and detailed safety info gave me real peace of mind. Santorini was a dream — I've already planned my next trip.",
  },
  {
    id: 6,
    name: "Lena Müller",
    handle: "@lenamuller",
    location: "Berlin, Germany",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80",
    hotel: "Maldives Over-Water",
    city: "Maldives",
    hotelImg: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=400&q=75",
    rating: 5,
    date: "June 2025",
    tag: "Anniversary",
    review:
      "The over-water bungalow in the Maldives was worth every cent. Waking up to the ocean literally beneath your feet — Haven's photos don't exaggerate, they actually undersell it. Booking took 5 minutes.",
  },
];

/* ─── Icons ─── */
const StarIcon = ({ filled, half }) => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0"
    fill={filled ? "#78B800" : "none"}
    stroke="#78B800" strokeWidth="1.6">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
  </svg>
);
const QuoteIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 opacity-20" aria-hidden>
    <path d="M10 28c0-6.627 5.373-12 12-12v4c-4.418 0-8 3.582-8 8v8H6V28h4zM30 28c0-6.627 5.373-12 12-12v4c-4.418 0-8 3.582-8 8v8H26V28h4z" fill="#78B800"/>
  </svg>
);
const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3 h-3">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const ChevronIcon = ({ dir }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-5 h-5">
    {dir === "left"
      ? <polyline points="15,18 9,12 15,6"/>
      : <polyline points="9,18 15,12 9,6"/>
    }
  </svg>
);
const VerifiedIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="#78B800">
    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" fill="none" stroke="#78B800" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ─── Tag colours ─── */
const TAG_STYLE = {
  "Luxury Stay":    "bg-[#78B800]/15 text-[#78B800] border-[#78B800]/25",
  "Business Travel":"bg-blue-500/15 text-blue-300 border-blue-400/25",
  "Honeymoon":      "bg-pink-500/15 text-pink-300 border-pink-400/25",
  "City Break":     "bg-orange-500/15 text-orange-300 border-orange-400/25",
  "Solo Travel":    "bg-purple-500/15 text-purple-300 border-purple-400/25",
  "Anniversary":    "bg-rose-500/15 text-rose-300 border-rose-400/25",
};

/* ─── Single Review Card ─── */
function ReviewCard({ review, active, index, total }) {
  const diff = ((index - active) % total + total) % total;
  const revDiff = total - diff;
  const dist = Math.min(diff, revDiff);

  const isCenter = dist === 0;
  const isNext   = dist === 1;

  if (dist > 1) return null;

  const scale   = isCenter ? 1 : 0.86;
  const opacity = isCenter ? 1 : 0.45;
  const zIndex  = isCenter ? 30 : 10;
  const blur    = isCenter ? "blur(0px)" : "blur(2px)";

  return (
    <div
      className="absolute top-1/2 left-1/2 w-[340px] sm:w-[400px] md:w-[460px] lg:w-[500px]"
      style={{
        transform: `translate(-50%, -50%) translateX(${
          diff === 1 || (diff > total / 2 && revDiff === 1)
            ? diff === 1 ? "calc(50% + 40px)" : "calc(-50% - 40px)"
            : diff <= total / 2 ? "calc(50% + 40px)" : "calc(-50% - 40px)"
        }) scale(${scale})`,
        opacity,
        zIndex,
        filter: blur,
        transition: "all 0.65s cubic-bezier(.4,0,.2,1)",
      }}
    >
      <div className={`bg-[#242425] border rounded-3xl overflow-hidden transition-all duration-500 ${
        isCenter ? "border-[#78B800]/20 shadow-[0_24px_80px_rgba(0,0,0,0.6),0_0_30px_rgba(120,184,0,0.08)]" : "border-white/5"
      }`}>

        {/* Hotel photo strip */}
        <div className="relative h-40 overflow-hidden">
          <img src={review.hotelImg} alt={review.hotel} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#242425]/10 to-[#242425]" />

          {/* Tag pill */}
          <div className="absolute top-4 left-4">
            <span className={`text-[9px] font-black tracking-[0.28em] uppercase px-3 py-1.5 rounded-full border backdrop-blur-sm ${TAG_STYLE[review.tag] ?? "bg-white/10 text-white border-white/15"}`}>
              {review.tag}
            </span>
          </div>

          {/* Hotel name overlay */}
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
            <div>
              <p className="text-white/40 text-[9px] tracking-[0.22em] uppercase font-semibold flex items-center gap-1">
                <MapPinIcon />{review.city}
              </p>
              <h4 className="font-display text-lg font-bold text-white leading-tight">{review.hotel}</h4>
            </div>
            {/* Stars top-right */}
            <div className="flex items-center gap-0.5">
              {[...Array(review.rating)].map((_, i) => <StarIcon key={i} filled />)}
            </div>
          </div>
        </div>

        {/* Review body */}
        <div className="p-6">
          {/* Quote + text */}
          <div className="relative mb-5">
            <div className="absolute -top-2 -left-1"><QuoteIcon /></div>
            <p className="text-white/65 text-sm leading-[1.8] font-light relative z-10 pl-1">
              "{review.review}"
            </p>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-gradient-to-r from-[#78B800]/20 via-white/6 to-transparent mb-5" />

          {/* Reviewer */}
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-[#78B800]/30"
              />
              {/* Verified badge */}
              <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#1C1C1D] border border-[#1C1C1D] flex items-center justify-center">
                <VerifiedIcon />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-white font-semibold text-sm truncate">{review.name}</span>
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-white/30 text-[10px] tracking-wide">{review.handle}</span>
                <span className="text-white/15">·</span>
                <span className="text-white/25 text-[10px]">{review.location}</span>
              </div>
            </div>

            <div className="flex-shrink-0 text-right">
              <span className="text-white/20 text-[10px] tracking-wide block">{review.date}</span>
              <span className="text-[#78B800] font-bold text-sm">{review.rating}.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Section ─── */
export default function ClientFeedback() {
  const [active, setActive]       = useState(0);
  const [visible, setVisible]     = useState(false);
  const [autoPlay, setAutoPlay]   = useState(true);
  const [isDragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const sectionRef = useRef(null);
  const timerRef   = useRef(null);
  const total      = REVIEWS.length;

  /* Scroll reveal */
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  /* Auto-play */
  useEffect(() => {
    if (!autoPlay) return;
    timerRef.current = setInterval(() => setActive(a => (a + 1) % total), 5000);
    return () => clearInterval(timerRef.current);
  }, [autoPlay, total]);

  const pauseAuto = () => {
    setAutoPlay(false);
    clearInterval(timerRef.current);
    setTimeout(() => setAutoPlay(true), 10000);
  };

  const go = useCallback((dir) => {
    pauseAuto();
    setActive(a => (a + dir + total) % total);
  }, [total]);

  /* Drag/swipe */
  const handleDragStart = (e) => {
    setDragging(true);
    setDragStart(e.touches ? e.touches[0].clientX : e.clientX);
  };
  const handleDragEnd = (e) => {
    if (!isDragging) return;
    setDragging(false);
    const end = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
    if (Math.abs(dragStart - end) > 50) go(dragStart - end > 0 ? 1 : -1);
  };

  const cur = REVIEWS[active];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family:'Cormorant Garamond',serif; }
        .font-body    { font-family:'DM Sans',sans-serif; }

        @keyframes fade-up {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes progress-fill {
          from { width:0%; }
          to   { width:100%; }
        }
        @keyframes name-in {
          from { opacity:0; transform:translateY(10px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes float-up-slow {
          0%,100% { transform:translateY(0); }
          50%     { transform:translateY(-12px); }
        }
        @keyframes ticker-scroll {
          0%   { transform:translateX(0); }
          100% { transform:translateX(-50%); }
        }
        @keyframes shimmer {
          0%   { transform:translateX(-100%) skewX(-15deg); }
          100% { transform:translateX(250%) skewX(-15deg); }
        }

        .anim-fade-up   { animation: fade-up 0.65s both; }
        .anim-name-in   { animation: name-in 0.5s both; }
        .anim-float     { animation: float-up-slow 6s ease-in-out infinite; }
        .progress-fill  { animation: progress-fill 5s linear forwards; }
        .ticker-track   { animation: ticker-scroll 30s linear infinite; }
        .ticker-track:hover { animation-play-state: paused; }
      `}</style>

      <section
        ref={sectionRef}
        className="font-body relative bg-[#1C1C1D] overflow-hidden"
      >

        {/* ═══════════════════════════════════════
            TICKER BAR — top of section
        ═══════════════════════════════════════ */}
        <div className="w-full overflow-hidden border-b border-white/5 bg-[#78B800]/5 py-3">
          <div className="flex items-center gap-0 ticker-track whitespace-nowrap">
            {[...Array(3)].fill(null).map((_, ri) =>
              REVIEWS.map((r, i) => (
                <span key={`${ri}-${i}`} className="inline-flex items-center gap-3 px-8 text-white/25 text-xs tracking-widest uppercase font-semibold">
                  <span className="w-1 h-1 rounded-full bg-[#78B800]/50 flex-shrink-0" />
                  {r.name} · {r.hotel} · {r.city}
                </span>
              ))
            )}
          </div>
        </div>

        {/* ═══════════════════════════════════════
            MAIN SECTION
        ═══════════════════════════════════════ */}
        <div className="relative py-24 lg:py-32">

          {/* Background atmosphere */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#78B800]/4 blur-[150px]" />
            <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-[#78B800]/3 blur-[120px]" />
            <div className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full bg-[#78B800]/3 blur-[110px]" />
            {/* Fine grid */}
            <div className="absolute inset-0 opacity-[0.018]" style={{
              backgroundImage:"linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
              backgroundSize:"60px 60px",
            }}/>
            {/* Diagonal accents */}
            <div className="absolute top-[6%] left-[-6%] w-[50%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/12 to-transparent rotate-[-15deg]" />
            <div className="absolute bottom-[8%] right-[-6%] w-[45%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/10 to-transparent rotate-[-15deg]" />
          </div>

          {/* ─── Header ─── */}
          <div
            className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              {/* Left */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-[2px] bg-[#78B800] rounded-full" />
                  <span className="text-[#78B800] text-[10px] font-bold tracking-[0.4em] uppercase">Client Feedback</span>
                </div>
                <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.06] tracking-tight">
                  Voices of
                  <br/>
                  <em className="not-italic text-[#78B800]">Real Travellers</em>
                </h2>
                <p className="text-white/35 text-base font-light mt-4 max-w-md leading-relaxed">
                  Over 2.4 million guests have booked through Haven. Here's what a few of them had to say.
                </p>
              </div>

              {/* Right — aggregate score */}
              <div
                className={`flex items-center gap-8 p-6 rounded-3xl bg-white/3 border border-white/6 transition-all duration-700 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: "0.15s" }}
              >
                {/* Big score */}
                <div className="flex flex-col items-center">
                  <span className="font-display text-6xl font-bold text-white leading-none">4.9</span>
                  <div className="flex items-center gap-0.5 mt-1.5">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} filled />)}
                  </div>
                  <span className="text-white/30 text-[10px] tracking-widest uppercase mt-1.5">Overall</span>
                </div>

                <div className="w-[1px] h-16 bg-white/10" />

                {/* Rating bars */}
                <div className="flex flex-col gap-2">
                  {[
                    { label: "Comfort",   pct: 98 },
                    { label: "Value",     pct: 94 },
                    { label: "Location",  pct: 97 },
                    { label: "Cleanliness", pct: 99 },
                  ].map(({ label, pct }) => (
                    <div key={label} className="flex items-center gap-3">
                      <span className="text-white/30 text-[10px] w-20 tracking-wide">{label}</span>
                      <div className="w-24 h-1.5 bg-white/8 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#78B800]/70 to-[#78B800] rounded-full transition-all duration-1000"
                          style={{ width: visible ? `${pct}%` : "0%", transitionDelay: "0.4s" }}
                        />
                      </div>
                      <span className="text-[#78B800] text-[10px] font-bold">{pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ─── Carousel ─── */}
          <div
            className={`relative transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: "0.2s" }}
          >
            {/* Cards stage */}
            <div
              className="relative mx-auto overflow-hidden select-none"
              style={{ height: "500px", maxWidth: "100%" }}
              onMouseDown={handleDragStart}
              onMouseUp={handleDragEnd}
              onTouchStart={handleDragStart}
              onTouchEnd={handleDragEnd}
            >
              {REVIEWS.map((review, i) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  active={active}
                  index={i}
                  total={total}
                />
              ))}

              {/* Edge fades */}
              <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#1C1C1D] to-transparent pointer-events-none z-40" />
              <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#1C1C1D] to-transparent pointer-events-none z-40" />

              {/* Prev arrow */}
              <button
                onClick={() => go(-1)}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-2xl bg-[#1C1C1D]/80 backdrop-blur-sm border border-white/10 hover:border-[#78B800]/50 text-white/50 hover:text-[#78B800] flex items-center justify-center transition-all duration-300 hover:bg-[#78B800]/10"
              >
                <ChevronIcon dir="left" />
              </button>

              {/* Next arrow */}
              <button
                onClick={() => go(1)}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-2xl bg-[#1C1C1D]/80 backdrop-blur-sm border border-[#78B800]/25 hover:border-[#78B800]/70 text-[#78B800] flex items-center justify-center transition-all duration-300 hover:bg-[#78B800]/12 hover:shadow-[0_0_20px_rgba(120,184,0,0.25)]"
              >
                <ChevronIcon dir="right" />
              </button>
            </div>

            {/* ─── Bottom controls ─── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
              {/* Progress bar */}
              <div className="w-full h-[2px] bg-white/5 rounded-full mb-6 overflow-hidden">
                <div
                  key={`prog-${active}`}
                  className={`h-full bg-gradient-to-r from-[#78B800]/50 to-[#78B800] rounded-full ${autoPlay ? "progress-fill" : ""}`}
                  style={{ width: autoPlay ? undefined : `${((active + 1) / total) * 100}%`, transition: autoPlay ? undefined : "width 0.4s ease" }}
                />
              </div>

              {/* Dot + reviewer info */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

                {/* Dots */}
                <div className="flex items-center gap-2">
                  {REVIEWS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { pauseAuto(); setActive(i); }}
                      className={`rounded-full transition-all duration-400 ${
                        i === active
                          ? "w-8 h-2.5 bg-[#78B800] shadow-[0_0_10px_rgba(120,184,0,0.5)]"
                          : "w-2.5 h-2.5 bg-white/12 hover:bg-white/30"
                      }`}
                    />
                  ))}
                </div>

                {/* Current reviewer chip */}
                <div key={`chip-${active}`} className="flex items-center gap-3 anim-name-in">
                  <img
                    src={cur.avatar}
                    alt={cur.name}
                    className="w-8 h-8 rounded-full object-cover ring-1 ring-[#78B800]/30"
                  />
                  <div>
                    <span className="text-white/70 text-xs font-semibold">{cur.name}</span>
                    <span className="text-white/25 text-xs"> · </span>
                    <span className="text-white/35 text-xs">{cur.hotel}</span>
                  </div>
                </div>

                {/* Count */}
                <div className="flex items-baseline gap-1">
                  <span key={`n-${active}`} className="font-display text-3xl font-bold text-white anim-name-in leading-none">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                  <span className="text-white/20 font-display text-base">/{String(total).padStart(2, "0")}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ═══════════════════════════════════════
            BOTTOM CTA STRIP
        ═══════════════════════════════════════ */}
        <div
          className={`relative z-10 border-t border-white/5 py-10 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0.6s" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

              {/* Left — trust numbers */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                {[
                  { num: "2.4M+", label: "Happy Guests" },
                  { num: "98%",   label: "Satisfaction Rate" },
                  { num: "4.9★",  label: "Average Rating" },
                ].map(({ num, label }) => (
                  <div key={label} className="flex flex-col items-center sm:items-start">
                    <span className="font-display text-2xl font-bold text-white">{num}</span>
                    <span className="text-white/25 text-[10px] tracking-[0.22em] uppercase">{label}</span>
                  </div>
                ))}
              </div>

              {/* Right — CTA */}
              <a
                href="/hotels"
                className="relative overflow-hidden group flex items-center gap-3 bg-[#78B800] hover:bg-[#89d100] text-[#1C1C1D] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-[0_0_36px_rgba(120,184,0,0.5)] hover:scale-[1.03] active:scale-[0.98]"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-15deg]" />
                <span className="relative z-10">Start Your Journey</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 relative z-10">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

      </section>
    </>
  );
}