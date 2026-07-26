import React from 'react';
import DeleteHotelButton from '../../../component/hotelTriggering/DeleteHotelButton';
import EditHotelButton from '../../../component/hotelTriggering/EditHotelButton';

export interface THotel {
  _id: string;
  name: string;
  address?: { street?: string; city?: string; country?: string };
  city?: string;
  country?: string;
  stars: number;
  rating: number;
}

// 1. Turned into a direct async function to fetch directly on the server
export default async function HotelTableTrigger() {
  let hotels: THotel[] = [];
  let errorMsg: string | null = null;

  try {
    // Next.js components executing on the server use server-side environment variables
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
    
    // We add cache configuration to keep performance optimized
    const res = await fetch(`${backendUrl}/api/v1/hotels`, {
      next: { revalidate: 0 } // Keeps data real-time, matching your previous client-side live behaviors
    });
    
    if (!res.ok) throw new Error('Failed to retrieve hotel data from server.');
    
    const json = await res.json();
    const extractedArray = json?.data?.result || json?.data || [];
    hotels = Array.isArray(extractedArray) ? extractedArray : [];
  } catch (err: any) {
    errorMsg = err?.message || 'Something went wrong fetching hotels.';
  }

  // Server-side Error UI Display Boundary
  if (errorMsg) {
    return (
      <div className="w-full p-8 text-center text-red-400 bg-[#1C1C1D] rounded-3xl border border-red-500/20 font-['Inter',sans-serif]">
        <p className="text-sm font-medium">⚠️ Server-Side Fetch Error: {errorMsg}</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#1C1C1D] text-white font-['Inter',sans-serif] p-6 rounded-3xl border border-white/5 shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
      <div className="mb-6">
        <h2 className="font-['Playfair_Display',serif] text-[48px] font-bold text-white tracking-tight leading-tight">Find Your Perfect Hotel</h2>
        <p className="text-white/40 text-sm mt-1">Managing {hotels.length} luxury properties global properties.</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/5 bg-black/20">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase">Hotel Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase">City</th>
              <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase">Country</th>
              <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase text-center">Stars</th>
              <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase text-center">Rating</th>
              <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {hotels.map((hotel) => (
              <tr key={hotel._id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4 font-['Playfair_Display',serif] text-[18px] font-medium text-white group-hover:text-[#78B800] transition-colors">{hotel.name}</td>
                <td className="px-6 py-4 text-sm text-white/70">{hotel.city || hotel.address?.city || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-white/70">{hotel.country || hotel.address?.country || 'N/A'}</td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-flex gap-0.5 text-amber-400">
                    {Array.from({ length: Math.min(5, hotel.stars || 0) }).map((_, idx) => <span key={idx}>★</span>)}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-block px-2.5 py-1 text-xs font-bold rounded-lg bg-[#78B800]/10 text-[#78B800] border border-[#78B800]/20">
                    {hotel.rating?.toFixed(1) || '0.0'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap space-x-2">
                  {/* Buttons remain active standalone Client interactive items via their internal declarations */}
                  <EditHotelButton hotelId={hotel._id} />
                  <DeleteHotelButton hotelId={hotel._id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
