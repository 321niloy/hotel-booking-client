// components/navbar/DesktopLinks.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface LinkItem {
  label: string;
  href: string;
}

export default function DesktopLinks({ 
  links
}: { 
  links: LinkItem[]; 
}) {
  const pathname = usePathname();
  return (
    <div className="hidden lg:flex items-center gap-1">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`relative px-4 py-2 text-sm font-semibold tracking-widest uppercase transition-all duration-300 group ${
              isActive ? "text-[#78B800]" : "text-white/70 hover:text-white"
            }`}
          >
            {link.label}
            <span
              className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#78B800] rounded-full transition-all duration-300 ${
                isActive ? "w-4/5" : "w-0 group-hover:w-4/5"
              }`}
            />
          </Link>
        );
      })}
    </div>
  );
}
