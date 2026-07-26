"use client";
// ─────────────────────────────────────────────────────────────
// components/rooms/AddRoomForm.tsx
//
// CLIENT COMPONENT — all interactivity lives here.
// Hotels list is passed from the server page as a prop,
// so NO client-side fetch is needed for hotels.
// ─────────────────────────────────────────────────────────────

import { useState, useRef, useCallback, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import type { THotel } from "../../app/dashboard/addroom/page";
import Link from "next/link";

/* ─── Types ─── */
type RoomType = "Single" | "Double" | "Suite";

interface FormState {
  hotelId: string;
  hotelName: string;        // display only — not sent to API
  roomNumber: string;
  type: RoomType | "";
  pricePerNight: string;
  maxGuests: string;
  image: File | null;
  imagePreview: string;
}

interface FormErrors {
  hotelId?: string;
  roomNumber?: string;
  type?: string;
  pricePerNight?: string;
  maxGuests?: string;
  image?: string;
  submit?: string;
}

/* ─── Constants ─── */
const ROOM_TYPES: RoomType[] = ["Single", "Double", "Suite"];

const ROOM_TYPE_CONFIG: Record<RoomType, { desc: string; icon: string; guests: string }> = {
  Single: { desc: "One bed, ideal for solo travellers",    icon: "🛏️",  guests: "1–2" },
  Double: { desc: "Two beds, perfect for couples or pairs",icon: "🛌",  guests: "2–4" },
  Suite:  { desc: "Premium space with luxury amenities",   icon: "👑",  guests: "2–6" },
};

/* ─────────────────────────────────────
   ICONS
───────────────────────────────────── */
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);
const BuildingIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M8 10h2v4H8zM14 10h2v4h-2z"/>
  </svg>
);
const HashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/>
    <line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>
  </svg>
);
const DollarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);
const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const ImageIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <circle cx="8.5" cy="8.5" r="1.5"/>
    <polyline points="21,15 16,10 5,21"/>
  </svg>
);
const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-3.5 h-3.5">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
    <polyline points="20,6 9,17 4,12"/>
  </svg>
);
const ChevronIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <polyline points="6,9 12,15 18,9"/>
  </svg>
);
const SpinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 animate-spin">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

/* ─────────────────────────────────────
   REUSABLE FIELD WRAPPER
───────────────────────────────────── */
function FieldWrap({
  label,
  required,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[10px] font-bold tracking-[0.22em] uppercase text-white/45 flex items-center gap-1">
        {label}
        {required && <span className="text-[#78B800]">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-[10px] text-white/25 font-light">{hint}</p>}
      {error && (
        <p className="flex items-center gap-1.5 text-[10px] text-red-400 font-medium">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 flex-shrink-0">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

/* ─────────────────────────────────────
   INPUT STYLES helper
───────────────────────────────────── */
function inputCls(hasError?: boolean, focused?: boolean) {
  return [
    "w-full bg-[#2a2b2c] border rounded-xl px-4 py-3.5 text-white text-sm font-light placeholder-white/20 outline-none transition-all duration-300",
    hasError
      ? "border-red-500/50 bg-red-500/5"
      : focused
      ? "border-[#78B800]/55 bg-[#78B800]/4 shadow-[0_0_0_3px_rgba(120,184,0,0.1)]"
      : "border-white/8 hover:border-white/15",
  ].join(" ");
}

/* ─────────────────────────────────────
   HOTEL SEARCH COMBOBOX
───────────────────────────────────── */
function HotelCombobox({
  hotels,
  value,
  hotelName,
  onChange,
  error,
}: {
  hotels: THotel[];
  value: string;
  hotelName: string;
  onChange: (id: string, name: string) => void;
  error?: string;
}) {
  const [query, setQuery]     = useState(hotelName);
  const [open, setOpen]       = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

// 1. Ensure hotels is extracted as an array if it's wrapped in an object response
const hotelsArray = Array.isArray(hotels) ? hotels : (hotels as any)?.data || [];

// 2. Safe filtering with fallback
const filtered = query.trim()
  ? hotelsArray.filter(
      (h: any) =>
        h.name?.toLowerCase().includes(query.toLowerCase()) ||
        h.city?.toLowerCase().includes(query.toLowerCase())
    )
  : hotelsArray;


  const select = (hotel: THotel) => {
    onChange(hotel._id, hotel.name);
    setQuery(hotel.name);
    setOpen(false);
    inputRef.current?.blur();
  };

  const clear = () => {
    onChange("", "");
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <div className="relative">
      {/* Input */}
      <div className={`relative flex items-center rounded-xl border transition-all duration-300 ${
        error       ? "border-red-500/50 bg-red-500/5"
        : focused   ? "border-[#78B800]/55 bg-[#78B800]/4 shadow-[0_0_0_3px_rgba(120,184,0,0.1)]"
        : "border-white/8 bg-[#2a2b2c] hover:border-white/15"
      }`}>
        <span className={`absolute left-3.5 transition-colors duration-300 pointer-events-none ${focused ? "text-[#78B800]" : "text-white/25"}`}>
          {value ? <BuildingIcon /> : <SearchIcon />}
        </span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          placeholder="Search hotel by name or city…"
          autoComplete="off"
          onChange={(e) => {
            setQuery(e.target.value);
            onChange("", e.target.value); // clear selection when typing
            setOpen(true);
          }}
          onFocus={() => { setFocused(true); setOpen(true); }}
          onBlur={() => { setFocused(false); setTimeout(() => setOpen(false), 150); }}
          className="w-full bg-transparent text-white text-sm font-light placeholder-white/20 outline-none py-3.5 pl-10 pr-10"
        />
        {/* Clear / chevron */}
        {query ? (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={clear}
            className="absolute right-3.5 text-white/25 hover:text-white transition-colors"
          >
            <XIcon />
          </button>
        ) : (
          <span className="absolute right-3.5 text-white/20 pointer-events-none">
            <ChevronIcon />
          </span>
        )}
      </div>

      {/* Selected hotel pill */}
      {value && (
        <div className="flex items-center gap-2 mt-2 px-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#78B800]" />
          <span className="text-[#78B800] text-[10px] font-semibold">Selected:</span>
          <span className="text-white/60 text-[10px] font-mono truncate">{value}</span>
        </div>
      )}

      {/* Dropdown */}
{open && (
  <div 
    /* Added custom webkit scrollbar utilities to the class list */
    className="absolute top-full left-0 right-0 mt-1.5 bg-black border border-white/10 rounded-2xl z-50 shadow-[0_32px_64px_rgba(0,0,0,0.95)] max-h-60 overflow-y-auto isolate [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#78B800]/30 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-[#78B800]/50"
    style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(120,184,0,.3) transparent" }}
  >
    {!Array.isArray(filtered) || filtered.length === 0 ? (
      <div className="px-4 py-6 text-center text-white/30 text-sm font-light bg-black">
        No hotels match "{query}"
      </div>
    ) : (
      filtered.map((hotel) => (
        <button
          key={hotel._id}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => select(hotel)}
          className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left transition-all duration-150 border-b border-white/5 last:border-0 group ${
            value === hotel._id
              ? "bg-[#78B800]/20 text-[#78B800]"
              : "bg-black text-white/65 hover:bg-[#1a1b1c] hover:text-white"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
              value === hotel._id ? "bg-[#78B800]/20 text-[#78B800]" : "bg-white/5 text-white/30 group-hover:text-white/50"
            }`}>
              <BuildingIcon />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate text-white">{hotel.name}</p>
              {hotel.city && (
                <p className="text-[10px] text-white/40 truncate">{hotel.city}{hotel.country ? `, ${hotel.country}` : ""}</p>
              )}
            </div>
          </div>
          {value === hotel._id && <span className="text-[#78B800] flex-shrink-0"><CheckIcon /></span>}
        </button>
      ))
    )}
  </div>
)}




    </div>
  );
}

/* ─────────────────────────────────────
   IMAGE UPLOAD ZONE
───────────────────────────────────── */
function ImageUpload({
  preview,
  onChange,
  error,
}: {
  preview: string;
  onChange: (file: File, preview: string) => void;
  error?: string;
}) {
  const inputRef   = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    onChange(file, url);
  }, [onChange]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={onFileChange}
      />

      {preview ? (
        /* Preview mode */
        <div className="relative rounded-2xl overflow-hidden border border-[#78B800]/25 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Room preview" className="w-full h-52 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1D]/70 to-transparent" />
          {/* Replace button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-2 bg-[#1C1C1D]/80 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-xl hover:border-[#78B800]/50 transition-all duration-200"
            >
              <ImageIcon />
              Replace Image
            </button>
          </div>
          {/* Remove button */}
          <button
            type="button"
            onClick={() => onChange(null as any, "")}
            className="absolute top-3 right-3 w-7 h-7 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 flex items-center justify-center hover:bg-red-500/30 transition-all duration-200"
          >
            <XIcon />
          </button>
          {/* Bottom label */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#78B800]" />
            <span className="text-white/60 text-[10px] font-semibold">Image ready</span>
          </div>
        </div>
      ) : (
        /* Drop zone */
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
          className={`
            relative flex flex-col items-center justify-center gap-4
            h-52 rounded-2xl border-2 border-dashed cursor-pointer
            transition-all duration-300
            ${error   ? "border-red-500/40 bg-red-500/4"
            : drag    ? "border-[#78B800]/60 bg-[#78B800]/8 scale-[1.01]"
            : "border-white/10 bg-white/[0.02] hover:border-[#78B800]/35 hover:bg-[#78B800]/4"
            }
          `}
        >
          {/* Icon */}
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
            drag ? "bg-[#78B800]/20 text-[#78B800]" : "bg-white/4 text-white/20"
          }`}>
            <ImageIcon />
          </div>

          <div className="text-center px-6">
            <p className={`text-sm font-semibold mb-1 transition-colors ${drag ? "text-[#78B800]" : "text-white/50"}`}>
              {drag ? "Drop to upload" : "Drag & drop room image"}
            </p>
            <p className="text-[10px] text-white/25 font-light">
              or{" "}
              <span className="text-[#78B800] font-semibold underline underline-offset-2">browse files</span>
              {" "}· JPG, PNG, WebP · max 5 MB
            </p>
          </div>

          {/* Ambient glow when dragging */}
          {drag && (
            <div className="absolute inset-0 rounded-2xl bg-[#78B800]/5 pointer-events-none" />
          )}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────
   MAIN FORM
───────────────────────────────────── */
export function AddRoomForm({ hotels }: { hotels: THotel[] }) {
  const router = useRouter();

  const [form, setForm] = useState<FormState>({
    hotelId:      "",
    hotelName:    "",
    roomNumber:   "",
    type:         "",
    pricePerNight:"",
    maxGuests:    "",
    image:        null,
    imagePreview: "",
  });
  const [errors,   setErrors]   = useState<FormErrors>({});
  const [loading,  setLoading]  = useState(false);
  const [success,  setSuccess]  = useState(false);
  const [focusMap, setFocusMap] = useState<Record<string, boolean>>({});

  /* ── Field helpers ── */
  const set = (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const setFocus = (key: string, v: boolean) =>
    setFocusMap((m) => ({ ...m, [key]: v }));

  /* ── Validation ── */
  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.hotelId)                                      e.hotelId      = "Please select a hotel";
    if (!form.roomNumber.trim())                            e.roomNumber   = "Room number is required";
    if (!form.type)                                         e.type         = "Please select a room type";
    if (!form.pricePerNight || +form.pricePerNight <= 0)   e.pricePerNight= "Enter a valid price";
    if (!form.maxGuests     || +form.maxGuests     <= 0)   e.maxGuests    = "Enter max guests";
    if (+form.maxGuests > 20)                               e.maxGuests    = "Max 20 guests allowed";
    return e;
  };

  /* ── Submit ── */
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const errs = validate();
  if (Object.keys(errs).length) { setErrors(errs); return; }
  setErrors({});
  setLoading(true);

  try {
    // 1. Construct a clean plain object from your state variables
    const payload = {
      hotelId: form.hotelId,
      roomNumber: form.roomNumber,
      type: form.type,
      pricePerNight: Number(form.pricePerNight), // Keeps numbers as real numbers
      maxGuests: Number(form.maxGuests),         // Keeps numbers as real numbers
      ...(form.image && { image: form.image })   // Only includes image if it exists
    };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/rooms/create-room`,
      { 
        method: "POST", 
        headers: {
          "Content-Type": "application/json", // Crucial for backend JSON parsers
        },
        body: JSON.stringify(payload) // Properly stringified payload
      }
    );

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setErrors({ submit: data?.message || "Something went wrong. Please try again." });
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push("/dashboard/addroom"), 2200);
  } catch {
    setErrors({ submit: "Network error — please check your connection." });
  } finally {
    setLoading(false);
  }
};



  /* ─── Success screen ─── */
  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-full bg-[#78B800]/15 border-2 border-[#78B800]/35 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="#78B800" strokeWidth="2.5" className="w-9 h-9">
              <polyline points="20,6 9,17 4,12"/>
            </svg>
          </div>
          <div className="absolute inset-0 rounded-full border-2 border-[#78B800]/15 scale-[1.5] animate-ping" style={{ animationDuration: "1.5s" }} />
        </div>
        <h3 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "Georgia, serif" }}>
          Room Added!
        </h3>
        <p className="text-white/40 text-sm font-light mb-1">
          Room <span className="text-[#78B800] font-semibold">{form.roomNumber}</span> is now live under{" "}
          <span className="text-white/70 font-medium">{form.hotelName}</span>.
        </p>
        <p className="text-white/25 text-xs">Redirecting to rooms list…</p>
      </div>
    );
  }

  /* ─── Form ─── */
  return (
    <>
      <style>{`
        @keyframes fade-up { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%{transform:translateX(-100%) skewX(-15deg)} 100%{transform:translateX(250%) skewX(-15deg)} }
        .field-anim { animation: fade-up 0.6s both; }
      `}</style>

      {/* Gradient border card */}
      <div
        className="p-[1px] rounded-3xl"
        style={{ background: "linear-gradient(135deg,rgba(120,184,0,.35),rgba(28,28,29,.6),rgba(120,184,0,.15))" }}
      >
        <div className="bg-[#1e1f20] rounded-3xl px-6 sm:px-8 py-8 relative overflow-hidden">
          {/* Inner top glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/35 to-transparent" />

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">

            {/* ── 1. Hotel selector ── */}
<div className="field-anim  relative z-40" style={{ animationDelay: "0.05s" }}>
  <FieldWrap
    label="Hotel"
    required
    error={errors.hotelId}
    hint={hotels.length === 0 ? "No hotels loaded — check your API connection" : `${hotels.length} hotel${hotels.length !== 1 ? "s" : ""} available`}
  >
    <HotelCombobox
      hotels={hotels}
      value={form.hotelId}
      hotelName={form.hotelName}
      onChange={(id, name) => setForm((f) => ({ ...f, hotelId: id, hotelName: name }))}
      error={errors.hotelId}
    />
  </FieldWrap>
</div>


<div className="field-anim relative z-10" style={{ animationDelay: "0.1s" }}>

</div>


            {/* ── 2. Room number ── */}
            <div className="field-anim" style={{ animationDelay: "0.1s" }}>
              <FieldWrap
                label="Room Number"
                required
                error={errors.roomNumber}
                hint="e.g. 101, 304, PH-1"
              >
                <div className={`relative flex items-center rounded-xl border transition-all duration-300 ${
                  errors.roomNumber ? "border-red-500/50 bg-red-500/5"
                  : focusMap.roomNumber ? "border-[#78B800]/55 bg-[#78B800]/4 shadow-[0_0_0_3px_rgba(120,184,0,0.1)]"
                  : "border-white/8 bg-[#2a2b2c] hover:border-white/15"
                }`}>
                  <span className={`absolute left-3.5 pointer-events-none transition-colors duration-300 ${focusMap.roomNumber ? "text-[#78B800]" : "text-white/25"}`}>
                    <HashIcon />
                  </span>
                  <input
                    type="text"
                    value={form.roomNumber}
                    onChange={set("roomNumber")}
                    onFocus={() => setFocus("roomNumber", true)}
                    onBlur={() => setFocus("roomNumber", false)}
                    placeholder="e.g. 304"
                    className="w-full bg-transparent text-white text-sm font-light placeholder-white/20 outline-none py-3.5 pl-10 pr-4"
                  />
                </div>
              </FieldWrap>
            </div>

            {/* ── 3. Room type ── */}
            <div className="field-anim" style={{ animationDelay: "0.15s" }}>
              <FieldWrap label="Room Type" required error={errors.type}>
                <div className="grid grid-cols-3 gap-3">
                  {ROOM_TYPES.map((t) => {
                    const cfg     = ROOM_TYPE_CONFIG[t];
                    const selected = form.type === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, type: t }))}
                        className={`
                          relative flex flex-col items-center gap-2 px-3 py-4 rounded-2xl border
                          text-center transition-all duration-300 overflow-hidden group
                          ${selected
                            ? "bg-[#78B800]/12 border-[#78B800]/40 shadow-[0_4px_20px_rgba(120,184,0,0.15)]"
                            : "bg-white/[0.02] border-white/8 hover:border-white/15 hover:bg-white/4"
                          }
                        `}
                      >
                        {/* Shimmer on selected */}
                        {selected && (
                          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-15deg]" />
                        )}
                        <span className="text-2xl">{cfg.icon}</span>
                        <span className={`text-xs font-bold tracking-wide relative z-10 ${selected ? "text-[#78B800]" : "text-white/50"}`}>
                          {t}
                        </span>
                        <span className="text-[9px] text-white/25 leading-tight relative z-10">
                          {cfg.guests} guests
                        </span>
                        {selected && (
                          <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#78B800] flex items-center justify-center">
                            <svg viewBox="0 0 24 24" fill="none" stroke="#1C1C1D" strokeWidth="3" className="w-2.5 h-2.5">
                              <polyline points="20,6 9,17 4,12"/>
                            </svg>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {/* Type description */}
                {form.type && (
                  <p className="text-[10px] text-[#78B800]/70 font-light mt-1.5 pl-1">
                    {ROOM_TYPE_CONFIG[form.type as RoomType]?.desc}
                  </p>
                )}
              </FieldWrap>
            </div>

            {/* ── 4. Price + Max guests ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 field-anim" style={{ animationDelay: "0.2s" }}>
              {/* Price */}
              <FieldWrap
                label="Price per Night"
                required
                error={errors.pricePerNight}
                hint="USD, e.g. 140"
              >
                <div className={`relative flex items-center rounded-xl border transition-all duration-300 ${
                  errors.pricePerNight ? "border-red-500/50 bg-red-500/5"
                  : focusMap.price ? "border-[#78B800]/55 bg-[#78B800]/4 shadow-[0_0_0_3px_rgba(120,184,0,0.1)]"
                  : "border-white/8 bg-[#2a2b2c] hover:border-white/15"
                }`}>
                  <span className={`absolute left-3.5 pointer-events-none transition-colors duration-300 ${focusMap.price ? "text-[#78B800]" : "text-white/25"}`}>
                    <DollarIcon />
                  </span>
                  <input
                    type="number"
                    min="1"
                    value={form.pricePerNight}
                    onChange={set("pricePerNight")}
                    onFocus={() => setFocus("price", true)}
                    onBlur={() => setFocus("price", false)}
                    placeholder="140"
                    className="w-full bg-transparent text-white text-sm font-light placeholder-white/20 outline-none py-3.5 pl-10 pr-4 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <span className="absolute right-3.5 text-white/20 text-xs font-semibold pointer-events-none">USD</span>
                </div>
              </FieldWrap>

              {/* Max guests */}
              <FieldWrap
                label="Max Guests"
                required
                error={errors.maxGuests}
                hint="Maximum occupancy for this room"
              >
                <div className={`relative flex items-center rounded-xl border transition-all duration-300 ${
                  errors.maxGuests ? "border-red-500/50 bg-red-500/5"
                  : focusMap.guests ? "border-[#78B800]/55 bg-[#78B800]/4 shadow-[0_0_0_3px_rgba(120,184,0,0.1)]"
                  : "border-white/8 bg-[#2a2b2c] hover:border-white/15"
                }`}>
                  <span className={`absolute left-3.5 pointer-events-none transition-colors duration-300 ${focusMap.guests ? "text-[#78B800]" : "text-white/25"}`}>
                    <UsersIcon />
                  </span>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={form.maxGuests}
                    onChange={set("maxGuests")}
                    onFocus={() => setFocus("guests", true)}
                    onBlur={() => setFocus("guests", false)}
                    placeholder="5"
                    className="w-full bg-transparent text-white text-sm font-light placeholder-white/20 outline-none py-3.5 pl-10 pr-4 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <span className="absolute right-3.5 text-white/20 text-xs font-semibold pointer-events-none">pax</span>
                </div>
              </FieldWrap>
            </div>

            {/* ── 5. Image upload ── */}
            <div className="field-anim" style={{ animationDelay: "0.25s" }}>
              <FieldWrap
                label="Room Image"
                error={errors.image}
                hint="Optional but recommended — helps guests choose"
              >
                <ImageUpload
                  preview={form.imagePreview}
                  error={errors.image}
                  onChange={(file, preview) =>
                    setForm((f) => ({ ...f, image: file, imagePreview: preview }))
                  }
                />
              </FieldWrap>
            </div>

            {/* ── Submit error ── */}
            {errors.submit && (
              <div className="flex items-start gap-3 bg-red-500/8 border border-red-500/20 rounded-xl px-4 py-3.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" className="w-4 h-4 flex-shrink-0 mt-0.5">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <p className="text-red-400 text-sm font-light leading-relaxed">{errors.submit}</p>
              </div>
            )}

            {/* ── Live preview strip ── */}
            {(form.hotelId || form.roomNumber || form.type || form.pricePerNight) && (
              <div className="bg-white/[0.02] border border-white/6 rounded-2xl px-5 py-4 flex flex-wrap items-center gap-4">
                <span className="text-[9px] text-white/25 tracking-[0.25em] uppercase font-bold flex-shrink-0">Preview</span>
                {form.hotelName && (
                  <span className="text-xs text-white/50 font-medium">{form.hotelName}</span>
                )}
                {form.roomNumber && (
                  <span className="text-[10px] bg-white/6 border border-white/8 text-white/60 rounded-full px-2.5 py-1 font-mono">
                    Room {form.roomNumber}
                  </span>
                )}
                {form.type && (
                  <span className="text-[10px] bg-[#78B800]/12 border border-[#78B800]/25 text-[#78B800] rounded-full px-2.5 py-1 font-bold">
                    {form.type}
                  </span>
                )}
                {form.pricePerNight && (
                  <span className="text-sm font-bold text-[#78B800] ml-auto" style={{ fontFamily: "Georgia, serif" }}>
                    ${form.pricePerNight}<span className="text-white/25 text-[10px] font-normal">/night</span>
                  </span>
                )}
              </div>
            )}

            {/* ── Divider ── */}
            <div className="h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />

            {/* ── Actions ── */}
            <div className="flex flex-col sm:flex-row gap-3 field-anim" style={{ animationDelay: "0.3s" }}>
              {/* Cancel */}
              <Link
                href="/dashboard/addroom"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/8 hover:border-white/18 text-white/45 hover:text-white text-sm font-medium transition-all duration-300 text-center"
              >
                Cancel
              </Link>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex-[2] relative overflow-hidden group flex items-center justify-center gap-2.5 bg-[#78B800] hover:bg-[#89d100] text-[#1C1C1D] font-bold text-sm tracking-[0.18em] uppercase py-3.5 rounded-xl transition-all duration-300 hover:shadow-[0_0_35px_rgba(120,184,0,0.45)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {/* Shimmer */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-15deg]" />
                {loading ? (
                  <span className="relative z-10 flex items-center gap-2.5">
                    <SpinIcon />
                    Adding Room…
                  </span>
                ) : (
                  <span className="relative z-10 flex items-center gap-2">
                    Add Room
                    <ArrowIcon />
                  </span>
                )}
              </button>
            </div>

          </form>

          {/* Inner bottom glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>
      </div>
    </>
  );
}
