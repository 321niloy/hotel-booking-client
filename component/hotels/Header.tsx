import React from 'react';

export default function ExploreHotels() {
  return (
    <header className="w-full bg-[#121212] text-white py-12 px-6 md:px-12 font-sans selection:bg-lime-500 selection:text-black">
      {/* Grid container to match the layout structure */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        
        {/* Left Side: Copy and Details */}
        <div className="space-y-4 max-w-xl">
          {/* Top Tagline */}
          <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#A3A3A3]">
            <span className="w-6 h-[1px] bg-lime-500"></span>
            <span>120+ CITIES</span>
            <span className="w-6 h-[1px] bg-lime-500"></span>
          </div>

          {/* Main Typography Header */}
          <h1 className="text-4xl md:text-5xl font-serif tracking-tight font-medium">
            Explore <span className="text-[#7CB305]">Hotels</span>
          </h1>

          {/* Subtext description */}
          <p className="text-sm md:text-base text-[#8C8C8C] leading-relaxed font-light">
            18+ verified hotels across 8 cities — search, filter, and book in seconds.
          </p>
        </div>

        {/* Right Side: Quick Stats Badges */}
        <div className="flex items-center gap-8 md:gap-10 self-start md:self-end">
          {/* Stat 1 */}
          <div className="text-center md:text-left">
            <span className="block text-xl md:text-2xl font-semibold tracking-tight">16+</span>
            <span className="block text-[9px] font-bold uppercase tracking-widest text-[#595959] mt-0.5">Hotels</span>
          </div>

          {/* Stat 2 */}
          <div className="text-center md:text-left">
            <span className="block text-xl md:text-2xl font-semibold tracking-tight">9+</span>
            <span className="block text-[9px] font-bold uppercase tracking-widest text-[#595959] mt-0.5">Cities</span>
          </div>

          {/* Stat 3 */}
          <div className="text-center md:text-left">
            <span className="block text-xl md:text-2xl font-semibold tracking-tight">24/7</span>
            <span className="block text-[9px] font-bold uppercase tracking-widest text-[#595959] mt-0.5">Support</span>
          </div>
        </div>

      </div>
    </header>
  );
}
