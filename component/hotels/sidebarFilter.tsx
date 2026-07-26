'use client';
import React, { useEffect, useState } from "react";
import { useUpdateParams } from "../../hooks/useUpdateParams";

// ── Icons ──────────────────────────────────────────────────────────────────────
const ChevronUpIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m18 15-6-6-6 6" />
  </svg>
);

const CheckIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const StarIcon = ({ filled = true }: { filled?: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
    fill={filled ? "#A3E635" : "none"} stroke="#A3E635" strokeWidth="1.5"
    className="w-3.5 h-3.5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

// ── Accordion Section ──────────────────────────────────────────────────────────
// scrollable: adds internal max-h + overflow-y-auto on children wrapper
interface SectionProps {
  title: string;
  badge?: number | string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  scrollable?: boolean;
}

function Section({ title, badge, children, defaultOpen = true, scrollable = false }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-neutral-400 group-hover:text-neutral-200 transition-colors">
            {title}
          </span>
          {badge && (
            <span className="text-[10px] font-semibold bg-lime-400/15 text-lime-400 rounded-full px-2 py-0.5 leading-none">
              {badge}
            </span>
          )}
        </div>
        <ChevronUpIcon className={`w-3.5 h-3.5 text-neutral-600 transition-transform duration-200 ${open ? '' : 'rotate-180'}`} />
      </button>

      {open && (
        <div className={`px-4 pb-4 ${scrollable ? 'max-h-48 overflow-y-auto scrollbar-thin' : ''}`}>
          {children}
        </div>
      )}
    </div>
  );
}

// ── Custom Checkbox ────────────────────────────────────────────────────────────
interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: React.ReactNode;
  sublabel?: string | number;
  icon?: React.ReactNode;
}

function Checkbox({ checked, onChange, label, sublabel, icon }: CheckboxProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group select-none">
      <div
        onClick={onChange}
        className={`relative w-4 h-4 rounded flex-shrink-0 border transition-all duration-150 flex items-center justify-center
          ${checked
            ? 'bg-lime-400 border-lime-400'
            : 'bg-transparent border-neutral-700 group-hover:border-neutral-500'}`}
      >
        {checked && <CheckIcon className="w-2.5 h-2.5 text-black stroke-[3]" />}
      </div>
      {icon && <span className="text-sm leading-none">{icon}</span>}
      <div className="flex-1 flex items-center justify-between">
        <span className={`text-[13px] transition-colors ${checked ? 'text-white font-medium' : 'text-neutral-400 group-hover:text-neutral-200'}`}>
          {label}
        </span>
        {sublabel !== undefined && (
          <span className={`text-[11px] font-medium tabular-nums transition-colors ${checked ? 'text-lime-400' : 'text-neutral-600 group-hover:text-neutral-500'}`}>
            {sublabel}
          </span>
        )}
      </div>
    </label>
  );
}

// ── Range Slider ───────────────────────────────────────────────────────────────
interface PriceSliderProps {
  min?: number;
  max?: number;
  value: [number, number];
  onChange: (next: [number, number]) => void;
}

function PriceSlider({ min = 0, max = 1200, value, onChange }: PriceSliderProps) {
  const [low, high] = value;
  const pct = (v: number) => ((v - min) / (max - min)) * 100;

  const handleLow = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Math.min(Number(e.target.value), high - 50);
    onChange([next, high]);
  };
  const handleHigh = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Math.max(Number(e.target.value), low + 50);
    onChange([low, next]);
  };

  return (
    <div className="mt-1">
      <div className="flex items-center justify-between mb-5">
        <div className="flex flex-col">
          <span className="text-[10px] text-neutral-600 uppercase tracking-widest font-bold mb-1">From</span>
          <span className="text-base font-bold text-white">${low.toLocaleString()}</span>
        </div>
        <div className="h-px w-6 bg-neutral-700" />
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-neutral-600 uppercase tracking-widest font-bold mb-1">To</span>
          <span className="text-base font-bold text-lime-400">${high.toLocaleString()}</span>
        </div>
      </div>

      <div className="relative h-1.5 rounded-full bg-neutral-800">
        <div
          className="absolute h-full rounded-full bg-gradient-to-r from-lime-500 to-lime-400"
          style={{ left: `${pct(low)}%`, right: `${100 - pct(high)}%` }}
        />
        <input type="range" min={min} max={max} step={10} value={low} onChange={handleLow}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-full" style={{ zIndex: low > max - 100 ? 5 : 3 }} />
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-lime-400 shadow-lg shadow-lime-400/20 pointer-events-none"
          style={{ left: `${pct(low)}%` }} />
        <input type="range" min={min} max={max} step={10} value={high} onChange={handleHigh}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-full" style={{ zIndex: 4 }} />
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-lime-400 shadow-lg shadow-lime-400/20 pointer-events-none"
          style={{ left: `${pct(high)}%` }} />
      </div>

      <div className="flex justify-between mt-2">
        <span className="text-[10px] text-neutral-700 font-semibold">${min}</span>
        <span className="text-[10px] text-neutral-700 font-semibold">${max.toLocaleString()}</span>
      </div>
    </div>
  );
}

// ── Data ───────────────────────────────────────────────────────────────────────
type TCity = { name: string; count: number };

const CITIES: TCity[] = [
  { name: 'Paris', count: 5 },
  { name: 'Tokyo', count: 3 },
  { name: 'Dubai', count: 3 },
  { name: 'Bali', count: 2 },
  { name: 'New York', count: 2 },
  { name: 'Santorini', count: 1 },
  { name: 'Marrakech', count: 1 },
  { name: 'Maldives', count: 1 },
];

const HOTEL_TYPES: string[] = ['Luxury', 'Boutique', 'Resort', 'Villa', 'Urban', 'Heritage'];

type TAmenity = { label: string; icon: string };

const AMENITIES: TAmenity[] = [
  { label: 'Pool', icon: '🏊' },
  { label: 'Spa', icon: '💆' },
  { label: 'Gym', icon: '🏋️' },
  { label: 'Restaurant', icon: '🍴' },
  { label: 'Free WiFi', icon: '📶' },
  { label: 'Bar', icon: '🍸' },
  { label: 'Breakfast', icon: '🍳' },
  { label: 'Parking', icon: '🅿️' },
  { label: 'Airport Shuttle', icon: '🚌' },
];


// ── Main Component ─────────────────────────────────────────────────────────────
export default function SidebarFilters() {
  const { setParams, searchParams } = useUpdateParams();
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 600]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  useEffect(() => {
    const city = searchParams.get('city');
    const stars = searchParams.get('stars')?.split(',').map((value) => Number(value.trim())).filter(Boolean) || [];
    const types = searchParams.get('type')?.split(',').map((value) => value.trim()).filter(Boolean) || [];
    const amenities = searchParams.get('amenities')?.split(',').map((value) => value.trim()).filter(Boolean) || [];
    const minPrice = Number(searchParams.get('minPrice') || '0');
    const maxPrice = Number(searchParams.get('maxPrice') || '600');

    setSelectedCity(city);
    setSelectedStars(stars);
    setSelectedTypes(types);
    setSelectedAmenities(amenities);
    setPriceRange([
      Number.isNaN(minPrice) ? 0 : minPrice,
      Number.isNaN(maxPrice) ? 600 : maxPrice,
    ]);
  }, [searchParams]);

  const updateUrlFilters = ({
    city = selectedCity,
    stars = selectedStars,
    type = selectedTypes,
    amenities = selectedAmenities,
    minPrice = priceRange[0],
    maxPrice = priceRange[1],
  }: {
    city?: string | null;
    stars?: number[];
    type?: string[];
    amenities?: string[];
    minPrice?: number;
    maxPrice?: number;
  }) => {
    setParams({
      city: city || null,
      stars: stars.length > 0 ? stars.join(',') : null,
      type: type.length > 0 ? type.join(',') : null,
      minPrice: minPrice > 0 ? minPrice : null,
      maxPrice: maxPrice < 600 ? maxPrice : null,
      amenities: amenities.length > 0 ? amenities.join(',') : null,
    });
  };

  const selectCity = (city: string | null) => {
    setSelectedCity(city);
    updateUrlFilters({ city });
  };

  const toggleStar = (s: number) => {
    const nextStars = selectedStars.includes(s)
      ? selectedStars.filter(x => x !== s)
      : [...selectedStars, s];
    setSelectedStars(nextStars);
    updateUrlFilters({ stars: nextStars });
  };

  const toggleType = (t: string) => {
    const nextTypes = selectedTypes.includes(t)
      ? selectedTypes.filter(x => x !== t)
      : [...selectedTypes, t];
    setSelectedTypes(nextTypes);
    updateUrlFilters({ type: nextTypes });
  };

  const toggleAmenity = (a: string) => {
    const nextAmenities = selectedAmenities.includes(a)
      ? selectedAmenities.filter(x => x !== a)
      : [...selectedAmenities, a];
    setSelectedAmenities(nextAmenities);
    updateUrlFilters({ amenities: nextAmenities });
  };

  const activeCount = [
    selectedCity ? 1 : 0,
    selectedStars.length,
    selectedTypes.length,
    (priceRange[0] > 0 || priceRange[1] < 600) ? 1 : 0,
    selectedAmenities.length,
  ].reduce((a, b) => a + b, 0);

  const reset = () => {
    setSelectedCity(null);
    setSelectedStars([]);
    setSelectedTypes([]);
    setPriceRange([0, 600]);
    setSelectedAmenities([]);
    setParams({ city: null, stars: null, type: null, minPrice: null, maxPrice: null, amenities: null });
  };

  type TChip = { label: string; clear: () => void };

  const chips: TChip[] = [
    ...(selectedCity ? [{ label: selectedCity, clear: () => selectCity(null) }] : []),
    ...selectedStars.map((s): TChip => ({ label: `${s}★`, clear: () => toggleStar(s) })),
    ...selectedTypes.map((t): TChip => ({ label: t, clear: () => toggleType(t) })),
    ...(priceRange[0] > 0 || priceRange[1] < 600 ? [{ label: `$${priceRange[0]}–$${priceRange[1]}`, clear: () => {
      setPriceRange([0, 600]);
      updateUrlFilters({ minPrice: 0, maxPrice: 600 });
    } }] : []),
    ...selectedAmenities.map((a): TChip => ({ label: a, clear: () => toggleAmenity(a) })),
  ];

  return (
    <>
      <style>{`
        input[type=range]::-webkit-slider-thumb { appearance: none; }
        input[type=range]::-moz-range-thumb { appearance: none; border: none; }
        .scrollbar-thin::-webkit-scrollbar { width: 3px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: #3a4f14; border-radius: 9999px; }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: #78B800; }
      `}</style>

      {/* Outer wrapper: full width on mobile, centered with mx-auto, max-w-xs */}
      <div className="lg:w-[30%] md:w-[30%] px-4 sm:px-0 py-4">
        <aside className="w-full max-w-xs mx-auto bg-[#141415] text-white rounded-2xl flex flex-col gap-2 border border-white/[0.05] shadow-2xl shadow-black/60">

          {/* ── Header ── */}
          <div className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-white/[0.06]">
            <div>
              <h2 className="text-[15px] font-bold tracking-tight">Filter Results</h2>
              <p className="text-[11px] text-neutral-500 mt-0.5">18 hotels available</p>
            </div>
            {activeCount > 0 && (
              <button
                onClick={reset}
                className="text-[11px] font-semibold text-lime-400 hover:text-lime-300 transition-colors flex items-center gap-1.5"
              >
                Clear all
                <span className="bg-lime-400/15 text-lime-400 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold">
                  {activeCount}
                </span>
              </button>
            )}
          </div>

          {/* ── Active chips ── */}
          {chips.length > 0 && (
            <div className="px-4">
              <div className="flex flex-wrap gap-1.5">
                {chips.map((chip) => (
                  <button
                    key={chip.label}
                    onClick={chip.clear}
                    className="inline-flex items-center gap-1 bg-lime-400/10 border border-lime-400/20 text-lime-400 rounded-full px-2.5 py-1 text-[11px] font-medium hover:bg-lime-400/20 transition-all"
                  >
                    {chip.label}
                    <XIcon />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Filter sections — NO outer scroll, each section owns its height ── */}
          <div className="flex flex-col gap-2 px-3 pb-4">

            {/* Results badge */}
            <div className="flex items-center gap-2 bg-lime-400/[0.07] border border-lime-400/20 rounded-xl px-4 py-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse flex-shrink-0" />
              <span className="text-[12px] font-semibold text-lime-400">Showing 18 of 18 hotels</span>
            </div>

            {/* ── Destination — scrollable internally ── */}
            <Section title="Destination" scrollable>
              <div className="flex flex-col gap-0.5">
                <button
                  onClick={() => selectCity(null)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] transition-all ${!selectedCity ? 'bg-lime-400/10 text-lime-400 font-semibold' : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'}`}
                >
                  <div className="flex items-center gap-2">
                    {!selectedCity && <span className="w-1 h-1 rounded-full bg-lime-400" />}
                    <span>All Destinations</span>
                  </div>
                  <span className={`text-[11px] font-bold tabular-nums ${!selectedCity ? 'text-lime-400' : 'text-neutral-600'}`}>18</span>
                </button>

                <div className="h-px bg-white/[0.04] my-1" />

                {CITIES.map((city) => (
                  <button
                    key={city.name}
                    onClick={() => selectCity(city.name)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] transition-all ${selectedCity === city.name ? 'bg-lime-400/10 text-lime-400 font-semibold' : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'}`}
                  >
                    <div className="flex items-center gap-2">
                      {selectedCity === city.name && <span className="w-1 h-1 rounded-full bg-lime-400" />}
                      <span>{city.name}</span>
                    </div>
                    <span className={`text-[11px] font-bold tabular-nums ${selectedCity === city.name ? 'text-lime-400' : 'text-neutral-600'}`}>{city.count}</span>
                  </button>
                ))}
              </div>
            </Section>

            {/* ── Star Rating ── */}
            <Section title="Star Rating" badge={selectedStars.length > 0 ? selectedStars.length : undefined}>
              <div className="flex flex-col gap-2.5">
                {[5, 4, 3].map((stars) => (
                  <Checkbox
                    key={stars}
                    checked={selectedStars.includes(stars)}
                    onChange={() => toggleStar(stars)}
                    label={
                      <div className="flex items-center gap-0.5 ml-1">
                        {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} filled={i < stars} />)}
                      </div>
                    }
                    sublabel={stars === 5 ? '7' : stars === 4 ? '8' : '3'}
                  />
                ))}
              </div>
            </Section>

            {/* ── Hotel Type ── */}
            <Section title="Hotel Type" badge={selectedTypes.length > 0 ? selectedTypes.length : undefined}>
              <div className="flex flex-wrap gap-1.5">
                {HOTEL_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => toggleType(type)}
                    className={`text-[12px] font-semibold rounded-lg px-3 py-1.5 border transition-all duration-150
                      ${selectedTypes.includes(type)
                        ? 'bg-lime-400/10 border-lime-400/40 text-lime-400'
                        : 'bg-white/[0.03] border-white/[0.08] text-neutral-400 hover:text-white hover:border-white/20'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </Section>

            {/* ── Price ── */}
            <Section title="Price Per Night">
              <PriceSlider
                value={priceRange}
                onChange={(nextRange) => {
                  setPriceRange(nextRange);
                  updateUrlFilters({ minPrice: nextRange[0], maxPrice: nextRange[1] });
                }}
              />
            </Section>

            {/* ── Amenities — scrollable internally ── */}
            <Section title="Amenities" badge={selectedAmenities.length > 0 ? selectedAmenities.length : undefined} scrollable>
              <div className="flex flex-col gap-2.5">
                {AMENITIES.map((amenity) => (
                  <Checkbox
                    key={amenity.label}
                    checked={selectedAmenities.includes(amenity.label)}
                    onChange={() => toggleAmenity(amenity.label)}
                    label={amenity.label}
                    icon={amenity.icon}
                  />
                ))}
              </div>
            </Section>


          </div>
        </aside>
      </div>
    </>
  );
}