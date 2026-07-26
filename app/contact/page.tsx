"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

/* ─── Icons ─── */
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.95-1.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
    <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
  </svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);
const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const ChevronIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <polyline points="6,9 12,15 18,9"/>
  </svg>
);
const CheckCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#78B800" strokeWidth="2" className="w-6 h-6">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22,4 12,14.01 9,11.01"/>
  </svg>
);
const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);
const BuildingIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
    <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M8 10h2v4H8zM14 10h2v4h-2z"/>
  </svg>
);
const HeadphonesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
  </svg>
);
const PartnerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22,2 15,22 11,13 2,9"/>
  </svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.738l7.73-8.835L1.254 2.25H8.08l4.26 5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

/* ─── Types ─── */
type FormState = {
  name: string;
  email: string;
  subject: string;
  type: string;
  message: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  type?: string;
  message?: string;
};

type FaqItemType = {
  q: string;
  a: string;
};

type ContactCardType = {
  icon: React.ReactNode;
  title: string;
  desc: string;
  detail: string;
  sub: string;
  highlight: boolean;
};

/* ─── Data ─── */
const INQUIRY_TYPES: string[] = [
  "General Inquiry",
  "Booking Support",
  "Hotel Partnership",
  "Refund & Cancellation",
  "Technical Issue",
  "Press & Media",
  "Corporate Travel",
  "Other",
];

const CONTACT_CARDS: ContactCardType[] = [
  {
    icon: <HeadphonesIcon />,
    title: "24/7 Guest Support",
    desc: "Round-the-clock help for booking issues, check-in support, and anything in between.",
    detail: "support@havenhotels.com",
    sub: "Avg. response: under 2 hours",
    highlight: true,
  },
  {
    icon: <PartnerIcon />,
    title: "Hotel Partnerships",
    desc: "List your property on Haven and reach millions of travellers across 120+ cities worldwide.",
    detail: "partners@havenhotels.com",
    sub: "Business inquiries welcome",
    highlight: false,
  },
  {
    icon: <PhoneIcon />,
    title: "Phone Support",
    desc: "Speak directly with our team for urgent booking assistance or complex travel queries.",
    detail: "+1 (800) HAVEN-01",
    sub: "Mon–Sun · 6am–midnight EST",
    highlight: false,
  },
  {
    icon: <GlobeIcon />,
    title: "Global Offices",
    desc: "Regional support teams based in New York, London, Dubai, Singapore, and Sydney.",
    detail: "120+ Cities Covered",
    sub: "Local expertise, global reach",
    highlight: false,
  },
];

const FAQS: FaqItemType[] = [
  {
    q: "How do I modify or cancel a booking?",
    a: "Log into your account, go to My Bookings, select the reservation and click Modify or Cancel. Free cancellation is available on most properties up to 24 hours before check-in.",
  },
  {
    q: "Can I book for someone else?",
    a: "Absolutely. During checkout, select 'Booking for someone else' and enter the guest's details. The confirmation will be sent to your email.",
  },
  {
    q: "How do I list my hotel on Haven?",
    a: "Visit our Partner Portal or email partners@havenhotels.com. Our team reviews all applications within 3–5 business days and guides you through the verification process.",
  },
  {
    q: "What if my hotel doesn't match the listing?",
    a: "Contact our support team within 24 hours of check-in with photos. We take listing accuracy very seriously and offer a full resolution — including rebooking at our cost in serious cases.",
  },
  {
    q: "Do you offer corporate or group booking rates?",
    a: "Yes. Our corporate travel desk offers negotiated rates, dedicated account managers, and consolidated billing for teams of all sizes. Reach out to corporate@havenhotels.com.",
  },
];

/* ─── Input component ─── */
function Field({ label, id, type = "text", value, onChange, placeholder, icon, required, error }: {
  label: string;
  id: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  required?: boolean;
  error?: string | null;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="block text-[10px] font-bold tracking-[0.22em] uppercase text-white/40 mb-2">
        {label}{required && <span className="text-[#78B800] ml-1">*</span>}
      </label>
      <div className={`relative flex items-center rounded-xl border transition-all duration-300 ${
        error     ? "border-red-500/50 bg-red-500/5"
        : focused  ? "border-[#78B800]/55 bg-[#78B800]/4 shadow-[0_0_0_3px_rgba(120,184,0,0.08)]"
        : "border-white/8 bg-[#242526] hover:border-white/15"
      }`}>
        {icon && (
          <span className={`absolute left-3.5 transition-colors duration-300 pointer-events-none ${focused ? "text-[#78B800]" : "text-white/25"}`}>{icon}</span>
        )}
        <input
          id={id} type={type} value={value} onChange={onChange} placeholder={placeholder}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className={`w-full bg-transparent text-white text-sm font-light placeholder-white/20 outline-none py-3.5 pr-4 ${icon ? "pl-10" : "pl-4"}`}
        />
        <span className={`absolute right-3 w-1.5 h-1.5 rounded-full bg-[#78B800] transition-all duration-300 flex-shrink-0 ${focused ? "opacity-100 scale-100" : "opacity-0 scale-0"}`} />
      </div>
      {error && <p className="text-red-400 text-[10px] mt-1.5">{error}</p>}
    </div>
  );
}

/* ─── FAQ Item ─── */
function FaqItem({ item, index, visible }: {
  item: FaqItemType;
  index: number;
  visible: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`border border-white/6 rounded-2xl overflow-hidden transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${open ? "border-[#78B800]/25 bg-[#78B800]/3" : "bg-[#242526] hover:border-white/10"}`}
      style={{ transitionDelay: `${0.05 * index}s` }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left group"
      >
        <div className="flex items-center gap-3">
          <span className={`text-xs font-black tracking-widest transition-colors duration-200 ${open ? "text-[#78B800]" : "text-white/20"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className={`text-sm font-semibold transition-colors duration-200 ${open ? "text-white" : "text-white/65 group-hover:text-white/85"}`}>
            {item.q}
          </span>
        </div>
        <span className={`flex-shrink-0 w-7 h-7 rounded-lg border flex items-center justify-center transition-all duration-300 ${
          open ? "bg-[#78B800] border-[#78B800] text-[#1C1C1D] rotate-180" : "border-white/10 text-white/30 group-hover:border-white/20"
        }`}>
          <ChevronIcon />
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-400 ease-in-out ${open ? "max-h-40" : "max-h-0"}`}>
        <p className="px-6 pb-5 text-sm text-white/45 font-light leading-relaxed border-t border-white/5 pt-4 ml-9">
          {item.a}
        </p>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function ContactPage() {
  const [form, setForm]       = useState<FormState>({ name: "", email: "", subject: "", type: "", message: "" });
  const [errors, setErrors]   = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);
  const [visible, setVisible] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.name.trim())          e.name    = "Name is required";
    if (!form.email.includes("@"))  e.email   = "Valid email required";
    if (!form.type)                 e.type    = "Please select an inquiry type";
    if (form.message.trim().length < 20) e.message = "Please write at least 20 characters";
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false);
    setSent(true);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family:'Cormorant Garamond',serif; }
        .font-body    { font-family:'DM Sans',sans-serif; }

        @keyframes fade-up   { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fade-left { from{opacity:0;transform:translateX(-28px)} to{opacity:1;transform:translateX(0)} }
        @keyframes fade-right{ from{opacity:0;transform:translateX(28px)} to{opacity:1;transform:translateX(0)} }
        @keyframes shimmer   { 0%{transform:translateX(-100%) skewX(-15deg)} 100%{transform:translateX(250%) skewX(-15deg)} }
        @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes pop-in    { 0%{opacity:0;transform:scale(0.8) rotate(-6deg)} 70%{transform:scale(1.05) rotate(1deg)} 100%{opacity:1;transform:scale(1) rotate(0)} }
        @keyframes ping-once { 0%{transform:scale(1);opacity:.6} 100%{transform:scale(1.8);opacity:0} }
        @keyframes float     { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes line-grow { from{width:0} to{width:3rem} }
        @keyframes count-up  { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

        .anim-fade-up    { animation: fade-up   0.7s both; }
        .anim-fade-left  { animation: fade-left 0.7s both; }
        .anim-fade-right { animation: fade-right 0.7s both; }
        .anim-pop-in     { animation: pop-in    0.55s cubic-bezier(.4,0,.2,1) both; }
        .anim-spin       { animation: spin-slow  1s linear infinite; }
        .anim-float      { animation: float 5s ease-in-out infinite; }
        .line-grow       { animation: line-grow 0.8s both; }

        .textarea-field { resize: none; }
        .textarea-field:focus { outline: none; }

        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(120,184,0,.3); border-radius: 9999px; }
      `}</style>

      <div ref={pageRef} className="font-body min-h-screen bg-[#1C1C1D] relative overflow-hidden">

        {/* ─── Background ─── */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#78B800]/5 blur-[140px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#78B800]/4 blur-[130px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-[#78B800]/3 blur-[180px]" />
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage:"linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
            backgroundSize:"60px 60px",
          }}/>
          <div className="absolute top-[8%] left-[-6%] w-[55%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/12 to-transparent rotate-[-16deg]" />
          <div className="absolute bottom-[10%] right-[-6%] w-[50%] h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/10 to-transparent rotate-[-16deg]" />
        </div>

        {/* ═════════════════════════════════════════
            HERO BANNER
        ═════════════════════════════════════════ */}
        <div className="relative z-10 pt-28 pb-20 px-4">
          {/* Top accent */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#78B800]/30 to-transparent mb-0 absolute top-0 left-0" />

          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">

              {/* Left headline */}
              <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`h-[2px] bg-[#78B800] rounded-full ${visible ? "line-grow" : "w-0"}`} />
                  <span className="text-[#78B800] text-[10px] font-bold tracking-[0.4em] uppercase">Get In Touch</span>
                  <span className={`h-[2px] bg-[#78B800] rounded-full ${visible ? "line-grow" : "w-0"}`} />
                </div>
                <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-bold text-white leading-[1.04] tracking-tight">
                  We're Here
                  <br/>
                  <em className="not-italic text-[#78B800]">For You.</em>
                </h1>
                <p className="text-white/40 text-base sm:text-lg font-light mt-5 max-w-xl leading-relaxed">
                  Haven connects travellers with 3,200+ hotels across 120+ cities worldwide.
                  Whether you need booking help, want to list your property, or just have a question
                  — our global team is ready.
                </p>
              </div>

              {/* Right — floating stats */}
              <div
                className={`flex flex-wrap gap-4 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
                style={{ transitionDelay: "0.15s" }}
              >
                {[
                  { num: "2 hrs",  label: "Avg. Response Time", icon: <ClockIcon /> },
                  { num: "120+",   label: "Cities Supported",   icon: <GlobeIcon /> },
                  { num: "24/7",   label: "Live Support",        icon: <HeadphonesIcon /> },
                  { num: "3.2K+",  label: "Partner Hotels",     icon: <BuildingIcon /> },
                ].map(({ num, label, icon }, i) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-2 px-5 py-4 rounded-2xl bg-white/3 border border-white/6 hover:border-[#78B800]/25 hover:bg-[#78B800]/5 transition-all duration-300 min-w-[110px] group"
                    style={{ transitionDelay: `${0.2 + i * 0.08}s` }}
                  >
                    <span className="text-[#78B800]/60 group-hover:text-[#78B800] transition-colors duration-300">{icon}</span>
                    <span className="font-display text-2xl font-bold text-white leading-none">{num}</span>
                    <span className="text-white/30 text-[9px] tracking-[0.2em] uppercase text-center leading-tight">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ═════════════════════════════════════════
            CONTACT CARDS
        ═════════════════════════════════════════ */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTACT_CARDS.map((card, i) => (
              <div
                key={card.title}
                className={`
                  relative flex flex-col gap-3 p-6 rounded-2xl border transition-all duration-700 group cursor-default
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
                  ${card.highlight
                    ? "bg-[#78B800]/8 border-[#78B800]/25 hover:border-[#78B800]/50 hover:shadow-[0_8px_40px_rgba(120,184,0,0.15)]"
                    : "bg-white/[0.02] border-white/5 hover:border-[#78B800]/20 hover:bg-[#78B800]/3"
                  }
                `}
                style={{ transitionDelay: `${0.05 + i * 0.08}s` }}
              >
                {card.highlight && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#78B800] animate-pulse" />
                    <span className="text-[#78B800] text-[9px] tracking-widest uppercase font-bold">Live</span>
                  </div>
                )}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  card.highlight ? "bg-[#78B800] text-[#1C1C1D]" : "bg-white/5 text-[#78B800] border border-white/8 group-hover:bg-[#78B800] group-hover:text-[#1C1C1D] group-hover:border-[#78B800]"
                }`}>
                  {card.icon}
                </div>
                <h3 className="text-white font-semibold text-sm leading-tight">{card.title}</h3>
                <p className="text-white/35 text-xs font-light leading-relaxed">{card.desc}</p>
                <div className="mt-auto pt-3 border-t border-white/5">
                  <p className={`text-xs font-semibold ${card.highlight ? "text-[#78B800]" : "text-white/70"}`}>{card.detail}</p>
                  <p className="text-white/25 text-[10px] mt-0.5">{card.sub}</p>
                </div>
                {/* Hover left bar */}
                <div className={`absolute left-0 top-6 bottom-6 w-[3px] bg-[#78B800] rounded-full transition-all duration-400 ${card.highlight ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
              </div>
            ))}
          </div>
        </div>

        {/* ═════════════════════════════════════════
            FORM + SIDEBAR
        ═════════════════════════════════════════ */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* ── Contact Form ── */}
            <div className="lg:col-span-2">
              <div
                className={`transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                style={{ transitionDelay: "0.2s" }}
              >
                {/* Form card */}
                <div className="p-[1px] rounded-3xl" style={{ background:"linear-gradient(135deg,rgba(120,184,0,.35),rgba(28,28,29,.6),rgba(120,184,0,.15))" }}>
                  <div className="bg-[#1e1f20] rounded-3xl px-6 sm:px-8 py-8 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/35 to-transparent" />

                    {sent ? (
                      /* Success state */
                      <div className="flex flex-col items-center justify-center py-16 text-center anim-pop-in">
                        <div className="relative mb-6">
                          <div className="w-20 h-20 rounded-full bg-[#78B800]/15 border-2 border-[#78B800]/35 flex items-center justify-center">
                            <CheckCircleIcon />
                          </div>
                          <div className="absolute inset-0 rounded-full border-2 border-[#78B800]/20" style={{ animation:"ping-once 1.5s ease-out forwards" }} />
                        </div>
                        <h3 className="font-display text-3xl font-bold text-white mb-3">Message Sent!</h3>
                        <p className="text-white/45 text-sm font-light max-w-md leading-relaxed mb-8">
                          Thanks for reaching out. Our team typically responds within 2 hours — check your inbox at <span className="text-[#78B800]">{form.email || "your email"}</span>.
                        </p>
                        <button
                          onClick={() => { setSent(false); setForm({ name:"", email:"", subject:"", type:"", message:"" }); }}
                          className="flex items-center gap-2 bg-[#78B800]/15 border border-[#78B800]/30 text-[#78B800] text-sm font-semibold px-6 py-3 rounded-xl hover:bg-[#78B800]/20 transition-all duration-300"
                        >
                          Send Another Message
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="mb-7">
                          <h2 className="font-display text-3xl font-bold text-white mb-1">Send Us a Message</h2>
                          <p className="text-white/35 text-sm font-light">We respond to every message — usually within 2 hours.</p>
                        </div>

                        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                          {/* Row 1 */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <Field id="name" label="Full Name" value={form.name} onChange={set("name")} placeholder="John Doe" icon={<UserIcon />} required error={errors.name} />
                            <Field id="email" label="Email Address" type="email" value={form.email} onChange={set("email")} placeholder="name@example.com" icon={<MailIcon />} required error={errors.email} />
                          </div>

                          {/* Row 2 */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {/* Inquiry type dropdown */}
                            <div>
                              <label className="block text-[10px] font-bold tracking-[0.22em] uppercase text-white/40 mb-2">
                                Inquiry Type <span className="text-[#78B800]">*</span>
                              </label>
                              <div className="relative">
                                <button
                                  type="button"
                                  onClick={() => setTypeOpen(o => !o)}
                                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border text-sm transition-all duration-300 ${
                                    errors.type ? "border-red-500/50 bg-red-500/5 text-red-400"
                                    : typeOpen   ? "border-[#78B800]/55 bg-[#78B800]/4 text-white"
                                    : form.type  ? "border-white/12 bg-[#242526] text-white"
                                    : "border-white/8 bg-[#242526] text-white/25 hover:border-white/15"
                                  }`}
                                >
                                  <span>{form.type || "Select a topic..."}</span>
                                  <span className={`transition-transform duration-300 text-white/40 ${typeOpen ? "rotate-180" : ""}`}><ChevronIcon /></span>
                                </button>
                                {typeOpen && (
                                  <div className="absolute top-full left-0 right-0 mt-1 bg-[#2a2b2c] border border-white/10 rounded-xl overflow-hidden z-50 shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
                                    {INQUIRY_TYPES.map(t => (
                                      <button
                                        key={t} type="button"
                                        onClick={() => { setForm(f => ({ ...f, type: t })); setTypeOpen(false); }}
                                        className={`w-full text-left px-4 py-3 text-sm transition-all duration-150 ${
                                          form.type === t ? "bg-[#78B800]/15 text-[#78B800] font-semibold" : "text-white/60 hover:bg-white/5 hover:text-white"
                                        }`}
                                      >{t}</button>
                                    ))}
                                  </div>
                                )}
                              </div>
                              {errors.type && <p className="text-red-400 text-[10px] mt-1.5">{errors.type}</p>}
                            </div>

                            <Field id="subject" label="Subject (optional)" value={form.subject} onChange={set("subject")} placeholder="Brief summary..." icon={<SendIcon />} />
                          </div>

                          {/* Message */}
                          <div>
                            <label htmlFor="message" className="block text-[10px] font-bold tracking-[0.22em] uppercase text-white/40 mb-2">
                              Your Message <span className="text-[#78B800]">*</span>
                            </label>
                            <div className={`relative rounded-xl border transition-all duration-300 ${
                              errors.message ? "border-red-500/50 bg-red-500/5"
                              : "border-white/8 bg-[#242526] focus-within:border-[#78B800]/55 focus-within:bg-[#78B800]/4 focus-within:shadow-[0_0_0_3px_rgba(120,184,0,0.08)]"
                            }`}>
                              <textarea
                                id="message"
                                value={form.message}
                                onChange={set("message")}
                                rows={5}
                                placeholder="Tell us how we can help — include any booking references, hotel names, or city details if relevant..."
                                className="textarea-field w-full bg-transparent text-white text-sm font-light placeholder-white/20 outline-none p-4 leading-relaxed"
                              />
                              <div className="absolute bottom-3 right-4 text-white/15 text-[10px]">{form.message.length} chars</div>
                            </div>
                            {errors.message && <p className="text-red-400 text-[10px] mt-1.5">{errors.message}</p>}
                          </div>

                          {/* Submit */}
                          <button
                            type="submit"
                            disabled={loading}
                            className="relative overflow-hidden group flex items-center justify-center gap-2.5 bg-[#78B800] hover:bg-[#89d100] text-[#1C1C1D] font-bold text-sm tracking-[0.2em] uppercase py-4 rounded-xl transition-all duration-300 hover:shadow-[0_0_35px_rgba(120,184,0,0.45)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                          >
                            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-15deg]" />
                            {loading ? (
                              <span className="flex items-center gap-2.5 relative z-10">
                                <span className="w-4 h-4 rounded-full border-2 border-[#1C1C1D]/30 border-t-[#1C1C1D] anim-spin" />
                                Sending Message...
                              </span>
                            ) : (
                              <span className="relative z-10 flex items-center gap-2"><SendIcon /> Send Message</span>
                            )}
                          </button>

                          <p className="text-white/20 text-[10px] text-center tracking-wide">
                            By submitting, you agree to Haven's{" "}
                            <Link href="/privacy" className="text-[#78B800]/60 hover:text-[#78B800] transition-colors">Privacy Policy</Link>.
                          </p>
                        </form>
                      </>
                    )}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                  </div>
                </div>
              </div>
            </div>

            {/* ── Sidebar ── */}
            <div
              className={`flex flex-col gap-5 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
              style={{ transitionDelay: "0.3s" }}
            >
              {/* Office info */}
              <div className="bg-[#242526] border border-white/5 rounded-2xl p-6">
                <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#78B800]" />
                  Global Headquarters
                </h3>
                {[
                  { icon: <MapPinIcon />, text: "350 Fifth Avenue, New York, NY 10118" },
                  { icon: <PhoneIcon />, text: "+1 (800) HAVEN-01" },
                  { icon: <MailIcon />, text: "support@havenhotels.com" },
                  { icon: <ClockIcon />, text: "Mon–Sun · 6am – Midnight EST" },
                ].map(({ icon, text }, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
                    <span className="text-[#78B800] mt-0.5 flex-shrink-0">{icon}</span>
                    <span className="text-white/50 text-xs font-light leading-relaxed">{text}</span>
                  </div>
                ))}
              </div>

              {/* Regional offices */}
              <div className="bg-[#242526] border border-white/5 rounded-2xl p-6">
                <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#78B800]" />
                  Regional Offices
                </h3>
                {[
                  { city: "London", region: "Europe", flag: "🇬🇧" },
                  { city: "Dubai", region: "Middle East", flag: "🇦🇪" },
                  { city: "Singapore", region: "Asia Pacific", flag: "🇸🇬" },
                  { city: "Sydney", region: "Oceania", flag: "🇦🇺" },
                  { city: "Nairobi", region: "Africa", flag: "🇰🇪" },
                ].map(({ city, region, flag }) => (
                  <div key={city} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0 group cursor-default">
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{flag}</span>
                      <span className="text-white/70 text-xs font-medium group-hover:text-white transition-colors duration-200">{city}</span>
                    </div>
                    <span className="text-white/25 text-[10px] tracking-wide">{region}</span>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="bg-[#242526] border border-white/5 rounded-2xl p-6">
                <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#78B800]" />
                  Follow Haven
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: <TwitterIcon />, label: "Twitter / X",  handle: "@havenhotels" },
                    { icon: <InstagramIcon />, label: "Instagram",  handle: "@havenhotels" },
                    { icon: <FacebookIcon />, label: "Facebook",    handle: "Haven Hotels" },
                    { icon: <LinkedInIcon />, label: "LinkedIn",    handle: "Haven Hotels" },
                  ].map(({ icon, label, handle }) => (
                    <Link
                      key={label} href="#"
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/3 border border-white/6 hover:border-[#78B800]/35 hover:bg-[#78B800]/6 text-white/45 hover:text-white transition-all duration-300 group"
                    >
                      <span className="text-[#78B800]/60 group-hover:text-[#78B800] transition-colors duration-200">{icon}</span>
                      <div>
                        <p className="text-[10px] font-semibold leading-none text-white/60 group-hover:text-white transition-colors">{label}</p>
                        <p className="text-[9px] text-white/25 mt-0.5">{handle}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Partner CTA */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#78B800]/12 to-[#78B800]/4 border border-[#78B800]/20 rounded-2xl p-6 group cursor-pointer hover:border-[#78B800]/40 transition-all duration-300">
                <div className="absolute top-3 right-3 w-16 h-16 rounded-full bg-[#78B800]/8 blur-[20px]" />
                <BuildingIcon />
                <div className="mt-3 mb-1">
                  <h4 className="text-white font-semibold text-sm">List Your Hotel</h4>
                  <p className="text-white/40 text-xs font-light mt-1 leading-relaxed">Reach millions of travellers. Join 3,200+ partner hotels on Haven.</p>
                </div>
                <Link href="/partners" className="inline-flex items-center gap-1.5 text-[#78B800] text-xs font-bold tracking-wide mt-3 hover:gap-3 transition-all duration-300">
                  Become a Partner <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ═════════════════════════════════════════
            FAQ SECTION
        ═════════════════════════════════════════ */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div
            className={`mb-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "0.4s" }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#78B800] rounded-full" />
              <span className="text-[#78B800] text-[10px] font-bold tracking-[0.4em] uppercase">Quick Answers</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
                Frequently Asked <em className="not-italic text-[#78B800]">Questions</em>
              </h2>
              <p className="text-white/30 text-sm font-light max-w-xs">Can't find your answer? Send us a message above.</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <FaqItem key={i} item={faq} index={i} visible={visible} />
            ))}
          </div>
        </div>

        {/* ═════════════════════════════════════════
            BOTTOM CTA STRIP
        ═════════════════════════════════════════ */}
        <div className="relative z-10 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              {/* Brand */}
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9">
                  <div className="absolute inset-0 bg-[#78B800] rounded-lg rotate-45" />
                  <div className="absolute inset-[3px] bg-[#1C1C1D] rounded-md rotate-45" />
                  <span className="absolute inset-0 flex items-center justify-center text-[#78B800] font-black text-sm">B</span>
                </div>
                <div>
                  <p className="text-white font-black text-sm tracking-[0.15em] uppercase" style={{ fontFamily:"Georgia,serif" }}>BANGLADESH</p>
                  <p className="text-[#78B800] text-[8px] tracking-[0.3em] uppercase">Hotels &amp; Resorts</p>
                </div>
              </div>
              <p className="text-white/20 text-xs text-center tracking-wide">
                120+ Cities · 3,200+ Hotels · 2.4M+ Happy Guests
              </p>
              <Link
                href="/hotels"
                className="relative overflow-hidden group flex items-center gap-2 bg-[#78B800] text-[#1C1C1D] font-bold text-xs tracking-[0.2em] uppercase px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(120,184,0,0.4)] hover:scale-[1.03]"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-15deg]" />
                <span className="relative z-10">Explore Hotels</span>
                <span className="relative z-10"><ArrowIcon /></span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}