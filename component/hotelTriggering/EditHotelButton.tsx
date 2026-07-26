'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface EditHotelButtonProps {
  hotelId: string;
  onSuccess?: () => void;
}

export default function EditHotelButton({ hotelId, onSuccess }: EditHotelButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Local form state
  const [form, setForm] = useState({
    name: '',
    city: '',
    country: '',
    stars: 5,
    rating: 5.0
  });

  // Fetch single hotel data when modal opens
  useEffect(() => {
    if (!isOpen) return;

    const fetchSingleHotel = async () => {
      setLoading(true);
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
        const res = await fetch(`${backendUrl}/api/v1/hotels/${hotelId}`);
        if (!res.ok) throw new Error('Could not read property data.');
        const json = await res.json();
        
        const data = json?.data || json;
        setForm({
          name: data?.name || '',
          city: data?.city || data?.address?.city || '',
          country: data?.country || data?.address?.country || '',
          stars: data?.stars || 5,
          rating: data?.rating || 5.0
        });
      } catch (err) {
        console.error("Error loading single hotel:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSingleHotel();
  }, [isOpen, hotelId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
      const res = await fetch(`${backendUrl}/api/v1/hotels/${hotelId}`, {
        method: 'PATCH', // Change to PUT depending on your API structure design rules
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error('Failed to update hotel variables.');
      
      setIsOpen(false);

      // Refresh page data on successful edit completion
      if (onSuccess) {
        onSuccess();
      } else {
        router.refresh();
      }
    } catch (err: any) {
      alert(err?.message || 'Error updating data.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 text-sm font-semibold rounded-xl bg-white/5 text-white hover:bg-[#78B800] transition-all"
      >
        Edit
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-[#1C1C1D] border border-white/10 rounded-3xl w-full max-w-lg p-6 text-white shadow-2xl">
            <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-white mb-4">Edit Hotel Configuration</h3>
            
            {loading ? (
              <div className="py-8 text-center text-white/50">Fetching values...</div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-['Inter',sans-serif]">
                <div>
                  <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Hotel Name</label>
                  <input type="text" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase mb-1">City</label>
                    <input type="text" value={form.city} onChange={(e)=>setForm({...form, city: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Country</label>
                    <input type="text" value={form.country} onChange={(e)=>setForm({...form, country: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Stars</label>
                    <input type="number" min="1" max="5" value={form.stars} onChange={(e)=>setForm({...form, stars: Number(e.target.value)})} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Rating</label>
                    <input type="number" step="0.1" min="0" max="5" value={form.rating} onChange={(e)=>setForm({...form, rating: Number(e.target.value)})} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                  </div>
                </div>
                
                <div className="flex justify-end gap-3 border-t border-white/5 pt-4 mt-6">
                  <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition text-sm">Cancel</button>
                  <button type="submit" disabled={submitting} className="px-5 py-2 rounded-xl bg-[#78B800] text-white hover:opacity-90 transition text-sm font-semibold">{submitting ? 'Saving...' : 'Save Changes'}</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}