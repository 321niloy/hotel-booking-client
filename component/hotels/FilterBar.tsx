'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useUpdateParams } from '../../hooks/useUpdateParams';

const Search = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" // Fixed incomplete svg xmlns string path
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

// FIXED: Renamed function from SearchBar to FilterBar to match your page import statement
// 1. ADDED DEFAULT VALUE: initialSearch = "" handles cases where the prop is missing or undefined
export default function FilterBar({ initialSearch = "" }: { initialSearch?: string }) {
  const [focused, setFocused] = useState(false);
  // 2. FALLBACK SECURITY: Guard state initialization
  const [query, setQuery] = useState(initialSearch || ""); 
  const { setParam } = useUpdateParams();
  
  const angleRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const borderRef = useRef<HTMLDivElement>(null);

  // Sync internal input state safely
  useEffect(() => {
    setQuery(initialSearch || "");
  }, [initialSearch]);

  // Debounce input value changes safely
  useEffect(() => {
    // 3. SAFE GUARDS: Fallback to empty strings if somehow undefined at runtime
    const currentQuery = query || "";
    const currentInitial = initialSearch || "";

    if (currentQuery.trim() === currentInitial.trim()) return;

    const delayTimer = setTimeout(() => {
      setParam('search', currentQuery.trim());
    }, 400); 

    return () => clearTimeout(delayTimer);
  }, [query, initialSearch, setParam]);

  // ... rest of your code remains exactly the same


  return (
    <div className="w-full bg-[#111112] py-8 font-sans">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative rounded-xl" style={{ padding: '1.5px' }}>
          <div ref={borderRef} className="absolute inset-0 rounded-xl transition-opacity duration-500" style={{ opacity: focused ? 1 : 0, WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} />
          <div className="absolute inset-0 rounded-xl transition-opacity duration-500 blur-md" style={{ opacity: focused ? 0.4 : 0 }} />
          <div className="absolute inset-0 rounded-xl border border-white/[0.07] transition-opacity duration-300" style={{ opacity: focused ? 0 : 1 }} />
          <div className={`relative bg-[#1a1a1b] rounded-xl flex items-center gap-3 px-4 py-3.5 border transition-all duration-300 ${focused ? 'border-lime-500/80' : 'border-lime-950/40'}`}>
            <Search className={`w-4 h-4 flex-shrink-0 transition-colors duration-200 ${focused ? 'text-lime-400' : 'text-neutral-600'}`} />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Search hotels, cities, destinations…"
              className="flex-1 bg-transparent text-white placeholder-neutral-600 text-[14px] outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-[10px] font-bold tracking-widest uppercase text-neutral-600 hover:text-white transition-colors">
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
