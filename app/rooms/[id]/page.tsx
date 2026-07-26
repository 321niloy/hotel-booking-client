// app/rooms/[id]/page.tsx
// SERVER COMPONENT — no "use client" needed

import BookNowButton from "@/component/BookNowButton/BookNowButton";
import Link from "next/link";

/* ─────────────────────────────────────
   TYPES
───────────────────────────────────── */
type TRoom = {
  _id: string;
  hotelId: string;
  roomNumber: string;
  type: "Single" | "Double" | "Suite";
  pricePerNight: number;
  maxGuests: number;
  isDeleted: boolean;
};

type TParams = {
  params: Promise<{ id: string }>;
};

/* ─────────────────────────────────────
   ROOM TYPE CONFIG
   Maps room type → image, description,
   amenities, badge colour
───────────────────────────────────── */
const ROOM_CONFIG: Record<
  string,
  {
    img: string;
    tagline: string;
    amenities: string[];
    badge: string;
    badgeClass: string;
    accentClass: string;
  }
> = {
  Single: {
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    tagline: "Refined solitude. Everything you need, nothing you don't.",
    amenities: ["King Bed", "City View", "Free WiFi", "Smart TV", "Minibar"],
    badge: "Single",
    badgeClass: "bg-blue-500/15 text-blue-300 border-blue-400/25",
    accentClass: "text-blue-400",
  },
  Double: {
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    tagline: "Space for two. Comfort for a lifetime of memories.",
    amenities: ["2 Queen Beds", "Garden View", "Free WiFi", "Smart TV", "Bathtub", "Minibar"],
    badge: "Double",
    badgeClass: "bg-purple-500/15 text-purple-300 border-purple-400/25",
    accentClass: "text-purple-400",
  },
  Suite: {
    img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    tagline: "Where luxury becomes your daily standard.",
    amenities: ["King Bed", "Ocean View", "Butler Service", "Private Lounge", "Jacuzzi", "Free WiFi", "Smart TV"],
    badge: "Suite",
    badgeClass: "bg-[#78B800]/15 text-[#78B800] border-[#78B800]/25",
    accentClass: "text-[#78B800]",
  },
};

const DEFAULT_CONFIG = {
  img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
  tagline: "A premium stay crafted for your comfort.",
  amenities: ["Queen Bed", "City View", "Free WiFi", "Smart TV"],
  badge: "Room",
  badgeClass: "bg-white/10 text-white/60 border-white/15",
  accentClass: "text-white",
};

/* ─────────────────────────────────────
   STAR RATING (static, could come from DB)
───────────────────────────────────── */
function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="w-3 h-3"
          fill={i < count ? "#78B800" : "none"}
          stroke="#78B800"
          strokeWidth="1.5"
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────
   SINGLE ROOM CARD
───────────────────────────────────── */
function RoomCard({ room, index }: { room: TRoom; index: number }) {
  const cfg = ROOM_CONFIG[room.type] ?? DEFAULT_CONFIG;
  const starCount = room.type === "Suite" ? 5 : room.type === "Double" ? 4 : 3;

  return (
    <article
      className="group flex flex-col rounded-3xl overflow-hidden border border-white/5 bg-[#222324] hover:border-[#78B800]/30 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_30px_rgba(120,184,0,0.07)] hover:-translate-y-1 transition-all duration-500"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* ── Image ── */}
      <div className="relative h-56 overflow-hidden flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cfg.img}
          alt={`${room.type} room ${room.roomNumber}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#222324] via-[#222324]/30 to-transparent" />

        {/* Top-left: Room number badge */}
        <div className="absolute top-4 left-4">
          <div className="flex items-center gap-1.5 bg-[#1C1C1D]/80 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5">
            <svg viewBox="0 0 24 24" fill="none" stroke="#78B800" strokeWidth="1.8" className="w-3 h-3">
              <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M8 10h2v4H8zM14 10h2v4h-2z"/>
            </svg>
            <span className="text-white text-[10px] font-bold tracking-widest uppercase">
              Room {room.roomNumber}
            </span>
          </div>
        </div>

        {/* Top-right: Type badge */}
        <div className="absolute top-4 right-4">
          <span className={`text-[9px] font-black tracking-[0.3em] uppercase px-3 py-1.5 rounded-full border backdrop-blur-sm ${cfg.badgeClass}`}>
            {cfg.badge}
          </span>
        </div>

        {/* Bottom-left: Stars */}
        <div className="absolute bottom-4 left-4">
          <Stars count={starCount} />
        </div>

        {/* Bottom-right: Max guests */}
        <div className="absolute bottom-4 right-4">
          <div className="flex items-center gap-1 bg-[#1C1C1D]/70 backdrop-blur-sm border border-white/8 rounded-full px-2.5 py-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3 h-3 text-white/50">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span className="text-white/50 text-[10px] font-semibold">Up to {room.maxGuests}</span>
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="flex flex-col flex-1 p-6">

        {/* Room title + tagline */}
        <div className="mb-4">
          <h2
            className="text-2xl font-bold text-white leading-tight mb-1 group-hover:text-white transition-colors"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {room.type} Premium
          </h2>
          <p className="text-white/40 text-sm font-light leading-relaxed italic">
            "{cfg.tagline}"
          </p>
        </div>

        {/* Amenity tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {cfg.amenities.map((a) => (
            <span
              key={a}
              className="text-[9px] text-white/40 border border-white/8 rounded-full px-2.5 py-1 group-hover:border-white/14 transition-colors duration-300"
            >
              {a}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="flex-1" />
        <div className="h-[1px] bg-gradient-to-r from-[#78B800]/20 via-white/6 to-transparent mb-5" />

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="block text-[9px] text-white/25 tracking-[0.25em] uppercase font-bold mb-0.5">
              Per Night
            </span>
            <div className="flex items-baseline gap-1">
              <span className={`text-3xl font-bold leading-none ${cfg.accentClass}`}
                style={{ fontFamily: "Georgia, serif" }}>
                ${room.pricePerNight}
              </span>
              <span className="text-white/25 text-xs">/night</span>
            </div>
          </div>
            <BookNowButton 
              roomId={room._id} 
              hotelId={room.hotelId} 
              pricePerNight={room.pricePerNight} 
            />
        </div>
      </div>

      {/* Bottom green accent on hover */}
      <div className="h-[2px] bg-gradient-to-r from-[#78B800]/60 to-[#78B800] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </article>
  );
}

/* ─────────────────────────────────────
   EMPTY STATE
───────────────────────────────────── */
function EmptyState({ hotelId }: { hotelId: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-28 text-center">
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-3xl bg-[#78B800]/8 border border-[#78B800]/15 flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" stroke="#78B800" strokeWidth="1.2" className="w-10 h-10 opacity-60">
            <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M8 10h2v4H8zM14 10h2v4h-2z"/>
          </svg>
        </div>
        {/* Decorative rings */}
        <div className="absolute inset-0 rounded-3xl border border-[#78B800]/8 scale-125 animate-pulse" />
      </div>

      <h3
        className="text-3xl font-bold text-white mb-3"
        style={{ fontFamily: "Georgia, serif" }}
      >
        No rooms available
      </h3>
      <p className="text-white/35 text-base font-light max-w-sm leading-relaxed mb-8">
        This partner hotel doesn't have any active rooms online right now. Check back soon or explore other properties.
      </p>

      <Link
        href="/hotels"
        className="flex items-center gap-2 bg-[#78B800]/15 border border-[#78B800]/25 text-[#78B800] font-semibold text-sm px-7 py-3.5 rounded-xl hover:bg-[#78B800]/20 transition-all duration-300"
      >
        Browse All Hotels
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </Link>
    </div>
  );
}

/* ─────────────────────────────────────
   PAGE
───────────────────────────────────── */
export default async function RoomsPage({ params }: TParams) {
  const { id } = await params;

  /* ── Fetch ── */
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/rooms/${id}`,
    { cache: "no-store" }
  );
  const roomsData = await res.json();
  const rooms: TRoom[] = roomsData?.data || [];

  /* ── Stats ── */
  const lowestPrice  = rooms.length ? Math.min(...rooms.map((r) => r.pricePerNight)) : 0;
  const totalGuests  = rooms.reduce((s, r) => s + r.maxGuests, 0);
  const suiteCount   = rooms.filter((r) => r.type === "Suite").length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');

        @keyframes fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes line-grow {
          from { width: 0; }
          to   { width: 3rem; }
        }
        @keyframes card-in {
          from { opacity: 0; transform: translateY(32px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .anim-fade-up { animation: fade-up 0.7s both; }
        .anim-card    { animation: card-in 0.65s both; }
        .line-grow    { animation: line-grow 0.9s both; }
      `}</style>

      <div
        className="min-h-screen bg-[#1C1C1D] text-white overflow-x-hidden"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* ── Background atmosphere ── */}
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#78B800]/4 blur-[140px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#78B800]/3 blur-[120px]" />
          {/* Fine grid */}
          <div
            className="absolute inset-0 opacity-[0.018]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">

          {/* ══════════════════════════════
              HEADER
          ══════════════════════════════ */}
          <div className="mb-16 anim-fade-up">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-white/30 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/hotels" className="hover:text-white transition-colors">Hotels</Link>
              <span>/</span>
              <span className="text-[#78B800]">Rooms</span>
            </nav>

            {/* Label */}
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] bg-[#78B800] rounded-full line-grow" style={{ animationDelay: "0.1s" }} />
              <span className="text-[#78B800] text-[10px] font-bold tracking-[0.4em] uppercase">
                Room Selection
              </span>
              <span className="h-[2px] bg-[#78B800] rounded-full line-grow" style={{ animationDelay: "0.1s" }} />
            </div>

            {/* Title */}
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.04] tracking-tight mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Choose Your
              <br />
              <em className="not-italic text-[#78B800]">Perfect Room</em>
            </h1>

            <p className="text-white/40 text-base sm:text-lg font-light max-w-xl leading-relaxed">
              Hand-picked rooms for Hotel{" "}
              <span className="text-[#78B800] font-mono bg-[#78B800]/8 border border-[#78B800]/15 px-2 py-0.5 rounded text-sm">
                {id}
              </span>{" "}
              — every detail considered for your comfort.
            </p>

            {/* Stats strip */}
            {rooms.length > 0 && (
              <div className="flex flex-wrap items-center gap-6 mt-8 pt-8 border-t border-white/5">
                {[
                  { num: rooms.length,       label: "Rooms Available" },
                  { num: `$${lowestPrice}`,  label: "From per Night" },
                  { num: totalGuests,        label: "Max Total Guests" },
                  { num: suiteCount,         label: "Suites" },
                ].map(({ num, label }) => (
                  <div key={label} className="flex flex-col">
                    <span
                      className="text-2xl font-bold text-white leading-none"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      {num}
                    </span>
                    <span className="text-white/25 text-[10px] tracking-[0.22em] uppercase mt-1">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ══════════════════════════════
              EMPTY STATE
          ══════════════════════════════ */}
          {rooms.length === 0 && <EmptyState hotelId={id} />}

          {/* ══════════════════════════════
              ROOM GRID
          ══════════════════════════════ */}
          {rooms.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map((room, i) => (
                <div
                  key={room._id}
                  className="anim-card"
                  style={{ animationDelay: `${i * 0.09}s` }}
                >
                  <RoomCard room={room} index={i} />
                </div>
              ))}
            </div>
          )}

          {/* ══════════════════════════════
              BOTTOM CTA STRIP
          ══════════════════════════════ */}
          {rooms.length > 0 && (
            <div className="mt-20 relative overflow-hidden rounded-3xl border border-[#78B800]/15 bg-gradient-to-br from-[#78B800]/8 via-[#1C1C1D] to-[#78B800]/4 p-10 sm:p-14 text-center">
              {/* Decorative blobs */}
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#78B800]/8 blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#78B800]/6 blur-[60px] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#78B800] animate-pulse" />
                  <span className="text-[#78B800] text-[10px] font-bold tracking-[0.4em] uppercase">
                    Need Help Choosing?
                  </span>
                </div>
                <h3
                  className="text-3xl sm:text-4xl font-bold text-white mb-3"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Not sure which room fits?
                </h3>
                <p className="text-white/40 text-base font-light mb-8 max-w-md mx-auto leading-relaxed">
                  Our 24/7 concierge team can help you find the perfect match for your stay, dates, and budget.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    href="/contact"
                    className="relative overflow-hidden group flex items-center gap-2 bg-[#78B800] hover:bg-[#89d100] text-[#1C1C1D] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-[0_0_35px_rgba(120,184,0,0.45)] hover:scale-[1.02]"
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-15deg]" />
                    <span className="relative z-10">Talk to Concierge</span>
                  </Link>
                  <Link
                    href="/hotels"
                    className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 text-white/50 hover:text-white text-sm font-medium transition-all duration-300"
                  >
                    Browse More Hotels
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}