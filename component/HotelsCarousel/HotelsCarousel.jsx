"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";

/* ─── API config ─── */
const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/hotels`;

/* Rotate through a small set of badges since the API doesn't return one */
const BADGE_ROTATION = [
  "Best Seller",
  "Top Rated",
  "Premium",
  "Fan Favorite",
  "Editor's Pick",
  "Scenic",
  "Unique Stay",
  "Bucket List",
];

/* Fallback content shown immediately, before the fetch resolves (and if it
   fails) so the design never goes blank. Swapped out once real data loads. */
const FALLBACK_HOTELS = [
  {
    id: "fallback-1",
    name: "Le Grand Palais",
    city: "Paris, France",
    type: "Luxury Hotel",
    rating: 4.9,
    reviews: 2841,
    price: "$189",
    rooms: 24,
    img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&q=85",
    tags: ["Pool", "Spa", "Fine Dining"],
    badge: "Best Seller",
  },
  {
    id: "fallback-2",
    name: "Shinjuku Sky Tower",
    city: "Tokyo, Japan",
    type: "Boutique Hotel",
    rating: 4.8,
    reviews: 1920,
    price: "$165",
    rooms: 30,
    img: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=900&q=85",
    tags: ["City View", "Bar", "Concierge"],
    badge: "Top Rated",
  },
  {
    id: "fallback-3",
    name: "Burj Al Views",
    city: "Dubai, UAE",
    type: "5-Star Resort",
    rating: 5.0,
    reviews: 3402,
    price: "$420",
    rooms: 40,
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85",
    tags: ["Infinity Pool", "Butler", "Helipad"],
    badge: "Premium",
  },
];

/* Map raw API hotel -> shape the card component expects */
function mapHotel(raw, index) {
  return {
    id: raw._id,
    name: raw.name,
    city: `${raw.address?.city ?? ""}, ${raw.address?.country ?? ""}`,
    type:
      raw.stars >= 5
        ? "5-Star Resort"
        : raw.stars === 4
        ? "Luxury Hotel"
        : "Boutique Hotel",
    rating: raw.rating,
    // API only gives an array of review IDs, not a review count — using the
    // array length as a stand-in. Swap this for a real count field if/when
    // your API returns one.
    reviews: raw.reviews?.length ?? 0,
    // No price/rooms field in the API yet — placeholders until your backend
    // adds them. Replace with raw.pricePerNight / raw.roomCount etc. later.
    price: raw.price ? `$${raw.price}` : "$—",
    rooms: raw.roomCount ?? "—",
    img: raw.img,
    tags: (raw.amenities ?? []).slice(0, 3),
    badge: BADGE_ROTATION[index % BADGE_ROTATION.length],
  };
}

/* ─── Icons ─── */
const StarIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill={filled ? "#78B800" : "none"} stroke="#78B800" strokeWidth="1.8">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
  </svg>
);
const ArrowIcon = ({ dir = "right" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-5 h-5">
    {dir === "right"
      ? <><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></>
      : <><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></>
    }
  </svg>
);
const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const BedIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5">
    <path d="M2 9V19M22 19V9M2 14h20M7 9V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/>
  </svg>
);
const HeartIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill={filled ? "#78B800" : "none"} stroke={filled ? "#78B800" : "currentColor"} strokeWidth="1.8" className="w-4 h-4 transition-all duration-200">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const HotelIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M8 10h2v4H8zM14 10h2v4h-2z"/>
  </svg>
);

/* ─── Badge color map ─── */
const BADGE_STYLES = {
  "Best Seller":   "bg-[#78B800] text-[#1C1C1D]",
  "Top Rated":     "bg-blue-500/80 text-white",
  "Premium":       "bg-yellow-500/80 text-[#1C1C1D]",
  "Fan Favorite":  "bg-purple-500/80 text-white",
  "Editor's Pick": "bg-rose-500/80 text-white",
  "Scenic":        "bg-cyan-500/80 text-white",
  "Unique Stay":   "bg-orange-500/80 text-white",
  "Bucket List":   "bg-[#78B800] text-[#1C1C1D]",
};

/* ─── Single Hotel Card ─── */
function HotelCard({ hotel, position, onClick, isCenter, isAdjacent }) {
  const [liked, setLiked] = useState(false);

  const scale    = isCenter ? "scale-100 z-30" : isAdjacent ? "scale-[0.88] z-20" : "scale-[0.78] z-10";
  const blur     = isCenter ? "" : isAdjacent ? "brightness-[0.65]" : "brightness-[0.35]";
  const opacity  = isCenter ? "opacity-100" : isAdjacent ? "opacity-80" : "opacity-50";

  return (
    <div
      onClick={onClick}
      className={`
        relative flex-shrink-0 w-[320px] sm:w-[360px] md:w-[400px]
        rounded-3xl overflow-hidden cursor-pointer
        transition-all duration-600 ease-[cubic-bezier(.4,0,.2,1)]
        ${scale} ${opacity}
        ${isCenter ? "shadow-[0_30px_80px_rgba(0,0,0,0.7),0_0_40px_rgba(120,184,0,0.15)]" : "shadow-[0_10px_40px_rgba(0,0,0,0.5)]"}
      `}
      style={{ height: isCenter ? "520px" : isAdjacent ? "480px" : "440px", transition: "all 0.55s cubic-bezier(.4,0,.2,1)" }}
    >
      {/* ── Photo ── */}
      <img
        src={hotel.img}
        alt={hotel.name}
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-600 ${blur}`}
        style={{ transition: "filter 0.55s ease, transform 0.55s ease" }}
      />

      {/* Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1D] via-[#1C1C1D]/20 to-transparent" />
      {isCenter && <div className="absolute inset-0 bg-gradient-to-br from-[#78B800]/5 to-transparent" />}

      {/* ── Top row ── */}
      {isCenter && (
        <div className="absolute top-5 left-5 right-5 flex items-start justify-between z-10">
          {/* Badge */}
          <span className={`text-[9px] font-black tracking-[0.3em] uppercase px-3 py-1.5 rounded-full ${BADGE_STYLES[hotel.badge] ?? "bg-white/20 text-white"}`}>
            {hotel.badge}
          </span>
          {/* Like */}
          <button
            onClick={e => { e.stopPropagation(); setLiked(l => !l); }}
            className={`w-9 h-9 rounded-full backdrop-blur-sm border flex items-center justify-center transition-all duration-300 ${
              liked ? "bg-[#78B800]/20 border-[#78B800]/50 text-[#78B800]" : "bg-[#1C1C1D]/50 border-white/15 text-white/60 hover:text-white"
            }`}
          >
            <HeartIcon filled={liked} />
          </button>
        </div>
      )}

      {/* ── Bottom info (center only — full) ── */}
      {isCenter ? (
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          {/* Location */}
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-[#78B800]"><MapPinIcon /></span>
            <span className="text-white/50 text-[10px] tracking-[0.2em] uppercase font-semibold">{hotel.city}</span>
          </div>

          {/* Name */}
          <h3 className="font-display text-3xl font-bold text-white leading-tight tracking-tight mb-1">
            {hotel.name}
          </h3>
          <p className="text-white/40 text-xs font-light mb-3 tracking-wide">{hotel.type}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {hotel.tags.map(t => (
              <span key={t} className="text-[9px] text-white/50 border border-white/10 rounded-full px-2.5 py-1 tracking-wide">
                {t}
              </span>
            ))}
          </div>

          {/* Rating + rooms */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < Math.round(hotel.rating)} />)}
            </div>
            <span className="text-white/70 text-xs font-semibold">{hotel.rating}</span>
            <span className="text-white/25 text-xs">({hotel.reviews.toLocaleString()} reviews)</span>
            <span className="w-[1px] h-3 bg-white/15" />
            <span className="text-white/40"><BedIcon /></span>
            <span className="text-white/40 text-xs">{hotel.rooms} Rooms</span>
          </div>

          {/* Price + CTA */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[#78B800] text-2xl font-bold">{hotel.price}</span>
              <span className="text-white/30 text-xs ml-1">/night</span>
            </div>
            <Link
              href={`/rooms/${hotel.id}`}
              onClick={e => e.stopPropagation()}
              className="relative overflow-hidden group flex items-center gap-2 bg-[#78B800] hover:bg-[#89d100] text-[#1C1C1D] font-bold text-xs tracking-[0.2em] uppercase px-5 py-3 rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(120,184,0,0.5)]"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-15deg]" />
              <span className="relative z-10">Book Now</span>
              <span className="relative z-10"><ArrowIcon /></span>
            </Link>
          </div>
        </div>
      ) : (
        /* Adjacent / far — minimal label */
        <div className="absolute bottom-6 left-5 right-5 z-10">
          <p className="text-white/35 text-[10px] tracking-[0.2em] uppercase mb-1">{hotel.city}</p>
          <h3 className="font-display text-xl font-bold text-white/70 leading-tight">{hotel.name}</h3>
        </div>
      )}
    </div>
  );
}

/* ─── Main Carousel ─── */
export default function HotelsCarousel() {
  const [hotels, setHotels] = useState(FALLBACK_HOTELS);
  const [error, setError] = useState(null);

  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [visible, setVisible] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const sectionRef = useRef(null);
  const autoRef = useRef(null);
  const total = hotels.length;

  /* ─── Fetch hotels from the API ─── */
  useEffect(() => {
    let cancelled = false;

    async function loadHotels() {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
        const json = await res.json();
        if (!json.success) throw new Error(json.message || "Failed to load hotels");

        // Destructure the fields we need straight out of the response
        const { data: { result = [] } = {} } = json;
        const mapped = result.map(mapHotel);

        if (!cancelled && mapped.length > 0) {
          setHotels(mapped);
          setActive(0);
        }
      } catch (err) {
        // Log for debugging, but keep showing the fallback hotels instead
        // of blanking the page — check the browser console for this.
        console.error("Failed to fetch hotels:", err);
        if (!cancelled) setError(err.message || "Something went wrong");
      }
    }

    loadHotels();
    return () => { cancelled = true; };
  }, []);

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
    if (!autoPlay || total === 0) return;
    autoRef.current = setInterval(() => setActive(a => (a + 1) % total), 4000);
    return () => clearInterval(autoRef.current);
  }, [autoPlay, total]);

  const pauseAuto = () => {
    setAutoPlay(false);
    clearInterval(autoRef.current);
    setTimeout(() => setAutoPlay(true), 8000);
  };

  const go = useCallback((dir) => {
    if (total === 0) return;
    pauseAuto();
    setActive(a => (a + dir + total) % total);
  }, [total]);

  /* Drag/swipe */
  const onDragStart = (e) => {
    setDragging(true);
    setDragStart(e.touches ? e.touches[0].clientX : e.clientX);
  };
  const onDragEnd = (e) => {
    if (!dragging) return;
    setDragging(false);
    const end = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
    const diff = dragStart - end;
    if (Math.abs(diff) > 50) go(diff > 0 ? 1 : -1);
  };

  /* Position helpers */
  const getPosition = (i) => {
    const diff = ((i - active) % total + total) % total;
    if (diff === 0) return "center";
    if (diff === 1 || diff === total - 1) return "adjacent";
    return "far";
  };

  const cardIndices = Array.from({ length: total }, (_, i) => i);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family:'Cormorant Garamond',serif; }
        .font-body    { font-family:'DM Sans',sans-serif; }

        @keyframes fade-up {
          from { opacity:0; transform:translateY(30px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes progress {
          from { width:0%; }
          to   { width:100%; }
        }
        @keyframes shimmer {
          0%   { transform:translateX(-100%) skewX(-15deg); }
          100% { transform:translateX(250%) skewX(-15deg); }
        }
        @keyframes dot-grow {
          0%,100% { transform:scaleX(1); }
          50%     { transform:scaleX(1.3); }
        }

        .anim-fade-up { animation: fade-up 0.7s both; }
        .progress-bar { animation: progress 4s linear forwards; }

        /* Hide scrollbar */
        .no-scroll::-webkit-scrollbar { display:none; }
        .no-scroll { -ms-overflow-style:none; scrollbar-width:none; }
      `}</style>

      <section
        ref={sectionRef}
        className="font-body relative bg-[#1C1C1D] py-24 lg:py-32 overflow-hidden"
      >
        {/* ─── Background ─── */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-[#78B800]/4 blur-[160px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#78B800]/3 blur-[120px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.018] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Diagonal lines */}
        <div className="absolute top-[5%] left-[-5%] w-[45%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/12 to-transparent rotate-[-14deg]" />
        <div className="absolute bottom-[8%] right-[-5%] w-[40%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/10 to-transparent rotate-[-14deg]" />

        {/* ─── Header ─── */}
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-30">
            {/* Left */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-[#78B800] rounded-full" />
                <span className="text-[#78B800] text-[10px] font-bold tracking-[0.4em] uppercase">Featured Hotels</span>
              </div>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
                Handpicked
                <br />
                <em className="not-italic text-[#78B800]">Excellence</em>
              </h2>
              <p className="text-white/35 text-base font-light mt-3 max-w-md leading-relaxed">
                Curated properties across 120+ cities — each verified, rated, and loved by millions of travellers.
              </p>
              {error && (
                <p className="text-yellow-500/70 text-xs mt-2">
                  Showing sample hotels — couldn't reach the API ({error}). Check the console for details.
                </p>
              )}
            </div>

            {/* Right — counter + nav */}
            <div className="flex flex-col items-start sm:items-end gap-4">
              {/* Big number counter */}
              <div className="flex items-baseline gap-1">
                <span
                  key={active}
                  className="font-display text-6xl font-bold text-white anim-fade-up leading-none"
                >
                  {String(active + 1).padStart(2, "0")}
                </span>
                <span className="text-white/20 font-display text-2xl font-light">
                  /{String(total).padStart(2, "0")}
                </span>
              </div>

              {/* Arrow controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => go(-1)}
                  className="w-12 h-12 rounded-2xl border border-white/12 hover:border-[#78B800]/50 bg-white/3 hover:bg-[#78B800]/10 text-white/50 hover:text-[#78B800] flex items-center justify-center transition-all duration-300"
                >
                  <ArrowIcon dir="left" />
                </button>
                <button
                  onClick={() => go(1)}
                  className="w-12 h-12 rounded-2xl border border-[#78B800]/30 hover:border-[#78B800]/80 bg-[#78B800]/10 hover:bg-[#78B800]/20 text-[#78B800] flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_20px_rgba(120,184,0,0.3)]"
                >
                  <ArrowIcon dir="right" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Carousel Track ─── */}
        <div
          className={`relative transition-all duration-700 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "0.2s" }}
          onMouseDown={onDragStart}
          onMouseUp={onDragEnd}
          onTouchStart={onDragStart}
          onTouchEnd={onDragEnd}
        >
          {/* Cards container */}
          <div className="flex items-center justify-center gap-4 sm:gap-5 md:gap-6 px-4 overflow-visible select-none">
            {cardIndices.map((i) => {
              const pos = getPosition(i);
              // Only render center + 2 on each side for perf
              const diff = ((i - active) % total + total) % total;
              const revDiff = total - diff;
              const minDiff = Math.min(diff, revDiff);
              if (minDiff > 2) return null;

              return (
                <HotelCard
                  key={hotels[i].id}
                  hotel={hotels[i]}
                  position={pos}
                  isCenter={pos === "center"}
                  isAdjacent={pos === "adjacent"}
                  onClick={() => { if (pos !== "center") { pauseAuto(); setActive(i); } }}
                />
              );
            })}
          </div>

          {/* Edge fade masks */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#1C1C1D] to-transparent pointer-events-none z-40" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#1C1C1D] to-transparent pointer-events-none z-40" />
        </div>

        {/* ─── Progress dots + bar ─── */}
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0.35s" }}
        >
          {/* Progress bar */}
          <div className="w-full h-[2px] bg-white/6 rounded-full mb-5 overflow-hidden">
            <div
              key={`progress-${active}-${autoPlay}`}
              className={`h-full bg-gradient-to-r from-[#78B800]/60 to-[#78B800] rounded-full ${autoPlay ? "progress-bar" : ""}`}
              style={{ width: autoPlay ? undefined : `${((active + 1) / total) * 100}%`, transition: autoPlay ? undefined : "width 0.4s ease" }}
            />
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {hotels.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { pauseAuto(); setActive(i); }}
                  className={`rounded-full transition-all duration-400 ${
                    i === active
                      ? "w-7 h-2.5 bg-[#78B800] shadow-[0_0_10px_rgba(120,184,0,0.5)]"
                      : "w-2.5 h-2.5 bg-white/15 hover:bg-white/35"
                  }`}
                />
              ))}
            </div>

            {/* Hotel name strip */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-white/20 text-xs tracking-widest uppercase">Now Showing</span>
              <span
                key={`name-${active}`}
                className="text-white/60 text-xs font-semibold tracking-wide anim-fade-up"
              >
                {hotels[active].name}
              </span>
            </div>

            {/* View all */}
            <Link
              href="/hotels"
              className="hidden md:flex items-center gap-2 text-[#78B800]/70 hover:text-[#78B800] text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 group"
            >
              View All Hotels
              <span className="w-4 h-[1px] bg-[#78B800]/50 group-hover:w-7 transition-all duration-300" />
            </Link>
          </div>
        </div>

        {/* ─── Info card overlay (the reference's dark card) ─── */}
        <div
          className={`
            hidden xl:block absolute left-[50%] top-1/2 -translate-y-1/2
            -translate-x-[calc(50%+100px)]
            w-[220px] bg-[#1C1C1D]/92 backdrop-blur-xl
            border border-white/8 rounded-3xl p-6 z-50
            transition-all duration-700
            ${visible ? "opacity-100 translate-y-[-50%] scale-100" : "opacity-0 scale-90"}
          `}
          style={{
            left: "calc(50% - 300px)",
            transitionDelay: "0.4s",
            top: "50%",
            transform: "translateY(-50%)",
            position: "absolute",
          }}
        >
          {/* Hotel icon */}
          <div className="w-12 h-12 rounded-2xl bg-[#78B800]/15 border border-[#78B800]/25 flex items-center justify-center text-[#78B800] mb-4">
            <HotelIcon />
          </div>

          {/* Counter */}
          <div className="flex items-baseline gap-1 mb-3">
            <span
              key={`overlay-${active}`}
              className="font-display text-3xl font-bold text-white anim-fade-up"
            >
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="text-white/25 font-display text-sm">/{String(total).padStart(2, "0")}</span>
          </div>

          {/* Hotel name */}
          <h4
            key={`overlay-name-${active}`}
            className="font-display text-xl font-bold text-white leading-tight mb-2 anim-fade-up"
          >
            {hotels[active].name}
          </h4>

          {/* Desc */}
          <p className="text-white/35 text-[11px] leading-relaxed font-light mb-4">
            {hotels[active].type} · {hotels[active].city}
          </p>

          {/* Mini dots */}
          <div className="flex items-center gap-1.5">
            {hotels.map((_, i) => (
              <button
                key={i}
                onClick={() => { pauseAuto(); setActive(i); }}
                className={`rounded-full transition-all duration-300 ${
                  i === active ? "w-5 h-1.5 bg-[#78B800]" : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

      </section>
    </>
  );
}