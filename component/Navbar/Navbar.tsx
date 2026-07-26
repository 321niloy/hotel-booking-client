// components/navbar/Navbar.tsx
import Link from "next/link";
import DesktopLinks from "./DesktopLinks";
import MobileMenu from "./MobileMenu";
import AuthButtons from "./AuthButtons";


type UserProps = {
  user?: {
    name?:string | null | undefined,
    email?:string | null | undefined ,
    image?:string | null | undefined
  }
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Hotels", href: "/hotels" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Navbar({session}:{session:UserProps | null}) {

  
  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-[#1C1C1D]/95 backdrop-blur-md shadow-[0_4px_40px_rgba(120,184,0,0.08)] border-b border-white/5 transition-all duration-500">
      {/* Top accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#78B800] to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] relative">
          
          {/* ── Logo (Pure Server Rendered) ── */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-[#78B800] rounded-lg rotate-45 group-hover:rotate-[60deg] transition-transform duration-500" />
              <div className="absolute inset-[3px] bg-[#1C1C1D] rounded-md rotate-45" />
              <span className="absolute inset-0 flex items-center justify-center text-[#78B800] font-black text-sm tracking-tighter">B</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-black text-lg tracking-[0.15em] uppercase" style={{ fontFamily: "'Georgia', serif", letterSpacing: "0.12em" }}>
                BANGLADESH
              </span>
              <span className="text-[#78B800] text-[9px] tracking-[0.35em] uppercase font-semibold">
                Hotels &amp; Resorts
              </span>
            </div>
          </Link>

          {/* ── Desktop Nav Links (Client Component Hybrid) ── */}
          <DesktopLinks links={NAV_LINKS} />

          {/* ── Auth Action Buttons (Pure Server Rendered) ── */}
          <AuthButtons  user={session?.user}/>

          {/* ── Mobile Hamburger & Menu (Client Component Hybrid) ── */}
           {/* Find this line in Navbar.tsx and change it to pass just the user sub-object: */}
<MobileMenu links={NAV_LINKS} user={session?.user} />


        </div>
      </div>
    </nav>
  );
}
