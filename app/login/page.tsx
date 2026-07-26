// app/login/page.tsx

import LoginForm from "../../component/Auth/Loginform";
import styles from "./login.module.css";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1,
  x: Math.random() * 100,
  delay: Math.random() * 8,
  duration: Math.random() * 10 + 12,
  opacity: Math.random() * 0.4 + 0.1,
}));

export default function LoginPage() {
  return (
    <div className={`${styles.fontBody} min-h-screen bg-[#1C1C1D] flex items-center justify-center relative overflow-hidden`}>

      {/* ── Background Architecture ── */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-[#78B800]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#78B800]/4 blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-[#78B800]/3 blur-[160px]" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating background particles generated instantly via SSR */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className={`absolute rounded-full bg-[#78B800] pointer-events-none ${styles.animFloat}`}
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            bottom: "-10px",
            "--op": p.opacity,
            "--dur": `${p.duration}s`,
            "--delay": `${p.delay}s`,
            opacity: 0,
          } as React.CSSProperties}
        />
      ))}

      {/* ── Scoped Interactive Component Call ── */}
      <LoginForm />

    </div>
  );
}
