// components/navbar/AuthButtons.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface UserProfile {
  name: string;
  email: string;
}

export default function AuthButtons({ user }: { user: UserProfile | null }) {
  const router = useRouter();

  const handleLogout = async () => {
    // 1. Call your backend logout API route
    const res = await fetch("/api/auth/logout", { method: "POST" });
    
    if (res.ok) {
      // 2. Refresh the server components to recalculate auth state
      router.refresh(); 
    }
  };

  // ── Show Dashboard & Logout if Logged In ──
  if (user) {
    return (
      <div className="hidden lg:flex items-center gap-3">
        <Link
          href="/dashboard"
          className="px-5 py-2 text-sm font-bold tracking-widest uppercase text-white/80 hover:text-white transition-all duration-300"
        >
          Hi, {user.name.split(" ")[0]}
        </Link>
        
        <button
          onClick={handleLogout}
          className="relative px-6 py-2.5 text-sm font-bold tracking-widest uppercase text-white bg-red-600/20 border border-red-500/30 rounded-lg hover:bg-red-600/40 transition-all duration-300"
        >
          Logout
        </button>
      </div>
    );
  }

  // ── Original Anonymous Buttons if Logged Out ──
  return (
    <div className="hidden lg:flex items-center gap-3">
      {/* Login */}
      <Link
        href="/login"
        className="relative px-5 py-2 text-sm font-bold tracking-widest uppercase text-white/80 hover:text-white border border-white/15 hover:border-[#78B800]/60 rounded-lg transition-all duration-300 hover:bg-[#78B800]/8 overflow-hidden group"
      >
        <span className="relative z-10">Login</span>
        <span className="absolute inset-0 bg-gradient-to-r from-[#78B800]/0 to-[#78B800]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
      </Link>

      {/* Sign Up */}
      <Link
        href="/signup"
        className="relative px-6 py-2.5 text-sm font-bold tracking-widest uppercase text-[#1C1C1D] bg-[#78B800] rounded-lg overflow-hidden group transition-all duration-300 hover:shadow-[0_0_24px_rgba(120,184,0,0.45)] hover:scale-[1.03] active:scale-[0.98]"
      >
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg]" />
        <span className="relative z-10">Sign Up</span>
      </Link>
    </div>
  );
}
