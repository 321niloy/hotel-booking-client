import React from 'react';
// Update these relative import paths to point to your actual component file locations
import DeleteUserButton from '../../../component/userstable/DeleteUserButton';
import EditUserModalButton from '../../../component/userstable/EditUserModalButton';

export interface TUser {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'guest' | string;
  status: 'active' | 'blocked' | string;
  isDeleted: boolean;
  image?: string;
}

export default async function AllUsersPage() {
  let users: TUser[] = [];
  let errorMsg: string | null = null;

  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
    
    // Server-side fetch directly handling data on page render
    const res = await fetch(`${backendUrl}/api/v1/users`, {
      next: { revalidate: 0 } // Disables cache so your data stays live and real-time
    });

    if (!res.ok) throw new Error('Failed to retrieve user listing from database.');

    const json = await res.json();
    
    // Grabs array directly out of the response data body object matching Postman
    const extractedArray = json?.data || [];
    users = Array.isArray(extractedArray) ? extractedArray : [];
  } catch (err: any) {
    errorMsg = err?.message || 'Something went wrong fetching user configurations.';
  }

  return (
    <div className="min-h-screen bg-[#1C1C1D] p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        
        {errorMsg ? (
          /* Server Error UI Boundary Wrap */
          <div className="w-full p-8 text-center text-red-400 bg-[#1C1C1D] rounded-3xl border border-red-500/20 font-['Inter',sans-serif]">
            <p className="text-sm font-medium">⚠️ Connection Refused: {errorMsg}</p>
          </div>
        ) : (
          /* Luxury Data Table Section Wrapper */
          <div className="w-full bg-[#1C1C1D] text-white font-['Inter',sans-serif] p-6 rounded-3xl border border-white/5 shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
            <div className="mb-6">
              <h2 className="font-['Playfair_Display',serif] text-[48px] font-bold text-white tracking-tight leading-tight">
                System Users
              </h2>
              <p className="text-white/40 text-sm mt-1">
                Managing {users.length} active global dashboard accounts and profiles.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/5 bg-black/20">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.02]">
                    <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase tracking-wider">User Name</th>
                    <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase tracking-wider">Email Address</th>
                    <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase tracking-wider text-center">Role</th>
                    <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase tracking-wider text-center">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-white/50 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map((user) => (
                    <tr key={user._id} className={`hover:bg-white/[0.02] transition-colors group ${user.isDeleted ? 'opacity-40 bg-red-950/5' : ''}`}>
                      <td className="px-6 py-4 font-['Playfair_Display',serif] text-[18px] font-medium text-white group-hover:text-[#78B800] transition-colors">
                        {user.name} {user.isDeleted && <span className="text-[10px] uppercase tracking-wide text-red-500 font-sans block mt-0.5 font-bold">Soft Deleted</span>}
                      </td>
                      <td className="px-6 py-4 text-sm text-white/70">{user.email}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md ${
                          user.role === 'admin' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'bg-black text-[#78B800] border border-blue-500/20'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-block px-2.5 py-0.5 text-xs font-bold rounded-lg ${
                          user.status === 'active' ? 'bg-[#78B800]/10 text-[#78B800] border border-[#78B800]/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap space-x-2">
                        {/* Interactive operations remain client execution triggers via individual isolation models */}
                        <EditUserModalButton userId={user._id} />
                        <DeleteUserButton userId={user._id} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
