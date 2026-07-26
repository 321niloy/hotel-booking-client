import Link from 'next/link';
import React from 'react';

// ==========================================
// SVG Icon Components
// ==========================================
interface IconProps { className?: string; }
const StarIcon = ({ className = "" }: IconProps) => (<svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>);
const MapPinIcon = ({ className = "" }: IconProps) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-4.35 7-11a7 7 0 10-14 0c0 6.65 7 11 7 11z" /><circle cx="12" cy="10" r="2" strokeWidth="2" /></svg>);
const HeartIcon = ({ className = "" }: IconProps) => (<svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12 21s-8-4.6-8-11a5 5 0 019-3 5 5 0 019 3c0 6.4-8 11-8 11z" /></svg>);
const ArrowRightIcon = ({ className = "" }: IconProps) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7" /></svg>);

// ==========================================
// Interfaces
// ==========================================
interface AddressObject {
  street?: string;
  city?: string;
  country?: string;
}

interface Hotel {
  id?: number | string;
  _id?: number | string; // Keeps map keys safe if backend uses MongoDB database IDs
  name: string;
  city: string;
  country: string;
  stars: number;
  price: number;
  rating: number;
  reviews: number;
  rooms: number;
  type: string;
  amenities: string[];
  img: string;
  address: string | AddressObject; // 💡 FIXED: Address can be a string or an Object
  desc: string;
}

interface HotelGridProps {
  hotels: Hotel[];
  currentPage: number;
  totalPages: number;
  totalResults: number;
}

export default function HotelsGrid({ hotels, currentPage, totalPages, totalResults }: HotelGridProps) {
  
  // Helper helper to convert string or nested object safely into text
  const formatAddress = (address: string | AddressObject) => {
    if (!address) return '';
    if (typeof address === 'string') return address;
    
    // Fallback if address is an object with {street, city, country}
    const parts = [address.street, address.city, address.country].filter(Boolean);
    return parts.join(', ');
  };

  return (
    <section className="w-full bg-[#1C1C1D] text-white py-2 font-['Inter',sans-serif]">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Results Metadata Line */}
        <div className="flex items-center justify-between text-xs text-neutral-400 font-medium tracking-wide mb-6 border-b border-neutral-800/60 pb-4">
          <div className="flex items-center gap-1.5">
            <span className="text-white font-semibold">{totalResults}</span>
            <span>{totalResults === 1 ? 'hotel' : 'hotels'} found</span>
          </div>
          {hotels.length > 0 && (
            <div>
              <span>Page {currentPage} of {totalPages}</span>
            </div>
          )}
        </div>

        {/* Empty Search Fallback */}
        {hotels.length === 0 && (
          <div className="text-center py-20 border border-dashed border-neutral-800 rounded-2xl bg-[#242426]/30">
            <p className="text-neutral-500 text-sm">No accommodation properties found matching your selection.</p>
          </div>
        )}

        {/* Core Layout Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {hotels.map((hotel) => (
            <div key={String(hotel._id || hotel.id)} className="bg-[#242426] rounded-2xl border border-neutral-800/70 overflow-hidden flex flex-col justify-between group hover:border-neutral-700/80 transition-all duration-300">
              <div className="relative w-full h-[220px] bg-neutral-900 overflow-hidden">
                <img src={hotel.img} alt={hotel.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"/>
                <div className="absolute inset-0 bg-gradient-to-t from-[#242426]/90 via-transparent to-black/30"></div>
                <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                  <div className="flex items-center gap-0.5 bg-black/40 backdrop-blur-md rounded-lg px-2 py-1 border border-white/10">
                    {Array.from({ length: hotel.stars || 0 }).map((_, i) => <StarIcon key={i} className="w-3 h-3 fill-[#78B800] text-[#78B800]" />)}
                  </div>
                  <span className="self-start text-[9px] font-black uppercase tracking-widest text-[#78B800] bg-[#2d3a14]/90 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#78B800]/20">{hotel.type}</span>
                </div>
                <button className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-xl text-neutral-400 hover:text-rose-500 hover:bg-black/60 border border-white/10 transition-all">
                  <HeartIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="mb-3">
                  <h4 className="text-2xl font-serif text-white font-medium tracking-tight mb-1 group-hover:text-[#78B800] transition-colors line-clamp-1">{hotel.name}</h4>
                  <div className="flex items-center gap-1.5 text-neutral-400 text-xs">
                    <MapPinIcon className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
                    {/* 💡 FIXED: Uses the helper function to safely format the address object text string */}
                    <span className="line-clamp-1 text-[#a3a3a6]">{formatAddress(hotel.address)}</span>
                  </div>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed font-light mb-4 line-clamp-2">{hotel.desc}</p>
                <div className="flex items-center justify-between pt-4 border-t border-neutral-800/50 mt-auto">
                  <div className="flex flex-col">
                    <div className="flex items-baseline gap-1"><span className="text-2xl font-bold text-[#78B800]">${hotel.price}</span><span className="text-xs text-neutral-500">/night</span></div>
                  </div>
                  <Link href={`/rooms/${hotel._id}`} className="flex items-center gap-2 bg-[#78B800] text-black hover:bg-[#8cd200] font-medium text-sm px-4 py-2.5 rounded-xl transition-all shadow-md active:scale-95 group/btn">
                    <span>ALL ROOMS</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
