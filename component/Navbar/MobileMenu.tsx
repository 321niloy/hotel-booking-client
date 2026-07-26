"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

interface LinkItem {
  label: string;
  href: string;
}

type UserProfile = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

interface MobileMenuProps {
  links: LinkItem[];
  user?: UserProfile | null;
}

export default function MobileMenu({ links, user }: MobileMenuProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuHeight, setMenuHeight] = useState("0px");
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Synchronously recalculate height strictly after mounting or menu toggles
  useEffect(() => {
    if (menuOpen && mobileMenuRef.current) {
      setMenuHeight(`${mobileMenuRef.current.scrollHeight}px`);
    } else {
      setMenuHeight("0px");
    }
  }, [menuOpen, links, user]);

  // Clean up side effects when the user switches routes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    setMenuOpen(false);
    await signOut({ callbackUrl: "/" });
  };

  return (
    <>
      {/* ── Mobile Hamburger Button ── */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] rounded-lg border border-white/10 hover:border-[#78B800]/50 transition-all duration-300"
      >
        <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 ${menuOpen ? "w-5 rotate-45 translate-y-[7px]" : "w-5"}`} />
        <span className={`block h-[2px] bg-[#78B800] rounded-full transition-all duration-300 ${menuOpen ? "w-0 opacity-0" : "w-4"}`} />
        <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 ${menuOpen ? "w-5 -rotate-45 -translate-y-[7px]" : "w-5"}`} />
      </button>

      {/* ── Mobile Dropdown Menu Drawer ── */}
      <div
        style={{ height: menuHeight }}
        className="lg:hidden overflow-hidden transition-[height,opacity] duration-300 ease-in-out absolute left-0 right-0 top-[72px]"
      >
        {/* We attach the ref to the interior wrapper to correctly read layout bounds */}
        <div ref={mobileMenuRef} className="bg-[#1C1C1D]/98 backdrop-blur-xl border-t border-white/5 px-4 pb-6 pt-2">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/40 to-transparent mb-4" />

          <div className="flex flex-col gap-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold tracking-widest uppercase transition-all duration-200 ${
                    isActive ? "text-[#78B800] bg-[#78B800]/8" : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#78B800] flex-shrink-0" />}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Dynamic Authentication Actions Section */}
          <div className="mt-5 flex flex-col gap-3">
            {user ? (
              <>
                <div className="flex items-center gap-3 px-4 py-2 border border-white/5 rounded-lg bg-white/5">
                  {user.image ? (
                    <img src={user.image} alt={user.name || "User"} className="w-8 h-8 rounded-full border border-[#78B800]/30" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#78B800]/20 flex items-center justify-center text-[#78B800] font-bold text-xs">{user.name?.charAt(0)}</div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-white text-xs font-semibold">{user.name}</span>
                    <span className="text-white/40 text-[10px]">{user.email}</span>
                  </div>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="w-full py-3 text-center text-sm font-bold tracking-widest uppercase text-white border border-white/15 rounded-lg hover:border-[#EA4335]/60 hover:text-[#EA4335] transition-all duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="w-full py-3 text-center text-sm font-bold tracking-widest uppercase text-white border border-white/15 rounded-lg hover:border-[#78B800]/60 transition-all duration-300">Login</Link>
                <Link href="/signup" className="w-full py-3 text-center text-sm font-bold tracking-widest uppercase text-[#1C1C1D] bg-[#78B800] rounded-lg hover:shadow-[0_0_20px_rgba(120,184,0,0.3)] transition-all duration-300">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
