"use client";

import { useState } from "react";
import Sidebar from "../../component/Sidebar/Sidebar";

/* ─── Topbar Icons ─── */
const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);
const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);
const HelpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <circle cx="12" cy="12" r="10"/>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const ChevronDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
    <polyline points="6,9 12,15 18,9"/>
  </svg>
);

/* ─── Breadcrumb builder from pathname ─── */
function useBreadcrumbs(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  return parts.map((part, i) => ({
    label: part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, " "),
    href: "/" + parts.slice(0, i + 1).join("/"),
    isLast: i === parts.length - 1,
  }));
}

/* ─── Topbar ─── */
function Topbar({
  collapsed,
  userName,
  userAvatar,
  role,
  pathname,
}: {
  collapsed: boolean;
  userName: string;
  userAvatar: string;
  role: string;
  pathname: string;
}) {
  const crumbs = useBreadcrumbs(pathname);
  const [notifCount] = useState(5);
  const [showNotif, setShowNotif] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const greetingHour = new Date().getHours();
  const greeting =
    greetingHour < 12 ? "Good morning" :
    greetingHour < 18 ? "Good afternoon" : "Good evening";

  const NOTIFICATIONS = [
    { id:1, msg:"New booking at Le Grand Palais", time:"2 min ago",  dot:"bg-[#78B800]" },
    { id:2, msg:"Refund request #4821 approved",  time:"14 min ago", dot:"bg-blue-400" },
    { id:3, msg:"Room 204 check-in confirmed",    time:"1 hr ago",   dot:"bg-[#78B800]" },
    { id:4, msg:"Listing verification pending",   time:"3 hr ago",   dot:"bg-orange-400" },
    { id:5, msg:"New hotel partner application",  time:"5 hr ago",   dot:"bg-purple-400" },
  ];

  return (
    <header className="flex-shrink-0 flex items-center justify-between gap-4 px-6 py-3 border-b border-white/[0.06] bg-[#1C1C1D]/95 backdrop-blur-md relative z-30">

      {/* ── Left: breadcrumbs + greeting ── */}
      <div className="flex flex-col min-w-0">
        <nav className="flex items-center gap-1.5 text-[11px] text-white/30 mb-0.5">
          <span className="hover:text-white/60 transition-colors cursor-default">Home</span>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-1.5">
              <span className="text-white/15">/</span>
              <span className={c.isLast ? "text-[#78B800] font-medium" : "hover:text-white/60 transition-colors cursor-default"}>
                {c.label}
              </span>
            </span>
          ))}
        </nav>
        <h2 className="text-white text-sm font-semibold truncate">
          {greeting}, <span className="text-[#78B800]">{userName.split(" ")[0]}</span>
        </h2>
      </div>

      {/* ── Right: search, actions, notifications, user ── */}
      <div className="flex items-center gap-2.5 flex-shrink-0">

        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2 w-52 focus-within:border-[#78B800]/40 transition-all duration-200">
          <span className="text-white/25"><SearchIcon /></span>
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-white text-xs placeholder-white/25 outline-none w-full"
          />
        </div>

        {/* Theme toggle (visual only) */}
        <button
          type="button"
          aria-label="Toggle theme"
          className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#78B800]/40 hover:bg-[#78B800]/10 text-white/40 hover:text-[#78B800] flex items-center justify-center transition-all duration-200"
        >
          <SunIcon />
        </button>

        {/* Help */}
        <button
          type="button"
          aria-label="Help"
          className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#78B800]/40 hover:bg-[#78B800]/10 text-white/40 hover:text-[#78B800] flex items-center justify-center transition-all duration-200"
        >
          <HelpIcon />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => setShowNotif((v) => !v)}
            className="relative w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#78B800]/40 hover:bg-[#78B800]/10 text-white/40 hover:text-[#78B800] flex items-center justify-center transition-all duration-200"
          >
            <BellIcon />
            {notifCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#78B800] text-[#1C1C1D] text-[9px] font-bold flex items-center justify-center">
                {notifCount}
              </span>
            )}
          </button>

          {showNotif && (
            <div className="absolute right-0 mt-2 w-72 bg-[#242526] border border-white/10 rounded-2xl shadow-[0_16px_50px_rgba(0,0,0,0.6)] overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-white/5">
                <p className="text-white text-xs font-semibold">Notifications</p>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {NOTIFICATIONS.map((n) => (
                  <div key={n.id} className="flex items-start gap-2.5 px-4 py-3 border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors">
                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${n.dot}`} />
                    <div className="min-w-0">
                      <p className="text-white/80 text-xs leading-snug">{n.msg}</p>
                      <p className="text-white/25 text-[10px] mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowUserMenu((v) => !v)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl border border-transparent hover:border-white/10 hover:bg-white/[0.04] transition-all duration-200"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={userAvatar} alt={userName} className="w-7 h-7 rounded-full object-cover ring-2 ring-[#78B800]/30" />
            <span className="hidden sm:block text-white text-xs font-medium">{userName}</span>
            <span className="hidden sm:block text-white/30">
              <ChevronDownIcon />
            </span>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-[#242526] border border-white/10 rounded-2xl shadow-[0_16px_50px_rgba(0,0,0,0.6)] overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-white/5">
                <p className="text-white text-xs font-semibold truncate">{userName}</p>
                <p className="text-white/30 text-[10px] mt-0.5 uppercase tracking-wide">{role}</p>
              </div>
              <div className="py-1">
                <a href="/dashboard/settings" className="block px-4 py-2 text-xs text-white/60 hover:text-white hover:bg-white/[0.04] transition-colors">
                  Settings
                </a>
                <a href="/logout" className="block px-4 py-2 text-xs text-red-400/80 hover:text-red-400 hover:bg-red-500/[0.06] transition-colors">
                  Log Out
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ─── Page heading helper (use inside page content) ─── */
export function PageHeading({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div>
        <h1
          className="text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight"
          style={{ fontFamily:"'Georgia',serif" }}
        >
          {title}
        </h1>
        {subtitle && <p className="text-white/40 text-sm font-light mt-1.5 leading-relaxed">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-3">{children}</div>}
    </div>
  );
}

/* ─── Stat card helper (use inside dashboard pages) ─── */
export function StatCard({
  label,
  value,
  delta,
  deltaPositive = true,
  icon,
  highlight = false,
}: {
  label: string;
  value: string | number;
  delta?: string;
  deltaPositive?: boolean;
  icon?: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div className={`relative rounded-2xl border p-5 flex flex-col gap-3 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] ${
      highlight
        ? "bg-[#78B800]/10 border-[#78B800]/25 hover:border-[#78B800]/40"
        : "bg-[#242526] border-white/5 hover:border-white/10"
    }`}>
      {highlight && <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#78B800] to-transparent" />}
      <div className="flex items-center justify-between">
        <span className="text-white/40 text-xs font-semibold tracking-[0.15em] uppercase">{label}</span>
        {icon && <span className={highlight ? "text-[#78B800]" : "text-white/20"}>{icon}</span>}
      </div>
      <div>
        <span className={`text-3xl font-bold leading-none ${highlight ? "text-[#78B800]" : "text-white"}`} style={{ fontFamily:"Georgia,serif" }}>
          {value}
        </span>
        {delta && (
          <span className={`ml-2 text-xs font-semibold ${deltaPositive ? "text-[#78B800]" : "text-red-400"}`}>
            {deltaPositive ? "▲" : "▼"} {delta}
          </span>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────
   DASHBOARD LAYOUT
───────────────────────────────────── */
interface DashboardLayoutProps {
  children: React.ReactNode;
  role?: "guest" | "manager" | "admin";
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
}

export default function DashboardLayout({
  children,
  role = "manager",
  userName = "James Okafor",
  userEmail = "james@havenhotels.com",
  userAvatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
}: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  // In a real app: const pathname = usePathname();
  const pathname = "/dashboard/analytics"; // placeholder for demo

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');
        body { font-family:'DM Sans',sans-serif; }

        /* Custom scrollbar for main content */
        .dashboard-scroll::-webkit-scrollbar { width:5px; }
        .dashboard-scroll::-webkit-scrollbar-track { background:transparent; }
        .dashboard-scroll::-webkit-scrollbar-thumb { background:rgba(120,184,0,.25); border-radius:9999px; }
        .dashboard-scroll::-webkit-scrollbar-thumb:hover { background:rgba(120,184,0,.45); }
      `}</style>

      <div className="flex h-screen w-screen overflow-hidden bg-[#1C1C1D]">

        {/* ── Sidebar ── */}
        <Sidebar
          role={role}
          userName={userName}
          userEmail={userEmail}
          userAvatar={userAvatar}
        />

        {/* ── Right side ── */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

     

          {/* Main scrollable content */}
          <main className="flex-1 overflow-y-auto dashboard-scroll">
            {/* Background atmosphere */}
            <div className="fixed inset-0 pointer-events-none" style={{ zIndex:0 }}>
              <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#78B800]/3 blur-[150px]" />
              <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-[#78B800]/2 blur-[130px]" />
            </div>

            {/* Content wrapper */}
            <div className="relative z-10 p-6 lg:p-8 min-h-full">
              {children}
            </div>
          </main>

          {/* Bottom status bar (desktop) */}
          <div className="hidden lg:flex flex-shrink-0 items-center justify-between px-6 py-2 border-t border-white/4 bg-[#1C1C1D]/80">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[10px] text-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#78B800] animate-pulse" />
                All systems operational
              </span>
              <span className="text-white/10">·</span>
              <span className="text-[10px] text-white/15">v2.4.1</span>
            </div>
            <span className="text-[10px] text-white/15">© 2025 Haven Hotels &amp; Resorts</span>
          </div>
        </div>
      </div>
    </>
  );
}