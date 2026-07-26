'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { TRoom } from '../../app/dashboard/allrooms/page'; 



interface EditRoomModalButtonProps {
  room: TRoom;
}
// 1. Corrected React parameter destructuring syntax
export default function EditRoomModalButton({ room }: EditRoomModalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();

  // 2. Pre-fill initial form state straight from the props for instant loading speeds
  const [form, setForm] = useState({
    roomNumber: room?.roomNumber || '',
    type: room?.type || 'Single',
    pricePerNight: room?.pricePerNight || 0,
    maxGuests: room?.maxGuests || 1,
  });

  // 3. Keep inputs synced if parent data updates while modal panel frames are live
  useEffect(() => {
    if (room) {
      setForm({
        roomNumber: room.roomNumber,
        type: room.type,
        pricePerNight: room.pricePerNight,
        maxGuests: room.maxGuests,
      });
    }
  }, [room, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
      
      const res = await fetch(`${backendUrl}/api/v1/rooms/${room._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          pricePerNight: Number(form.pricePerNight),
          maxGuests: Number(form.maxGuests)
        })
      });

      if (!res.ok) throw new Error('Server rejected structural save configuration.');

      setIsOpen(false);
      router.refresh(); 
    } catch (err: any) {
      alert(err?.message || 'Error occurred while saving modifications.');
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
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#1C1C1D] border border-white/10 rounded-3xl w-full max-w-lg p-6 text-white shadow-2xl">
            <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-white mb-4">Edit Room Blueprint</h3>

            <form onSubmit={handleSubmit} className="space-y-4 font-['Inter',sans-serif]">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Room Number/Code</label>
                  <input type="text" value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                </div>

                {/* Custom Branded Dropdown Category Selection Container Layout */}
                <div className="relative">
                  <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Suite Category</label>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="w-full text-left bg-black border border-white/10 rounded-xl px-4 py-2.5 text-white flex justify-between items-center focus:outline-none focus:border-[#78B800]"
                  >
                    <span>{form.type}</span>
                    <span className="text-white/40 text-xs">▼</span>
                  </button>

                  {dropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-[#1C1C1D] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 flex flex-col">
                      {['Single', 'Double', 'Suite'].map((typeOpt) => (
                        <button
                          key={typeOpt}
                          type="button"
                          onClick={() => { setForm({ ...form, type: typeOpt }); setDropdownOpen(false); }}
                          className={`w-full text-left px-4 py-2.5 text-xs font-semibold transition-colors uppercase tracking-wider ${
                            form.type === typeOpt
                              ? 'bg-[#78B800] text-white font-bold'
                              : 'text-white/70 hover:bg-[#78B800]/20 hover:text-white bg-[#1C1C1D]'
                          }`}
                        >
                          {typeOpt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Price Per Night (USD)</label>
                  <input type="number" min="0" value={form.pricePerNight} onChange={(e) => setForm({ ...form, pricePerNight: Number(e.target.value) })} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Max Guests Limit</label>
                  <input type="number" min="1" value={form.maxGuests} onChange={(e) => setForm({ ...form, maxGuests: Number(e.target.value) })} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-white/5 pt-4 mt-6">
                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition text-sm">Cancel</button>
                <button type="submit" disabled={submitting} className="px-5 py-2 rounded-xl bg-[#78B800] text-white hover:opacity-90 transition text-sm font-semibold">{submitting ? 'Saving...' : 'Save Updates'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
