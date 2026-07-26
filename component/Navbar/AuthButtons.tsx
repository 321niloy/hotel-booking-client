"use client";

import { signOut } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type UserProfile = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export default function AuthButtons({ user }: { user?: UserProfile | null }) {
  const router = useRouter();
  const [localUser, setLocalUser] = useState<UserProfile | null>(null);

  const syncUser = () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setLocalUser(null);
        return;
      }
      const payload = JSON.parse(atob(token.split(".")[1]));
      setLocalUser({
        name: payload.name ?? null,
        email: payload.email ?? null,
        image: payload.image ?? null,
      });
    } catch {
      localStorage.removeItem("accessToken");
      setLocalUser(null);
    }
  };

  useEffect(() => {
    // ✅ Run once on mount
    syncUser();

    // ✅ Listen for same-tab login (custom event)
    window.addEventListener("accessTokenUpdated", syncUser);

    // ✅ Listen for other-tab login/logout
    window.addEventListener("storage", syncUser);

    return () => {
      window.removeEventListener("accessTokenUpdated", syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []); // ✅ Empty array — runs once only

  const activeUser = user || localUser;
 

  const handleLogout = async () => {
    localStorage.removeItem("accessToken");
    window.dispatchEvent(new Event("accessTokenUpdated")); // ✅ sync immediately
    
    if (user) {
      await signOut({ redirect: false });
    }

    setLocalUser(null);
    router.push("/login");
    router.refresh();
  };


  if (activeUser) {
    
    return (
      <div className="hidden lg:flex items-center gap-3">
        <Link
          href="/dashboard"
          className="px-5 py-2 text-sm font-bold tracking-widest uppercase text-white/80 hover:text-white transition-all duration-300"
        >
          Hi, {activeUser?.name?.split(" ")[0] ?? "User"}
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

  return (
    <div className="hidden lg:flex items-center gap-3">
      <Link
        href="/login"
        className="relative px-5 py-2 text-sm font-bold tracking-widest uppercase text-white/80 hover:text-white border border-white/15 hover:border-[#78B800]/60 rounded-lg transition-all duration-300 hover:bg-[#78B800]/8 overflow-hidden group"
      >
        <span className="relative z-10">Login</span>
        <span className="absolute inset-0 bg-gradient-to-r from-[#78B800]/0 to-[#78B800]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
      </Link>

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