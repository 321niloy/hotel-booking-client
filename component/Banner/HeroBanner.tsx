"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

/* ─── Data ─── */
const SLIDES = [
  {
    id: 0,
    city: "Paris",
    country: "France",
    tagline: "City of Eternal Light",
    hotels: "340+ Hotels",
    from: "From $89/night",
    bg: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1600&q=80",
    accent: "#78B800",
  },
  {
    id: 1,
    city: "Tokyo",
    country: "Japan",
    tagline: "Where Tradition Meets Tomorrow",
    hotels: "520+ Hotels",
    from: "From $65/night",
    bg: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&q=80",
    accent: "#78B800",
  },
  {
    id: 2,
    city: "New York",
    country: "United States",
    tagline: "The City That Never Sleeps",
    hotels: "890+ Hotels",
    from: "From $110/night",
    bg: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1600&q=80",
    accent: "#78B800",
  },
  {
    id: 3,
    city: "Dubai",
    country: "UAE",
    tagline: "Luxury Beyond Imagination",
    hotels: "280+ Hotels",
    from: "From $120/night",
    bg: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80",
    accent: "#78B800",
  },
  {
    id: 4,
    city: "Bali",
    country: "Indonesia",
    tagline: "Island of the Gods",
    hotels: "410+ Hotels",
    from: "From $45/night",
    bg: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=80",
    accent: "#78B800",
  },
];

const SEARCH_TABS = ["Hotels", "Apartments", "Resorts", "Villas"];

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
);
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
    <polyline points="15,18 9,12 15,6" />
  </svg>
);
const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
    <polyline points="9,18 15,12 9,6" />
  </svg>
);
const MapPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);
const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="#78B800" className="w-3 h-3">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [activeTab, setActiveTab] = useState("Hotels");
  const [mounted, setMounted] = useState(false);
  const [searchCity, setSearchCity] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("2 Guests");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setTimeout(() => setMounted(true), 80);
    startAutoPlay();
    return () => { if (timerRef.current !== null) clearInterval(timerRef.current); };
  }, []);

  const startAutoPlay = () => {
    if (timerRef.current !== null) clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => goTo("next"), 6000);
  };

  const goTo = (dir: string) => {
    if (transitioning) return;
    setTransitioning(true);
    setPrev(current);
    setCurrent((c) => {
      if (dir === "next") return (c + 1) % SLIDES.length;
      return (c - 1 + SLIDES.length) % SLIDES.length;
    });
    setTimeout(() => { setPrev(null); setTransitioning(false); }, 900);
    startAutoPlay();
  };

  const goToIndex = (i: number) => {
    if (i === current || transitioning) return;
    setTransitioning(true);
    setPrev(current);
    setCurrent(i);
    setTimeout(() => { setPrev(null); setTransitioning(false); }, 900);
    startAutoPlay();
  };

  const slide = SLIDES[current];
  const prevSlide = prev !== null ? SLIDES[prev] : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'Cormorant Garamond', serif; }
        .font-body    { font-family: 'DM Sans', sans-serif; }

        @keyframes hero-fade-in {
          from { opacity: 0; transform: scale(1.06); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes hero-fade-out {
          from { opacity: 1; transform: scale(1); }
          to   { opacity: 0; transform: scale(0.97); }
        }
        @keyframes slide-up-in {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up-out {
          from { opacity: 1; transform: translateY(0); }
          to   { opacity: 0; transform: translateY(-30px); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes width-grow {
          from { width: 0%; }
          to   { width: 100%; }
        }
        @keyframes float {
          0%,100% { transform: translateY(0px); }
          50%     { transform: translateY(-8px); }
        }
        @keyframes shimmer {
          0%   { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(250%) skewX(-15deg); }
        }
        @keyframes badge-pop {
          0%   { opacity: 0; transform: scale(0.7) rotate(-6deg); }
          70%  { transform: scale(1.05) rotate(1deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes counter-tick {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .bg-enter  { animation: hero-fade-in  0.9s cubic-bezier(.4,0,.2,1) forwards; }
        .bg-exit   { animation: hero-fade-out 0.9s cubic-bezier(.4,0,.2,1) forwards; }
        .txt-enter { animation: slide-up-in   0.7s cubic-bezier(.4,0,.2,1) both; }
        .txt-exit  { animation: slide-up-out  0.5s cubic-bezier(.4,0,.2,1) both; }
        .anim-fade-up  { animation: fade-up 0.7s both; }
        .anim-float    { animation: float 4s ease-in-out infinite; }
        .anim-badge    { animation: badge-pop 0.6s cubic-bezier(.4,0,.2,1) both; }

        .progress-bar  { animation: width-grow 6s linear forwards; }

        .search-input:focus { outline: none; box-shadow: 0 0 0 2px rgba(120,184,0,0.4); }

        /* Ken Burns on static bg */
        .ken-burns { animation: hero-fade-in 0.9s cubic-bezier(.4,0,.2,1) forwards; }
      `}</style>

      <section className="font-body relative w-full overflow-hidden" style={{ minHeight: "100svh" }}>

        {/* ─── Background Images ─── */}
        <div className="absolute inset-0">
          {/* Exiting slide */}
          {prevSlide && (
            <div
              key={`bg-prev-${prev}`}
              className="absolute inset-0 bg-cover bg-center bg-exit"
              style={{ backgroundImage: `url(${prevSlide.bg})` }}
            />
          )}
          {/* Active slide */}
          <div
            key={`bg-${current}`}
            className="absolute inset-0 bg-cover bg-center bg-enter"
            style={{ backgroundImage: `url(${slide.bg})` }}
          />
        </div>

        {/* ─── Overlay Layers ─── */}
        {/* Base dark */}
        <div className="absolute inset-0 bg-[#1C1C1D]/55" />
        {/* Left-side gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1D]/90 via-[#1C1C1D]/40 to-transparent" />
        {/* Bottom gradient for search bar */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1D] via-[#1C1C1D]/20 to-transparent" />
        {/* Subtle green tint top-right */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#78B800]/10 blur-[120px] rounded-full pointer-events-none" />

        {/* Fine noise texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* ─── Main Content ─── */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between min-h-screen pt-28 pb-10">

          {/* ── Hero Text ── */}
          <div className="flex-1 flex flex-col justify-center max-w-3xl">

            {/* City pill */}
            <div
              key={`pill-${current}`}
              className="txt-enter anim-badge inline-flex items-center gap-2 self-start bg-[#78B800]/15 border border-[#78B800]/30 backdrop-blur-sm rounded-full px-4 py-1.5 mb-5"
              style={{ animationDelay: "0s" }}
            >
              <span className="text-[#78B800]"><MapPin /></span>
              <span className="text-[#78B800] text-xs font-semibold tracking-[0.25em] uppercase">
                {slide.city}, {slide.country}
              </span>
            </div>

            {/* Main headline */}
            <div
              key={`headline-${current}`}
              className="txt-enter overflow-hidden"
              style={{ animationDelay: "0.08s" }}
            >
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight">
                Discover
                <br />
                <em className="not-italic text-[#78B800]">{slide.city}</em>
              </h1>
            </div>

            {/* Tagline */}
            <div
              key={`tag-${current}`}
              className="txt-enter mt-4"
              style={{ animationDelay: "0.15s" }}
            >
              <p className="text-white/55 text-base sm:text-lg font-light tracking-wide max-w-md">
                {slide.tagline}
              </p>
            </div>

            {/* Stats row */}
            <div
              key={`stats-${current}`}
              className="txt-enter flex items-center gap-6 mt-6"
              style={{ animationDelay: "0.22s" }}
            >
              <div className="flex flex-col">
                <span className="text-white text-lg font-bold leading-none">{slide.hotels}</span>
                <span className="text-white/35 text-xs tracking-widest uppercase mt-0.5">Available</span>
              </div>
              <div className="w-[1px] h-8 bg-white/15" />
              <div className="flex flex-col">
                <span className="text-[#78B800] text-lg font-bold leading-none">{slide.from}</span>
                <span className="text-white/35 text-xs tracking-widest uppercase mt-0.5">Best Price</span>
              </div>
              <div className="w-[1px] h-8 bg-white/15" />
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                <span className="text-white/50 text-xs ml-1">4.9</span>
              </div>
            </div>

            {/* CTA buttons */}
            <div
              key={`cta-${current}`}
              className="txt-enter flex items-center gap-3 mt-8"
              style={{ animationDelay: "0.3s" }}
            >
              <Link
                href={`/hotels?city=${slide.city}`}
                className="relative overflow-hidden bg-[#78B800] text-[#1C1C1D] font-bold text-sm tracking-[0.18em] uppercase px-7 py-3.5 rounded-xl hover:shadow-[0_0_30px_rgba(120,184,0,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]" />
                <span className="relative z-10">Explore Hotels</span>
              </Link>
              <Link
                href="/cities"
                className="px-7 py-3.5 rounded-xl border border-white/20 hover:border-[#78B800]/50 text-white/80 hover:text-white font-medium text-sm tracking-[0.15em] uppercase backdrop-blur-sm bg-white/5 hover:bg-[#78B800]/8 transition-all duration-300"
              >
                All Cities
              </Link>
            </div>
          </div>

          {/* ─── SEARCH BAR ─── */}
          <div
            className={`w-full mt-10 transition-all duration-1000 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {/* Tabs */}
            <div className="flex items-center gap-1 mb-3">
              {SEARCH_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-[#78B800] text-[#1C1C1D]"
                      : "bg-white/8 text-white/50 hover:text-white hover:bg-white/12"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search card */}
            <div className="bg-[#1C1C1D]/75 backdrop-blur-xl border border-white/8 rounded-2xl p-3 shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">

                {/* Destination */}
                <div className="flex items-center gap-3 bg-white/5 hover:bg-white/8 border border-white/8 hover:border-[#78B800]/40 rounded-xl px-4 py-3 transition-all duration-200 search-input group cursor-text">
                  <span className="text-[#78B800] flex-shrink-0"><SearchIcon /></span>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[10px] text-white/35 tracking-[0.2em] uppercase font-semibold">Destination</span>
                    <input
                      type="text"
                      value={searchCity}
                      onChange={(e) => setSearchCity(e.target.value)}
                      placeholder="City, hotel or area..."
                      className="bg-transparent text-white text-sm placeholder-white/25 outline-none w-full font-light"
                    />
                  </div>
                </div>

                {/* Check-in */}
                <div className="flex items-center gap-3 bg-white/5 hover:bg-white/8 border border-white/8 hover:border-[#78B800]/40 rounded-xl px-4 py-3 transition-all duration-200 group">
                  <span className="text-[#78B800] flex-shrink-0"><CalendarIcon /></span>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[10px] text-white/35 tracking-[0.2em] uppercase font-semibold">Check In</span>
                    <input
                      type="date"
                      value={checkin}
                      onChange={(e) => setCheckin(e.target.value)}
                      className="bg-transparent text-white text-sm outline-none w-full font-light [color-scheme:dark] placeholder-white/25"
                    />
                  </div>
                </div>

                {/* Check-out */}
                <div className="flex items-center gap-3 bg-white/5 hover:bg-white/8 border border-white/8 hover:border-[#78B800]/40 rounded-xl px-4 py-3 transition-all duration-200 group">
                  <span className="text-[#78B800] flex-shrink-0"><CalendarIcon /></span>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[10px] text-white/35 tracking-[0.2em] uppercase font-semibold">Check Out</span>
                    <input
                      type="date"
                      value={checkout}
                      onChange={(e) => setCheckout(e.target.value)}
                      className="bg-transparent text-white text-sm outline-none w-full font-light [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Guests + Search Button */}
                <div className="flex gap-2">
                  <div className="flex items-center gap-3 bg-white/5 hover:bg-white/8 border border-white/8 hover:border-[#78B800]/40 rounded-xl px-4 py-3 transition-all duration-200 flex-1 min-w-0">
                    <span className="text-[#78B800] flex-shrink-0"><UsersIcon /></span>
                    <div className="flex flex-col flex-1 min-w-0">
                      <span className="text-[10px] text-white/35 tracking-[0.2em] uppercase font-semibold">Guests</span>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="bg-transparent text-white text-sm outline-none w-full font-light appearance-none cursor-pointer"
                      >
                        {["1 Guest","2 Guests","3 Guests","4 Guests","5+ Guests"].map(g => (
                          <option key={g} value={g} className="bg-[#1C1C1D]">{g}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Search CTA */}
                  <button className="flex-shrink-0 relative overflow-hidden bg-[#78B800] hover:bg-[#89d100] text-[#1C1C1D] rounded-xl px-5 font-bold transition-all duration-300 hover:shadow-[0_0_25px_rgba(120,184,0,0.5)] hover:scale-[1.03] active:scale-[0.98] group flex items-center justify-center">
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg]" />
                    <SearchIcon />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Slide Controls (right side) ─── */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-4">
          <button
            onClick={() => goTo("prev")}
            className="w-10 h-10 rounded-full border border-white/15 hover:border-[#78B800]/60 bg-[#1C1C1D]/40 backdrop-blur-sm text-white/60 hover:text-[#78B800] flex items-center justify-center transition-all duration-300 hover:bg-[#78B800]/10"
          >
            <ChevronLeft />
          </button>

          {/* Slide number */}
          <div className="flex flex-col items-center gap-1">
            <span className="text-[#78B800] text-xs font-bold">
              {String(current + 1).padStart(2, "0")}
            </span>
            <div className="w-[1px] h-8 bg-white/15" />
            <span className="text-white/25 text-xs">
              {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>

          <button
            onClick={() => goTo("next")}
            className="w-10 h-10 rounded-full border border-white/15 hover:border-[#78B800]/60 bg-[#1C1C1D]/40 backdrop-blur-sm text-white/60 hover:text-[#78B800] flex items-center justify-center transition-all duration-300 hover:bg-[#78B800]/10"
          >
            <ChevronRight />
          </button>
        </div>

        {/* ─── Bottom Dot + Progress ─── */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 md:hidden">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goToIndex(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current ? "w-6 h-2 bg-[#78B800]" : "w-2 h-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* ─── Slide Thumbnail Strip (desktop bottom-right) ─── */}
        <div className="absolute right-6 bottom-40 z-20 hidden lg:flex flex-col gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={i}
              onClick={() => goToIndex(i)}
              className={`relative overflow-hidden rounded-lg transition-all duration-500 ${
                i === current ? "w-16 h-10 ring-2 ring-[#78B800]" : "w-12 h-8 opacity-40 hover:opacity-70"
              }`}
            >
              <img src={s.bg} alt={s.city} className="w-full h-full object-cover" />
              {i === current && (
                <div className="absolute inset-0 bg-[#78B800]/20" />
              )}
            </button>
          ))}
        </div>

        {/* ─── Progress bar ─── */}
        <div className="absolute bottom-0 left-0 right-0 z-20 h-[2px] bg-white/5">
          <div
            key={`progress-${current}`}
            className="h-full bg-gradient-to-r from-[#78B800]/60 to-[#78B800] progress-bar"
          />
        </div>

        {/* ─── Floating stat badge (desktop) ─── */}
        <div
          className="absolute top-32 right-24 z-20 hidden xl:block anim-float"
          style={{ animationDelay: "0s" }}
        >
          <div className="bg-[#1C1C1D]/80 backdrop-blur-xl border border-[#78B800]/20 rounded-2xl p-4 shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
            <div className="text-[10px] text-white/35 tracking-[0.2em] uppercase mb-1">Listed Cities</div>
            <div className="text-3xl font-display font-bold text-white">120<span className="text-[#78B800]">+</span></div>
            <div className="text-[10px] text-white/40 mt-0.5">Worldwide destinations</div>
          </div>
        </div>

        <div
          className="absolute top-60 right-20 z-20 hidden xl:block anim-float"
          style={{ animationDelay: "1.5s" }}
        >
          <div className="bg-[#1C1C1D]/80 backdrop-blur-xl border border-white/8 rounded-2xl p-4 shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
            <div className="text-[10px] text-white/35 tracking-[0.2em] uppercase mb-1">Happy Guests</div>
            <div className="text-3xl font-display font-bold text-white">2.4<span className="text-[#78B800]">M</span></div>
            <div className="flex items-center gap-1 mt-0.5">
              {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              <span className="text-white/35 text-[10px] ml-1">Reviews</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}