'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface EditUserModalButtonProps {
  userId: string;
}

export default function EditUserModalButton({ userId }: EditUserModalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  // Dropdown open states for our custom select options
  const [roleOpen, setRoleOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'guest' ,
    status: 'active',
    isDeleted: false
  });

  useEffect(() => {
    if (!isOpen) return;

    const fetchUserData = async () => {
      setLoading(true);
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
        const res = await fetch(`${backendUrl}/api/v1/users/${userId}`);
        if (!res.ok) throw new Error('Failed to resolve account detail payload.');
        
        const json = await res.json();
        const data = json?.data || json;

        setForm({
          name: data?.name || '',
          email: data?.email || '',
          role: data?.role || 'guest',
          status: data?.status || 'active',
          isDeleted: data?.isDeleted ?? false
        });
      } catch (err) {
        console.error("Error reading single user details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [isOpen, userId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
      const res = await fetch(`${backendUrl}/api/v1/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error('Failed to synchronize updated record.');

      setIsOpen(false);
      router.refresh();
    } catch (err: any) {
      alert(err?.message || 'Error occurred while saving changes.');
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
            <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-white mb-4">Edit User Account</h3>

            {loading ? (
              <div className="py-8 text-center text-white/50 font-['Inter',sans-serif]">Loading Profile Record...</div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-['Inter',sans-serif]">
                <div>
                  <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Full Name</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Email Address</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#78B800]" required />
                </div>

                <div className="grid grid-cols-2 gap-4 relative z-50">
  {/* Custom Role Dropdown Container */}
  <div className="relative">
    <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Role Type</label>
    <button
      type="button"
      onClick={() => { setRoleOpen(!roleOpen); setStatusOpen(false); }}
      className="w-full text-left bg-black border border-white/10 rounded-xl px-4 py-2.5 text-white flex justify-between items-center focus:outline-none focus:border-[#78B800]"
    >
      <span className="capitalize">{form.role}</span>
      <span className="text-white/40 text-xs">▼</span>
    </button>
    
    {roleOpen && (
      /* Added solid bg-[#1C1C1D] to cover underlying components completely */
      <div className="absolute top-full left-0 right-0 mt-1 bg-[#1C1C1D] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 flex flex-col">
        {/* Explicitly mapping over all three system roles */}
        {['guest', 'manager', 'admin'].map((roleOpt) => (
          <button
            key={roleOpt}
            type="button"
            onClick={() => { setForm({ ...form, role: roleOpt }); setRoleOpen(false); }}
            className={`w-full text-left px-4 py-2.5 text-xs font-semibold transition-colors uppercase tracking-wider ${
              form.role === roleOpt 
                ? 'bg-[#78B800] text-white font-bold' 
                : 'text-white/70 hover:bg-[#78B800]/20 hover:text-white bg-[#1C1C1D]'
            }`}
          >
            {roleOpt}
          </button>
        ))}
      </div>
    )}
  </div>

  {/* Custom Account Status Dropdown Container */}
  <div className="relative">
    <label className="block text-xs font-semibold text-white/50 uppercase mb-1">Account Status</label>
    <button
      type="button"
      onClick={() => { setStatusOpen(!statusOpen); setRoleOpen(false); }}
      className="w-full text-left bg-black border border-white/10 rounded-xl px-4 py-2.5 text-white flex justify-between items-center focus:outline-none focus:border-[#78B800]"
    >
      <span className="capitalize">{form.status}</span>
      <span className="text-white/40 text-xs">▼</span>
    </button>

    {statusOpen && (
      /* Added solid bg-[#1C1C1D] background color */
      <div className="absolute top-full left-0 right-0 mt-1 bg-[#1C1C1D] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 flex flex-col">
        {['active', 'blocked'].map((statusOpt) => (
          <button
            key={statusOpt}
            type="button"
            onClick={() => { setForm({ ...form, status: statusOpt }); setStatusOpen(false); }}
            className={`w-full text-left px-4 py-2.5 text-xs font-semibold transition-colors uppercase tracking-wider ${
              form.status === statusOpt 
                ? 'bg-[#78B800] text-white font-bold' 
                : 'text-white/70 hover:bg-[#78B800]/20 hover:text-white bg-[#1C1C1D]'
            }`}
          >
            {statusOpt}
          </button>
        ))}
      </div>
    )}
  </div>
</div>


                <div className="flex items-center gap-3 bg-black/20 border border-white/5 p-3 rounded-xl mt-2 relative z-10">
                  <input type="checkbox" id="isDeletedCheck" checked={form.isDeleted} onChange={(e) => setForm({ ...form, isDeleted: e.target.checked })} className="w-4 h-4 rounded text-[#78B800] bg-black border-white/10 accent-[#78B800] focus:ring-0 focus:ring-offset-0" />
                  <label htmlFor="isDeletedCheck" className="text-sm font-medium text-red-400 select-none cursor-pointer">
                    Flag account record as Soft-Deleted
                  </label>
                </div>

                <div className="flex justify-end gap-3 border-t border-white/5 pt-4 mt-6 relative z-10">
                  <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition text-sm">Cancel</button>
                  <button type="submit" disabled={submitting} className="px-5 py-2 rounded-xl bg-[#78B800] text-white hover:opacity-90 transition text-sm font-semibold">{submitting ? 'Saving...' : 'Save Updates'}</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
