"use client";

import { useEffect, useRef, useState } from "react";

/* ─── SVG Icons ─── */
const BreakfastIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M12 44c0-11 8-20 20-20s20 9 20 20H12z"/>
    <path d="M8 44h48M32 24v-6M26 20c0-3 3-5 6-5s6 2 6 5"/>
    <path d="M20 36c1-4 5-7 12-7s11 3 12 7"/>
    <ellipse cx="32" cy="44" rx="6" ry="2"/>
    {/* steam */}
    <path d="M24 17c0-2 2-2 2-4s-2-2-2-4M32 15c0-2 2-2 2-4s-2-2-2-4M40 17c0-2 2-2 2-4s-2-2-2-4" strokeWidth="1.2"/>
  </svg>
);

const AirportIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M8 40l6-6 10 2 14-18 6 3-10 18 8-1 4 4-14 4-4 4-6-3 2-8-8 2-8-1z"/>
    <line x1="8" y1="52" x2="56" y2="52"/>
  </svg>
);

const CityGuideIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M32 12c-8.8 0-16 7.2-16 16 0 10 16 26 16 26s16-16 16-26c0-8.8-7.2-16-16-16z"/>
    <circle cx="32" cy="28" r="5"/>
    <path d="M22 50c-6 1-10 3-10 5h40c0-2-4-4-10-5"/>
  </svg>
);

const BbqIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M16 32h32M18 32c0 8 6 14 14 14s14-6 14-14"/>
    <line x1="32" y1="46" x2="32" y2="54"/>
    <line x1="24" y1="54" x2="40" y2="54"/>
    <line x1="20" y1="32" x2="16" y2="44"/>
    <line x1="44" y1="32" x2="48" y2="44"/>
    {/* steam */}
    <path d="M24 24c0-2 2-2 2-4s-2-2-2-4M32 22c0-2 2-2 2-4s-2-2-2-4M40 24c0-2 2-2 2-4s-2-2-2-4" strokeWidth="1.2"/>
  </svg>
);

const LuxuryRoomIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <rect x="8" y="28" width="48" height="22" rx="2"/>
    <path d="M8 36h48"/>
    <rect x="14" y="20" width="14" height="16" rx="2"/>
    <rect x="36" y="20" width="14" height="16" rx="2"/>
    <line x1="28" y1="28" x2="36" y2="28"/>
    <line x1="20" y1="50" x2="20" y2="56"/>
    <line x1="44" y1="50" x2="44" y2="56"/>
    <path d="M14 36v-4a4 4 0 0 1 8 0v4M42 36v-4a4 4 0 0 1 8 0v4"/>
  </svg>
);

const SpaIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M32 12c0 0-14 10-14 22a14 14 0 0 0 28 0c0-12-14-22-14-22z"/>
    <path d="M32 20c-4 6-6 10-6 14a6 6 0 0 0 12 0c0-4-2-8-6-14z"/>
    <path d="M18 24c-4-2-8-1-10 4 4 2 8 1 10-4z"/>
    <path d="M46 24c4-2 8-1 10 4-4 2-8 1-10-4z"/>
  </svg>
);

const PoolIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M8 40c4 0 4-4 8-4s4 4 8 4 4-4 8-4 4 4 8 4 4-4 8-4"/>
    <path d="M8 48c4 0 4-4 8-4s4 4 8 4 4-4 8-4 4 4 8 4 4-4 8-4"/>
    <line x1="20" y1="16" x2="20" y2="36"/>
    <line x1="44" y1="16" x2="44" y2="36"/>
    <line x1="20" y1="24" x2="44" y2="24"/>
    <circle cx="32" cy="14" r="4"/>
  </svg>
);

const WifiIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M8 26c13.3-13.3 34.7-13.3 48 0"/>
    <path d="M16 34c9-9 23-9 32 0"/>
    <path d="M24 42c4.7-4.7 11.3-4.7 16 0"/>
    <circle cx="32" cy="50" r="3" fill="currentColor" stroke="none"/>
  </svg>
);

/* ─── Amenity Data ─── */
const AMENITIES = [
  { id: 1, label: "Breakfast",     icon: <BreakfastIcon />,   highlight: false },
  { id: 2, label: "Airport Pickup", icon: <AirportIcon />,     highlight: true  },
  { id: 3, label: "City Guide",    icon: <CityGuideIcon />,   highlight: false },
  { id: 4, label: "BBQ Party",     icon: <BbqIcon />,         highlight: false },
  { id: 5, label: "Luxury Room",   icon: <LuxuryRoomIcon />,  highlight: false },
  { id: 6, label: "Spa & Wellness",icon: <SpaIcon />,         highlight: false },
  { id: 7, label: "Infinity Pool", icon: <PoolIcon />,        highlight: false },
  { id: 8, label: "Free Wi-Fi",    icon: <WifiIcon />,        highlight: true  },
];

/* Staggered floating layout offsets — mimics the reference's scattered card positions */
const POSITIONS = [
  { col: 1, row: 1, delay: 0.0  },
  { col: 2, row: 0, delay: 0.08 },
  { col: 3, row: 1, delay: 0.16 },
  { col: 4, row: 0, delay: 0.24 },
  { col: 1, row: 2, delay: 0.32 },
  { col: 2, row: 2, delay: 0.40 },
  { col: 3, row: 2, delay: 0.48 },
  { col: 4, row: 1, delay: 0.56 },
];

/* ─── Single Card ─── */
function AmenityCard({ item, pos, visible }) {
  const isHighlight = item.highlight;
  return (
    <div
      className={`
        group relative flex flex-col items-center justify-center gap-3 p-6
        rounded-2xl cursor-default select-none transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        ${isHighlight
          ? "bg-[#78B800] shadow-[0_8px_40px_rgba(120,184,0,0.45)]"
          : "bg-[#242425] border border-white/6 hover:border-[#78B800]/40 hover:shadow-[0_8px_40px_rgba(120,184,0,0.12)]"
        }
      `}
      style={{ transitionDelay: `${pos.delay}s` }}
    >
      {/* Shimmer on hover */}
      <span className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/8 to-transparent skew-x-[-20deg]" />
      </span>

      {/* Icon */}
      <div className={isHighlight ? "text-[#1C1C1D]" : "text-[#78B800]"}>
        {item.icon}
      </div>

      {/* Label */}
      <span
        className={`text-[10px] font-semibold tracking-[0.22em] uppercase text-center leading-tight ${
          isHighlight ? "text-[#1C1C1D]" : "text-white/55 group-hover:text-white/80"
        } transition-colors duration-300`}
      >
        {item.label}
      </span>

      {/* Corner dot accent on highlighted */}
      {isHighlight && (
        <span className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#1C1C1D]/30" />
      )}
    </div>
  );
}

/* ─── Main Section ─── */
export default function AmenitiesSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'Cormorant Garamond', serif; }
        .font-body    { font-family: 'DM Sans', sans-serif; }

        @keyframes fade-up {
          from { opacity:0; transform:translateY(30px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes line-grow {
          from { width: 0; }
          to   { width: 3rem; }
        }
        @keyframes float-a {
          0%,100% { transform: translateY(0px)   rotate(0deg);  }
          50%     { transform: translateY(-10px) rotate(1deg);  }
        }
        @keyframes float-b {
          0%,100% { transform: translateY(0px)  rotate(0deg);  }
          50%     { transform: translateY(-6px) rotate(-1deg); }
        }
        @keyframes float-c {
          0%,100% { transform: translateY(0px)  rotate(0deg); }
          50%     { transform: translateY(-8px) rotate(1.5deg); }
        }
        .float-a { animation: float-a 5s ease-in-out infinite; }
        .float-b { animation: float-b 6s ease-in-out infinite; }
        .float-c { animation: float-c 4.5s ease-in-out infinite; }

        .anim-fade-up { animation: fade-up 0.7s both; }
        .line-anim    { animation: line-grow 0.8s both; }

        /* Scattered grid offsets on md+ */
        @media (min-width: 768px) {
          .card-0 { margin-top: 0rem; }
          .card-1 { margin-top: -2rem; }
          .card-2 { margin-top: 1.5rem; }
          .card-3 { margin-top: -1rem; }
          .card-4 { margin-top: 2.5rem; }
          .card-5 { margin-top: 0.5rem; }
          .card-6 { margin-top: -0.5rem; }
          .card-7 { margin-top: 1rem; }
        }
      `}</style>

      <section
        ref={ref}
        className="font-body relative bg-[#1C1C1D] overflow-hidden py-24 lg:py-32"
      >
        {/* ─── Background atmosphere ─── */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#78B800]/4 blur-[160px] pointer-events-none" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-[#78B800]/3 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full bg-[#78B800]/3 blur-[100px] pointer-events-none" />

        {/* Fine grid */}
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Diagonal decorative lines */}
        <div className="absolute top-[10%] left-[-5%] w-[50%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/15 to-transparent rotate-[-18deg] pointer-events-none" />
        <div className="absolute bottom-[12%] right-[-5%] w-[45%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/10 to-transparent rotate-[-18deg] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ─── Section Header ─── */}
          <div className="text-center mb-16 lg:mb-20">
            {/* Since tag */}
            <div
              className={`inline-flex items-center gap-3 mb-5 transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "0s" }}
            >
              <span className={`h-[1px] bg-[#78B800] ${visible ? "line-anim" : "w-0"}`} style={{ animationDelay: "0.1s" }} />
              <span className="text-[#78B800] text-[10px] font-semibold tracking-[0.4em] uppercase">
                Since 2010
              </span>
              <span className={`h-[1px] bg-[#78B800] ${visible ? "line-anim" : "w-0"}`} style={{ animationDelay: "0.1s" }} />
            </div>

            {/* Main headline */}
            <h2
              className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight max-w-4xl mx-auto transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "0.1s" }}
            >
              Every Stay Comes With
              <br />
              <em className="not-italic text-[#78B800]">World-Class</em> Amenities
            </h2>

            {/* Subtext */}
            <p
              className={`mt-5 text-white/40 text-base sm:text-lg font-light max-w-xl mx-auto leading-relaxed transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "0.18s" }}
            >
              From 120+ cities worldwide, our partner hotels deliver exceptional
              experiences — tailored to every kind of traveller.
            </p>
          </div>

          {/* ─── Cards Grid ─── */}
          {/* Mobile: 2-col uniform grid */}
          {/* Tablet+: 4-col staggered/scattered layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 items-start">
            {AMENITIES.map((item, i) => {
              const floatClass = i % 3 === 0 ? "float-a" : i % 3 === 1 ? "float-b" : "float-c";
              return (
                <div key={item.id} className={`card-${i} ${floatClass}`}>
                  <AmenityCard item={item} pos={POSITIONS[i]} visible={visible} />
                </div>
              );
            })}
          </div>

          {/* ─── Bottom CTA strip ─── */}
          <div
            className={`mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "0.65s" }}
          >
            {/* Stats pills */}
            {[
              { num: "120+", label: "Cities" },
              { num: "3,200+", label: "Partner Hotels" },
              { num: "2.4M+", label: "Happy Guests" },
            ].map(({ num, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/4 border border-white/6 hover:border-[#78B800]/30 transition-all duration-300"
              >
                <span className="text-[#78B800] font-bold text-base">{num}</span>
                <span className="text-white/40 text-xs tracking-widest uppercase">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}