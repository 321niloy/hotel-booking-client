'use client';

import React, { useState } from 'react';
import axios from 'axios';

interface HotelFormData {
  managerId: string;
  name: string;
  description: string;
  address: { street: string; city: string; country: string };
  amenities: string[];
  img: string;
  isVerified: boolean;
  isDeleted: boolean;
  stars: number;
  rating: number;
  reviews: string[];
}

const AMENITIES = [
  { label: "Free WiFi",   icon: "📶" },
  { label: "Breakfast",   icon: "🍳" },
  { label: "Concierge",   icon: "🛎️" },
  { label: "Bar",         icon: "🍸" },
  { label: "Spa",         icon: "💆" },
  { label: "Pool",        icon: "🏊" },
];

const STARS = [1, 2, 3, 4, 5];

export default function AddHotelForm() {
  const [loading, setLoading]         = useState(false);
  const [step, setStep]               = useState(1); // 1 = Basic, 2 = Location, 3 = Media
  const [status, setStatus]           = useState<{ type: 'success' | 'error' | null; text: string }>({ type: null, text: '' });
  const [imgPreview, setImgPreview]   = useState('');

  const [formData, setFormData] = useState<HotelFormData>({
    managerId:   '60d5ec8571bd123456789abc',
    name:        '',
    description: '',
    address:     { street: '', city: '', country: '' },
    amenities:   [],
    img:         '',
    isVerified:  true,
    isDeleted:   false,
    stars:       3,
    rating:      4.6,
    reviews:     ['6a157615ef46845b65684c96'],
  });

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, address: { ...prev.address, [name]: value } }));
  };

  const handleAmenityToggle = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleImgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFormData(prev => ({ ...prev, img: val }));
    setImgPreview(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, text: '' });
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/hotels/create-hotel`,
        formData
      );
      if (response.status === 201 || response.status === 200) {
        setStatus({ type: 'success', text: 'Hotel property listed successfully!' });
        setFormData(prev => ({
          ...prev,
          name: '', description: '',
          address: { street: '', city: '', country: '' },
          amenities: [], img: '',
        }));
        setImgPreview('');
        setStep(1);
      }
    } catch (error: any) {
      const msg = error.response?.data?.error || 'Failed to submit. Please try again.';
      setStatus({ type: 'error', text: msg });
    } finally {
      setLoading(false);
    }
  };

  const stepLabels = ['Basic Info', 'Location', 'Media & Amenities'];

  return (
    <div className="min-h-screen bg-[#111112] flex items-center justify-center px-4 py-12 font-sans selection:bg-[#78B800]/30">

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#78B800]/[0.04] blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#78B800]/[0.03] blur-3xl" />
      </div>

      <div className="relative w-full max-w-2xl">

        {/* ── Card ── */}
        <div className="bg-[#1a1a1b] border border-white/[0.07] rounded-2xl overflow-hidden shadow-2xl">

          {/* Top accent */}
          <div className="h-[3px] bg-gradient-to-r from-transparent via-[#78B800] to-transparent" />

          {/* Header */}
          <div className="px-6 sm:px-10 pt-8 pb-6 border-b border-white/[0.06]">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-9 h-9 flex-shrink-0">
                <div className="absolute inset-0 bg-[#78B800] rounded-[7px] rotate-45" />
                <div className="absolute inset-[3px] bg-[#1a1a1b] rounded-[5px] rotate-45" />
                <span className="absolute inset-0 flex items-center justify-center text-[#78B800] font-black text-sm">H</span>
              </div>
              <span className="text-white/40 text-sm tracking-widest uppercase font-semibold" style={{ fontFamily: 'Georgia, serif' }}>Haven Hotels</span>
            </div>

            <h1 className="text-white font-bold text-2xl sm:text-3xl tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              List a New Property
            </h1>
            <p className="text-white/40 text-sm mt-1.5 leading-relaxed">
              Publish your luxury destination to guests worldwide.
            </p>
          </div>

          {/* Step indicator */}
          <div className="px-6 sm:px-10 py-5 border-b border-white/[0.06]">
            <div className="flex items-center gap-0">
              {stepLabels.map((label, i) => {
                const n        = i + 1;
                const active   = step === n;
                const done     = step > n;
                return (
                  <React.Fragment key={n}>
                    <button
                      type="button"
                      onClick={() => setStep(n)}
                      className="flex items-center gap-2 group"
                    >
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-200 border
                        ${done   ? 'bg-[#78B800] border-[#78B800] text-white'
                        : active ? 'bg-[#78B800]/15 border-[#78B800] text-[#78B800]'
                                 : 'bg-white/[0.04] border-white/10 text-white/30'}`}
                      >
                        {done ? '✓' : n}
                      </div>
                      <span className={`text-xs font-semibold hidden sm:block transition-colors ${active ? 'text-[#78B800]' : done ? 'text-white/50' : 'text-white/25'}`}>
                        {label}
                      </span>
                    </button>
                    {i < stepLabels.length - 1 && (
                      <div className={`flex-1 h-px mx-3 transition-colors ${done ? 'bg-[#78B800]/40' : 'bg-white/[0.07]'}`} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Status banner */}
          {status.text && (
            <div className={`mx-6 sm:mx-10 mt-5 px-4 py-3 rounded-xl text-sm font-semibold border flex items-center gap-2.5
              ${status.type === 'success'
                ? 'bg-[#78B800]/[0.08] border-[#78B800]/40 text-[#78B800]'
                : 'bg-red-500/[0.08] border-red-500/40 text-red-400'}`}
            >
              <span>{status.type === 'success' ? '✓' : '✕'}</span>
              {status.text}
            </div>
          )}

          {/* Form body */}
          <form onSubmit={handleSubmit}>
            <div className="px-6 sm:px-10 py-8 space-y-6 min-h-[340px]">

              {/* ── STEP 1: Basic Info ── */}
              {step === 1 && (
                <>
                  {/* Hotel name */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-white/40 mb-2">
                      Hotel Name <span className="text-[#78B800]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. The Grand Oasis Resort"
                      className="w-full bg-[#111112] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#78B800]/60 focus:ring-2 focus:ring-[#78B800]/10 transition-all"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-white/40 mb-2">
                      Description <span className="text-[#78B800]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe the atmosphere, unique features, or premium location..."
                      className="w-full bg-[#111112] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#78B800]/60 focus:ring-2 focus:ring-[#78B800]/10 transition-all resize-none"
                      value={formData.description}
                      onChange={e => setFormData({ ...formData, description: e.target.value })}
                    />
                  </div>

                  {/* Star rating */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-white/40 mb-3">
                      Star Rating
                    </label>
                    <div className="flex gap-2">
                      {STARS.map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setFormData({ ...formData, stars: s })}
                          className={`w-10 h-10 rounded-xl text-lg transition-all duration-150 border
                            ${formData.stars >= s
                              ? 'bg-[#78B800]/10 border-[#78B800]/50 text-[#78B800]'
                              : 'bg-white/[0.03] border-white/[0.07] text-white/20 hover:border-white/20'}`}
                        >
                          ★
                        </button>
                      ))}
                      <span className="ml-2 self-center text-sm text-white/40 font-medium">
                        {formData.stars} Star{formData.stars !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* ── STEP 2: Location ── */}
              {step === 2 && (
                <>
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-white/40 mb-2">
                      Street Address <span className="text-[#78B800]">*</span>
                    </label>
                    <input
                      type="text"
                      name="street"
                      required
                      placeholder="18 Rue Lepic"
                      className="w-full bg-[#111112] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#78B800]/60 focus:ring-2 focus:ring-[#78B800]/10 transition-all"
                      value={formData.address.street}
                      onChange={handleAddressChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-widest font-bold text-white/40 mb-2">
                        City <span className="text-[#78B800]">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        placeholder="Paris"
                        className="w-full bg-[#111112] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#78B800]/60 focus:ring-2 focus:ring-[#78B800]/10 transition-all"
                        value={formData.address.city}
                        onChange={handleAddressChange}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-widest font-bold text-white/40 mb-2">
                        Country <span className="text-[#78B800]">*</span>
                      </label>
                      <input
                        type="text"
                        name="country"
                        required
                        placeholder="France"
                        className="w-full bg-[#111112] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#78B800]/60 focus:ring-2 focus:ring-[#78B800]/10 transition-all"
                        value={formData.address.country}
                        onChange={handleAddressChange}
                      />
                    </div>
                  </div>

                  {/* Location preview card */}
                  {(formData.address.city || formData.address.country) && (
                    <div className="flex items-center gap-3 p-4 bg-[#78B800]/[0.06] border border-[#78B800]/20 rounded-xl">
                      <span className="text-xl">📍</span>
                      <div>
                        <p className="text-white text-sm font-semibold">
                          {[formData.address.street, formData.address.city, formData.address.country].filter(Boolean).join(', ')}
                        </p>
                        <p className="text-white/40 text-xs mt-0.5">Location preview</p>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* ── STEP 3: Media & Amenities ── */}
              {step === 3 && (
                <>
                  {/* Image URL */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-white/40 mb-2">
                      Cover Image URL <span className="text-[#78B800]">*</span>
                    </label>
                    <input
                      type="url"
                      required
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-[#111112] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#78B800]/60 focus:ring-2 focus:ring-[#78B800]/10 transition-all"
                      value={formData.img}
                      onChange={handleImgChange}
                    />
                  </div>

                  {/* Image preview */}
                  {imgPreview && (
                    <div className="relative rounded-xl overflow-hidden h-40 border border-white/[0.07]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgPreview}
                        alt="Hotel preview"
                        className="w-full h-full object-cover"
                        onError={() => setImgPreview('')}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <span className="absolute bottom-3 left-3 text-white text-xs font-semibold bg-black/40 px-2 py-1 rounded-lg">
                        Cover preview
                      </span>
                    </div>
                  )}

                  {/* Amenities */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-white/40 mb-1">
                      Amenities
                    </label>
                    <p className="text-xs text-white/25 mb-3">Select all that apply</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {AMENITIES.map(({ label, icon }) => {
                        const checked = formData.amenities.includes(label);
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => handleAmenityToggle(label)}
                            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 select-none
                              ${checked
                                ? 'bg-[#78B800]/10 border-[#78B800]/50 text-[#78B800]'
                                : 'bg-[#111112] border-white/[0.07] text-white/50 hover:border-white/20 hover:text-white/70'}`}
                          >
                            <span className="text-base">{icon}</span>
                            <span>{label}</span>
                            {checked && <span className="ml-auto text-[10px] font-black">✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* Footer nav */}
            <div className="px-6 sm:px-10 pb-8 flex items-center gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(s => s - 1)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/[0.08] text-white/50 hover:text-white hover:border-white/20 text-sm font-semibold transition-all"
                >
                  ← Back
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep(s => s + 1)}
                  className="ml-auto flex items-center gap-2 px-6 py-3 rounded-xl bg-[#78B800]/10 border border-[#78B800]/40 text-[#78B800] hover:bg-[#78B800]/20 text-sm font-semibold transition-all"
                >
                  Continue →
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="ml-auto flex items-center justify-center gap-2.5 px-8 py-3 rounded-xl bg-[#78B800] hover:bg-[#89D100] active:scale-[0.98] text-white text-sm font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#78B800]/20"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Publishing...
                    </>
                  ) : (
                    <>Publish Hotel</>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Bottom hint */}
        <p className="text-center text-white/20 text-xs mt-5">
          Haven Hotels · Admin Dashboard · All fields marked <span className="text-[#78B800]">*</span> are required
        </p>
      </div>
    </div>
  );
}