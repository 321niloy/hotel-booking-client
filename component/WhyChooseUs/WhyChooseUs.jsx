"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

/* ─── Icons ─── */
const TransportIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M8 40l6-6 10 2 14-18 6 3-10 18 8-1 4 4-14 4-4 4-6-3 2-8-8 2-8-1z"/>
    <line x1="8" y1="52" x2="56" y2="52"/>
  </svg>
);
const FoodIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M20 12v12a8 8 0 0 0 16 0V12"/>
    <line x1="28" y1="24" x2="28" y2="52"/>
    <path d="M44 12c0 0 4 6 4 14s-4 10-4 10v16"/>
    <line x1="16" y1="18" x2="16" y2="12"/>
    <line x1="24" y1="18" x2="24" y2="12"/>
  </svg>
);
const PoolIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M8 44c4 0 4-4 8-4s4 4 8 4 4-4 8-4 4 4 8 4 4-4 8-4"/>
    <path d="M8 52c4 0 4-4 8-4s4 4 8 4 4-4 8-4 4 4 8 4 4-4 8-4"/>
    <line x1="22" y1="16" x2="22" y2="36"/>
    <line x1="42" y1="16" x2="42" y2="36"/>
    <line x1="22" y1="26" x2="42" y2="26"/>
    <circle cx="32" cy="13" r="4"/>
  </svg>
);
const SpaIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M32 10c0 0-16 12-16 26a16 16 0 0 0 32 0c0-14-16-26-16-26z"/>
    <path d="M32 20c-5 7-7 12-7 16a7 7 0 0 0 14 0c0-4-2-9-7-16z"/>
    <path d="M16 26C10 23 4 24 2 30c6 3 12 2 14-4z"/>
    <path d="M48 26c6-3 12-2 14 4-6 3-12 2-14-4z"/>
  </svg>
);
const ConciergeIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M12 52c0-11 9-20 20-20s20 9 20 20"/>
    <circle cx="32" cy="22" r="10"/>
    <path d="M8 52h48"/>
    <path d="M28 32l4 8 4-8"/>
  </svg>
);
const SecurityIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M32 8l-20 8v14c0 12 8 22 20 26 12-4 20-14 20-26V16L32 8z"/>
    <polyline points="24,32 30,38 42,26"/>
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#78B800" strokeWidth="2.5" className="w-3.5 h-3.5 flex-shrink-0">
    <polyline points="20,6 9,17 4,12"/>
  </svg>
);

/* ─── Feature data ─── */
const FEATURES = [
  {
    id: 1,
    icon: <TransportIcon />,
    title: "Easy & Free Transport",
    desc: "Seamless airport pickups, city transfers, and shuttle services included with every booking — no hidden charges, ever.",
    highlight: false,
  },
  {
    id: 2,
    icon: <FoodIcon />,
    title: "Clean & Fresh Dining",
    desc: "Farm-to-table menus curated by world-class chefs. Breakfast, in-room dining, and rooftop restaurants available 24/7.",
    highlight: true,
  },
  {
    id: 3,
    icon: <PoolIcon />,
    title: "Pools & Recreation",
    desc: "Infinity pools, heated spas, kids' play zones, and fitness centres — every property is built around your wellbeing.",
    highlight: false,
  },
  {
    id: 4,
    icon: <SpaIcon />,
    title: "Spa & Wellness",
    desc: "Award-winning spa therapists, yoga decks, and meditation gardens in 80% of our partner hotels worldwide.",
    highlight: false,
  },
  {
    id: 5,
    icon: <ConciergeIcon />,
    title: "24/7 Concierge",
    desc: "Dedicated local experts ready round the clock to arrange tours, reservations, and bespoke city experiences.",
    highlight: false,
  },
  {
    id: 6,
    icon: <SecurityIcon />,
    title: "Safe & Verified",
    desc: "Every listing is physically verified. Your safety, privacy, and comfort are non-negotiable commitments.",
    highlight: false,
  },
];

const BULLETS = [
  "120+ cities, 3,200+ verified hotels",
  "Instant confirmation & free cancellation",
  "Best-price guarantee on every booking",
  "24/7 multilingual support team",
];

/* ─── Feature Row Item ─── */
function FeatureItem({ item, index, visible }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`
        group relative flex gap-5 p-5 rounded-2xl cursor-default
        transition-all duration-700 border
        ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}
        ${hovered
          ? item.highlight
            ? "border-[#78B800]/60 shadow-[0_8px_40px_rgba(120,184,0,0.25)]"
            : "border-[#78B800]/30 shadow-[0_8px_30px_rgba(120,184,0,0.12)]"
          : item.highlight
            ? "border-[#78B800]/25 bg-[#78B800]/6"
            : "border-white/5 bg-white/[0.02]"
        }
      `}
      style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Icon bubble */}
      <div
        className={`
          flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center
          transition-all duration-400
          ${item.highlight || hovered
            ? "bg-[#78B800] text-[#1C1C1D] shadow-[0_4px_20px_rgba(120,184,0,0.4)]"
            : "bg-white/5 text-[#78B800] border border-white/8"
          }
        `}
      >
        {item.icon}
      </div>

      {/* Text */}
      <div className="flex flex-col justify-center min-w-0">
        <h4
          className={`font-semibold text-base leading-tight mb-1.5 transition-colors duration-300 ${
            hovered ? "text-white" : "text-white/85"
          }`}
        >
          {item.title}
        </h4>
        <p className="text-white/38 text-sm leading-relaxed font-light">
          {item.desc}
        </p>
      </div>

      {/* Active dot */}
      {item.highlight && (
        <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#78B800] animate-pulse" />
      )}

      {/* Hover left bar */}
      <div
        className={`absolute left-0 top-4 bottom-4 w-[3px] bg-[#78B800] rounded-full transition-all duration-400 ${
          hovered ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
        } origin-center`}
      />
    </div>
  );
}

/* ─── Main Component ─── */
export default function WhyChooseUs() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family:'Cormorant Garamond',serif; }
        .font-body    { font-family:'DM Sans',sans-serif; }

        @keyframes fade-up {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes fade-left {
          from { opacity:0; transform:translateX(-32px); }
          to   { opacity:1; transform:translateX(0); }
        }
        @keyframes line-grow-h {
          from { width:0; }
          to   { width:100%; }
        }
        @keyframes counter-up {
          from { opacity:0; transform:translateY(12px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes shimmer-btn {
          0%   { transform:translateX(-100%) skewX(-15deg); }
          100% { transform:translateX(250%) skewX(-15deg); }
        }
        @keyframes plane-fly {
          0%   { transform:translate(0,0) rotate(0deg); opacity:.08; }
          50%  { opacity:.14; }
          100% { transform:translate(60px,-60px) rotate(8deg); opacity:.04; }
        }
        @keyframes float {
          0%,100% { transform:translateY(0); }
          50%     { transform:translateY(-10px); }
        }
        @keyframes pulse-ring {
          0%   { transform:scale(1);   opacity:.5; }
          100% { transform:scale(1.6); opacity:0; }
        }

        .anim-fade-up   { animation: fade-up  0.7s both; }
        .anim-fade-left { animation: fade-left 0.7s both; }
        .anim-float     { animation: float 5s ease-in-out infinite; }
        .plane-anim     { animation: plane-fly 8s ease-in-out infinite alternate; }
        .pulse-ring     { animation: pulse-ring 2s ease-out infinite; }
      `}</style>

      <section
        ref={ref}
        className="font-body relative bg-[#1C1C1D] py-24 lg:py-32 overflow-hidden"
      >
        {/* ─── Background ─── */}
        {/* Glows */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-[#78B800]/5 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-[#78B800]/4 blur-[120px] pointer-events-none" />

        {/* Diagonal accent lines */}
        <div className="absolute top-[8%] left-[-8%] w-[55%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/12 to-transparent rotate-[-15deg]" />
        <div className="absolute bottom-[10%] right-[-8%] w-[50%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/10 to-transparent rotate-[-15deg]" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.018] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Big watermark airplane */}
        <div className="absolute bottom-8 left-6 text-[#78B800] plane-anim pointer-events-none select-none">
          <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1" className="w-64 h-64 opacity-[0.06]">
            <path d="M20 120l20-20 35 8 50-65 20 10-35 65 28-4 14 14-50 15-14 14-20-10 8-28-28 8-28-7z"/>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

            {/* ════════════════════════════
                LEFT COLUMN — CTA Panel
            ════════════════════════════ */}
            <div
              className={`transition-all duration-800 ${
                visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              {/* Tag */}
              <div className="flex items-center gap-3 mb-5" style={{ transitionDelay: "0s" }}>
                <span className="w-8 h-[2px] bg-[#78B800] rounded-full" />
                <span className="text-[#78B800] text-[10px] font-bold tracking-[0.4em] uppercase">
                  Why Choose Us
                </span>
              </div>

              {/* Headline */}
              <h2
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.06] tracking-tight mb-4"
                style={{ animationDelay: "0.08s" }}
              >
                The Perfect
                <br />
                <em className="not-italic text-[#78B800]">Escape</em> Awaits.
              </h2>

              {/* Sub */}
              <p className="text-white/40 text-base sm:text-lg font-light leading-relaxed mb-8 max-w-md">
                Haven Hotels brings together 3,200+ verified properties across
                120+ cities — every stay crafted to feel like home, wherever in
                the world you are.
              </p>

              {/* Bullet checklist */}
              <ul className="flex flex-col gap-3 mb-10">
                {BULLETS.map((b, i) => (
                  <li
                    key={i}
                    className={`flex items-center gap-3 transition-all duration-500 ${
                      visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
                    }`}
                    style={{ transitionDelay: `${0.25 + i * 0.08}s` }}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#78B800]/15 border border-[#78B800]/30 flex items-center justify-center flex-shrink-0">
                      <CheckIcon />
                    </span>
                    <span className="text-white/60 text-sm font-light">{b}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div
                className={`flex flex-wrap items-center gap-4 transition-all duration-700 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: "0.55s" }}
              >
                {/* Primary */}
                <Link
                  href="/hotels"
                  className="relative overflow-hidden group flex items-center gap-3 bg-[#78B800] hover:bg-[#89d100] text-[#1C1C1D] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(120,184,0,0.5)] hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-15deg]" />
                  <span className="relative z-10">Take a Tour</span>
                  <span className="relative z-10"><ArrowIcon /></span>
                </Link>

                {/* Ghost */}
                <Link
                  href="/about"
                  className="flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium tracking-wide transition-colors duration-300 group"
                >
                  <span>Learn More</span>
                  <span className="w-6 h-[1px] bg-white/30 group-hover:bg-[#78B800] group-hover:w-10 transition-all duration-300" />
                </Link>
              </div>

              {/* Stats row */}
              <div
                className={`mt-12 pt-8 border-t border-white/6 grid grid-cols-3 gap-4 transition-all duration-700 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: "0.65s" }}
              >
                {[
                  { num: "120+",  label: "Cities" },
                  { num: "3.2K+", label: "Hotels" },
                  { num: "2.4M+", label: "Guests" },
                ].map(({ num, label }, i) => (
                  <div key={label} className="flex flex-col">
                    <span className="font-display text-3xl sm:text-4xl font-bold text-white leading-none">
                      {num}
                    </span>
                    <span className="text-white/30 text-[10px] tracking-[0.25em] uppercase mt-1.5 font-semibold">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* ════════════════════════════
                RIGHT COLUMN — Feature list
            ════════════════════════════ */}
            <div className="flex flex-col gap-3">
              {FEATURES.map((item, i) => (
                <FeatureItem key={item.id} item={item} index={i} visible={visible} />
              ))}
            </div>

          </div>

          {/* ─── Bottom trust bar ─── */}
          <div
            className={`mt-20 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "0.75s" }}
          >
            {/* Line */}
            <div className="h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/20 to-transparent mb-8" />

            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
              {[
                { label: "TripAdvisor", badge: "Certificate of Excellence 2024" },
                { label: "Booking.com", badge: "Preferred Partner" },
                { label: "Google", badge: "4.9 ★ Rating" },
                { label: "Forbes",  badge: "Top Travel Platform" },
              ].map(({ label, badge }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1 group cursor-default"
                >
                  <span className="text-white/20 group-hover:text-white/50 text-xs font-bold tracking-[0.25em] uppercase transition-colors duration-300">
                    {label}
                  </span>
                  <span className="text-[#78B800] text-[10px] tracking-widest font-semibold opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}