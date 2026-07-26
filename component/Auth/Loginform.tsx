"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";



/* ── Inline SVG Component Icons ── */
const EyeIcon = ({ open }: { open: boolean }) =>
  open ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

export default async function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const router = useRouter();
 



  useEffect(() => {
    setMounted(true);
  }, []);


const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();  // ✅ This must be called on the form event

  if (!email || !password) {
    setShake(true);
    setTimeout(() => setShake(false), 600);
    return;
  }

  try {
    setLoading(true);

    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data?.success) {
      if (data?.data?.accessToken) {
        localStorage.setItem("accessToken", data.data.accessToken);
      }
      router.push("/");
    } else {
      alert(data?.message || "Invalid email or password");
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  } catch (error: any) {
    console.error(error);
    alert("Something went wrong. Please try again.");
    setShake(true);
    setTimeout(() => setShake(false), 600);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className={`w-full max-w-md mx-4 relative z-10 transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${shake ? "anim-shake" : ""}`}>
      
      {/* ── Heading Header Text Info ── */}
      <div className="flex flex-col items-center mb-8 text-center anim-fade-in">
        <Link href="/" className="flex items-center gap-3 group mb-4">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-[#78B800] rounded-xl rotate-45 group-hover:rotate-[60deg] transition-transform duration-500 shadow-[0_0_20px_rgba(120,184,0,0.3)]" />
            <div className="absolute inset-[3px] bg-[#1C1C1D] rounded-lg rotate-45" />
            <span className="absolute inset-0 flex items-center justify-center text-[#78B800] font-black text-base tracking-tighter">H</span>
          </div>
        </Link>
        <h1 className="font-display text-4xl text-white font-bold tracking-wide">Welcome Back</h1>
        <p className="text-white/50 text-sm mt-2 tracking-wide font-light">Enter details to step back into luxury</p>
      </div>

      {/* ── Glowing Card Container Form ── */}
      <div className="bg-[#242426]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-[0_24px_60px_rgba(0,0,0,0.4)] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#78B800]/30 to-transparent" />
        
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Email Input Field */}
          <div className="space-y-2">
            <label className={`text-xs uppercase tracking-widest font-semibold transition-colors duration-300 ${focusedField === "email" ? "text-[#78B800]" : "text-white/60"}`}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              required
              placeholder="name@example.com"
              className="w-full bg-[#1C1C1D]/80 border border-white/10 text-white rounded-xl px-4 py-3.5 text-sm font-medium placeholder-white/20 focus:outline-none focus:border-[#78B800]/60 input-glow transition-all duration-300"
            />
          </div>

          {/* Password Input Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className={`text-xs uppercase tracking-widest font-semibold transition-colors duration-300 ${focusedField === "password" ? "text-[#78B800]" : "text-white/60"}`}>
                Password
              </label>
              <Link href="/forgot" className="text-xs text-[#78B800]/80 hover:text-[#78B800] hover:underline tracking-wide transition-colors">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                required
                placeholder="••••••••"
                className="w-full bg-[#1C1C1D]/80 border border-white/10 text-white rounded-xl pl-4 pr-11 py-3.5 text-sm font-medium placeholder-white/20 focus:outline-none focus:border-[#78B800]/60 input-glow transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors p-1"
              >
                <EyeIcon open={showPass} />
              </button>
            </div>
          </div>

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full relative mt-2 py-3.5 rounded-xl font-bold tracking-widest uppercase text-sm text-[#1C1C1D] bg-[#78B800] overflow-hidden group transition-all duration-300 hover:shadow-[0_0_28px_rgba(120,184,0,0.4)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-[#1C1C1D]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Verifying...</span>
              </div>
            ) : (
              <>
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]" />
                <span className="relative z-10">LOGIN</span>
              </>
            )}
          </button>
        </form>

        {/* Separator Line */}
        <div className="relative my-6 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5" /></div>
          <span className="relative bg-[#242426] px-3 text-[10px] uppercase font-bold tracking-[0.2em] text-white/30">Or Continue With</span>
        </div>

        {/* OAuth Social Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button onClick={(e) => { e.preventDefault(); signIn("google", { callbackUrl: "/" }); }} className="flex items-center justify-center gap-2 py-3 border border-white/10 rounded-xl bg-[#1C1C1D]/50 hover:bg-white/5 hover:border-white/20 transition-all duration-300 text-white font-medium text-sm"
          
          >
            <GoogleIcon />
            <span>Google</span>
          </button>
          <button onClick={(e) => { e.preventDefault(); signIn("github", { callbackUrl: "/" }); }} className="flex items-center justify-center gap-2 py-3 border border-white/10 rounded-xl bg-[#1C1C1D]/50 hover:bg-white/5 hover:border-white/20 transition-all duration-300 text-white font-medium text-sm">
            <GithubIcon />
            <span>GitHub</span>
          </button>
        </div>
      </div>

      {/* Account Footer Trigger */}
      <p className="text-center text-sm mt-6 text-white/40 font-light tracking-wide">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-[#78B800] font-semibold hover:underline ml-1">
          Create Account
        </Link>
      </p>
    </div>
  );
}
