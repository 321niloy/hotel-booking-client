"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* ─────────────────────────────────────
   TYPES
───────────────────────────────────── */
type Role = "admin" | "manager" | "staff" | "guest";

interface SidebarProps {
  role?: Role;
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
  onCollapseToggle?: (collapsed: boolean) => void;
}

/* ─────────────────────────────────────
   ICONS
───────────────────────────────────── */
const DashboardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);
const HotelIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M8 10h2v4H8zM14 10h2v4h-2z" />
  </svg>
);
const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const BedIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <path d="M2 9V19M22 19V9M2 14h20M7 9V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
  </svg>
);
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const ClipboardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" />
    <line x1="9" y1="12" x2="15" y2="12" /><line x1="9" y1="16" x2="13" y2="16" />
  </svg>
);
const CreditCardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
  </svg>
);
const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const NewsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6z" />
  </svg>
);
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const BarChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" />
  </svg>
);
const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
const LogOutIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[18px] h-[18px] flex-shrink-0">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16,17 21,12 16,7" /><line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);
const CollapseIcon = ({ flipped }: { flipped: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    className="w-3.5 h-3.5 transition-transform duration-300"
    style={{ transform: flipped ? "rotate(180deg)" : "rotate(0deg)" }}
  >
    <polyline points="15,18 9,12 15,6" />
  </svg>
);
const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">
    <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);
const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-3.5 h-3.5">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/* ─────────────────────────────────────
   NAV LINK — shared styled component
   Handles active state, slim tooltip,
   icon + label layout automatically.
───────────────────────────────────── */
function NavLink({
  href,
  icon,
  label,
  badge,
  slim,
  pathname,
  onClick,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  badge?: string | number;
  slim: boolean;
  pathname: string;
  onClick?: () => void;
}) {
  const isActive = pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        relative flex items-center gap-2.5 rounded-[10px]
        transition-all duration-150 group
        ${slim ? "justify-center w-11 h-11 mx-auto px-0" : "px-2.5 py-2"}
        ${isActive
          ? "bg-[#78B800]/10 text-[#78B800]"
          : "text-white/40 hover:text-white hover:bg-white/[0.05]"
        }
      `}
    >
      {/* Active bar */}
      {isActive && !slim && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#78B800] rounded-r-full" />
      )}

      {/* Icon */}
      <span className={isActive ? "text-[#78B800]" : "group-hover:text-white/70 transition-colors"}>
        {icon}
      </span>

      {/* Label */}
      {!slim && (
        <span className="text-[13px] font-medium flex-1 whitespace-nowrap">{label}</span>
      )}

      {/* Badge */}
      {!slim && badge !== undefined && (
        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#78B800]/15 text-[#78B800]">
          {badge}
        </span>
      )}

      {/* Slim tooltip */}
      {slim && (
        <span className="pointer-events-none absolute left-full ml-3 px-3 py-1.5 bg-[#2a2b2c] border border-white/10 text-white text-xs font-semibold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50">
          {label}
          {badge !== undefined && <span className="ml-1.5 text-[#78B800]">{badge}</span>}
        </span>
      )}
    </Link>
  );
}

/* ─────────────────────────────────────
   NAV SECTION LABEL + DIVIDER
───────────────────────────────────── */
function SectionLabel({ label, slim }: { label: string; slim: boolean }) {
  return (
    <>
      {!slim && (
        <p className="text-white/25 text-[10px] font-semibold tracking-[0.1em] uppercase px-2 pb-1.5 pt-1">
          {label}
        </p>
      )}
    </>
  );
}

function Divider() {
  return <div className="h-px bg-white/[0.05] mx-2 my-2" />;
}

/* ─────────────────────────────────────
   MAIN SIDEBAR COMPONENT
───────────────────────────────────── */
export default function Sidebar({
  role = "manager",
  userName = "James Okafor",
  userEmail = "james@havenhotels.com",
  userAvatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
  onCollapseToggle,
}: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCollapse = (v: boolean) => {
    setCollapsed(v);
    onCollapseToggle?.(v);
  };

  /* ── Sidebar body — used by desktop and mobile drawer ── */
  const Body = ({
    slim = false,
    closeMobile,
  }: {
    slim?: boolean;
    closeMobile?: () => void;
  }) => (
    <div
      className={`
        flex flex-col h-full bg-[#181818] border-r border-white/[0.06]
        transition-all duration-300 ease-in-out
        ${slim ? "w-[68px]" : "w-60"}
      `}
    >
      {/* Top accent line */}
      <div className="h-[2px] w-full flex-shrink-0 bg-gradient-to-r from-transparent via-[#78B800]/60 to-transparent" />

      {/* Logo row */}
      <div className={`flex items-center gap-2.5 border-b border-white/[0.06] flex-shrink-0 py-4 ${slim ? "justify-center px-0" : "px-4"}`}>
        <div className="relative w-8 h-8 flex-shrink-0">
          <div className="absolute inset-0 bg-[#78B800] rounded-[6px] rotate-45" />
          <div className="absolute inset-[3px] bg-[#181818] rounded-[4px] rotate-45" />
          <span className="absolute inset-0 flex items-center justify-center text-[#78B800] font-black text-[13px]">B</span>
        </div>
        {!slim && (
          <div className="min-w-0 flex-1 overflow-hidden">
            <p className="text-white font-black text-[13px] tracking-[0.12em] uppercase leading-none whitespace-nowrap" style={{ fontFamily: "Georgia, serif" }}>
              BANGLADESH
            </p>
            <p className="text-white/30 text-[10px] tracking-[0.05em] whitespace-nowrap mt-0.5">
              Hotel Management
            </p>
          </div>
        )}
        {!closeMobile ? (
          <button
            onClick={() => handleCollapse(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`
              flex-shrink-0 w-[26px] h-[26px] rounded-[8px]
              bg-white/[0.04] border border-white/[0.08]
              hover:border-[#78B800]/40 hover:bg-[#78B800]/10
              text-white/30 hover:text-[#78B800]
              flex items-center justify-center transition-all duration-200
              ${slim ? "mx-auto" : "ml-auto"}
            `}
          >
            <CollapseIcon flipped={collapsed} />
          </button>
        ) : (
          <button
            onClick={closeMobile}
            aria-label="Close menu"
            className="ml-auto flex-shrink-0 w-[26px] h-[26px] rounded-[8px] bg-white/[0.04] border border-white/[0.08] hover:border-red-500/40 hover:bg-red-500/[0.08] text-white/30 hover:text-red-400 flex items-center justify-center transition-all duration-200"
          >
            <XIcon />
          </button>
        )}
      </div>

      {/* ── NAVIGATION ── */}
      <nav className="flex-1 overflow-y-auto py-3 px-2" style={{ scrollbarWidth: "none" }}>

        {/* ── Overview — visible to everyone ── */}
        <SectionLabel label="Overview" slim={slim} />

        <NavLink href="/dashboard" icon={<DashboardIcon />} label="Dashboard" slim={slim} pathname={pathname} onClick={closeMobile} />

   
        <Divider />

        {/* ── Properties ── */}
        <SectionLabel label="Properties" slim={slim} />

        {/* All Hotels: everyone */}
        <NavLink href="/dashboard/addhotel" icon={<PlusIcon />} label="Add Hotel" slim={slim} pathname={pathname} onClick={closeMobile} />
        <NavLink href="/dashboard/addroom" icon={<PlusIcon />} label="Add Room" slim={slim} pathname={pathname} onClick={closeMobile} />
        <NavLink href="/dashboard/allhotel" icon={<PlusIcon />} label="All Hotel" slim={slim} pathname={pathname} onClick={closeMobile} />
        <NavLink href="/dashboard/alluser" icon={<PlusIcon />} label="All User" slim={slim} pathname={pathname} onClick={closeMobile} />

        {/* All Rooms: everyone */}
        <NavLink href="/dashboard/allrooms" icon={<BedIcon />} label="All Rooms" slim={slim} pathname={pathname} onClick={closeMobile} />

        <Divider />

        {/* ── Operations ── */}
        <SectionLabel label="Operations" slim={slim} />

        {/* Bookings: everyone */}
        <NavLink href="/dashboard/paymenthistory" icon={<CalendarIcon />} label="Payment History" badge={12} slim={slim} pathname={pathname} onClick={closeMobile} />

        {/* Reports + Payments: admin + manager */}
        {(role === "admin" || role === "manager") && (
          <>
            <NavLink href="/dashboard/reports" icon={<ClipboardIcon />} label="Reports" slim={slim} pathname={pathname} onClick={closeMobile} />
            <NavLink href="/dashboard/payments" icon={<CreditCardIcon />} label="Payments" slim={slim} pathname={pathname} onClick={closeMobile} />
          </>
        )}

        <Divider />

        {/* ── Admin — admin only ── */}
        {role === "admin" && (
          <>
            <SectionLabel label="Admin" slim={slim} />
            <NavLink href="/dashboard/users" icon={<UsersIcon />} label="All Users" slim={slim} pathname={pathname} onClick={closeMobile} />
            <NavLink href="/dashboard/news/add" icon={<NewsIcon />} label="Add News" slim={slim} pathname={pathname} onClick={closeMobile} />
            <NavLink href="/dashboard/permissions" icon={<ShieldIcon />} label="Permissions" slim={slim} pathname={pathname} onClick={closeMobile} />
          </>
        )}

        {/* Add News: manager can also post news but not see the admin section */}
        {role === "manager" && (
          <>
            <SectionLabel label="Content" slim={slim} />
            <NavLink href="/dashboard/news/add" icon={<NewsIcon />} label="Add News" slim={slim} pathname={pathname} onClick={closeMobile} />
          </>
        )}

      </nav>

      {/* ── Footer ── */}
      <div className="flex-shrink-0 border-t border-white/[0.06] p-2 space-y-0.5">

        <Link
          href="/dashboard/settings"
          onClick={closeMobile}
          className={`relative flex items-center gap-2.5 rounded-[10px] text-white/40 hover:text-white hover:bg-white/[0.05] transition-all duration-150 group ${slim ? "justify-center w-11 h-11 mx-auto px-0" : "px-2.5 py-2"}`}
        >
          <SettingsIcon />
          {!slim && <span className="text-[13px] font-medium">Settings</span>}
          {slim && (
            <span className="pointer-events-none absolute left-full ml-3 px-3 py-1.5 bg-[#2a2b2c] border border-white/10 text-white text-xs font-semibold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50">
              Settings
            </span>
          )}
        </Link>

        <Link
          href="/logout"
          onClick={closeMobile}
          className={`relative flex items-center gap-2.5 rounded-[10px] text-white/40 hover:text-red-400 hover:bg-red-500/[0.07] transition-all duration-150 group ${slim ? "justify-center w-11 h-11 mx-auto px-0" : "px-2.5 py-2"}`}
        >
          <LogOutIcon />
          {!slim && <span className="text-[13px] font-medium">Log Out</span>}
          {slim && (
            <span className="pointer-events-none absolute left-full ml-3 px-3 py-1.5 bg-[#2a2b2c] border border-white/10 text-white text-xs font-semibold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50">
              Log Out
            </span>
          )}
        </Link>

        {/* User card */}
        {!slim ? (
          <div className="flex items-center gap-2.5 mt-2 p-2.5 rounded-[10px] bg-white/[0.03] border border-white/[0.06] hover:border-white/10 transition-all duration-200">
            <div className="relative flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-full object-cover ring-2 ring-[#78B800]/30" />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#78B800] border-2 border-[#181818]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-white text-[11px] font-semibold truncate">{userName}</p>
              <p className="text-white/30 text-[10px] truncate">{userEmail}</p>
            </div>
            <span className={`text-[8px] font-black tracking-wide uppercase px-1.5 py-0.5 rounded-full ${
              role === "admin" ? "bg-red-500/20 text-red-400"
              : role === "manager" ? "bg-blue-500/20 text-blue-400"
              : role === "staff" ? "bg-[#78B800]/20 text-[#78B800]"
              : "bg-white/10 text-white/50"
            }`}>
              {role}
            </span>
          </div>
        ) : (
          <div className="relative group mx-auto w-11 h-11 mt-2 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={userAvatar} alt={userName} className="w-9 h-9 rounded-full object-cover ring-2 ring-[#78B800]/30" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#78B800] border-2 border-[#181818]" />
            <span className="pointer-events-none absolute left-full ml-3 px-3 py-1.5 bg-[#2a2b2c] border border-white/10 text-white text-xs font-semibold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50">
              {userName}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes slide-from-left {
          from { opacity: 0; transform: translateX(-100%); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes backdrop-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .mobile-drawer   { animation: slide-from-left 0.28s cubic-bezier(.4,0,.2,1) both; }
        .mobile-backdrop { animation: backdrop-in 0.22s both; }
        nav::-webkit-scrollbar { display: none; }
      `}</style>

      {/* DESKTOP — sticky sidebar */}
      <aside className="hidden lg:flex flex-shrink-0 h-screen sticky top-0 z-20">
        <Body slim={collapsed} />
      </aside>

      {/* MOBILE — thin topbar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 h-14 flex items-center justify-between px-4 bg-[#181818]/95 backdrop-blur-md border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 flex-shrink-0">
            <div className="absolute inset-0 bg-[#78B800] rounded-[6px] rotate-45" />
            <div className="absolute inset-[2.5px] bg-[#181818] rounded-[4px] rotate-45" />
            <span className="absolute inset-0 flex items-center justify-center text-[#78B800] font-black text-[11px]">H</span>
          </div>
          <span className="text-white font-black text-[12px] tracking-[0.12em] uppercase" style={{ fontFamily: "Georgia, serif" }}>
            Haven
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
          className="w-9 h-9 rounded-[10px] bg-white/[0.06] border border-white/10 hover:border-[#78B800]/40 hover:bg-[#78B800]/10 text-white/50 hover:text-[#78B800] flex items-center justify-center transition-all duration-200"
        >
          <MenuIcon />
        </button>
      </div>

      {/* MOBILE — slide-in drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/65 backdrop-blur-sm mobile-backdrop" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 mobile-drawer">
            <Body closeMobile={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}