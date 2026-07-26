// app/dashboard/rooms/add/page.tsx
// ─────────────────────────────────────────────────────────────
// SERVER COMPONENT — fetches hotels list on the server.
// The interactive form is isolated in AddRoomForm (client).
// ─────────────────────────────────────────────────────────────

import { AddRoomForm } from "../../../component/rooms/AddRoomForm";

/* ── Types ── */
export type THotel = {
  _id: string;
  name: string;
  city: string;
  country: string;
};

/* ── Server-side hotel fetch ── */
async function getHotels(): Promise<THotel[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/hotels/`, {
      next: { revalidate: 60 }, // re-fetch every 60s, no full SSR hit every request
    });
    if (!res.ok) return [];
    const json = await res.json();
    // API shape: { success, message, data: { meta, result: THotel[] } }
    return json?.data?.result ?? [];
  } catch {
    return [];
  }
}

/* ── Page ── */
export default async function AddRoomPage() {
  const hotels = await getHotels();

  return (
    <div className="min-h-screen bg-[#1C1C1D] relative overflow-hidden">

      {/* Background atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#78B800]/5 blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#78B800]/4 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">

        {/* ── Header ── */}
        <div className="mb-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-white/25 mb-6 font-medium tracking-wide">
            <a href="/dashboard" className="hover:text-white transition-colors duration-200">Dashboard</a>
            <span className="text-white/10">/</span>
            <a href="/dashboard/rooms" className="hover:text-white transition-colors duration-200">Rooms</a>
            <span className="text-white/10">/</span>
            <span className="text-[#78B800]">Add Room</span>
          </nav>

          {/* Label */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[#78B800] rounded-full" />
            <span className="text-[#78B800] text-[10px] font-bold tracking-[0.4em] uppercase">
              Room Management
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-4xl sm:text-5xl font-bold text-white leading-tight tracking-tight mb-3"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Add a New{" "}
            <em className="not-italic text-[#78B800]">Room</em>
          </h1>
          <p className="text-white/35 text-sm sm:text-base font-light leading-relaxed max-w-lg">
            Fill in the details below to list a new room under a partner hotel.
            All fields marked <span className="text-[#78B800]">*</span> are required.
          </p>
        </div>

        {/* ── Form (client component) ── */}
        <AddRoomForm hotels={hotels} />

      </div>
    </div>
  );
}