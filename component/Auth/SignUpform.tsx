// components/SignUpForm.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/* ─── UI Icons ─── */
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

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

/* ─── Password Strength Helper ─── */
function getStrength(pw: string): number {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];
const STRENGTH_COLORS = ["", "bg-red-500", "bg-orange-400", "bg-yellow-400", "bg-[#78B800]"];
const STRENGTH_TEXT = ["", "text-red-400", "text-orange-400", "text-yellow-400", "text-[#78B800]"];

/* ─── Input Field ─── */
interface InputFieldProps {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  rightEl?: React.ReactNode;
  id: string;
  error?: string;
  name: string;
}

function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
  rightEl,
  id,
  error,
  name,
}: InputFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[10px] font-bold tracking-[0.22em] uppercase text-white/45 mb-2"
      >
        {label}
      </label>

      <div
        className={`relative flex items-center rounded-xl border transition-all duration-300 ${
          error
            ? "border-red-500/50 bg-red-500/5"
            : focused
            ? "border-[#78B800]/60 bg-[#78B800]/5 shadow-[0_0_0_2px_rgba(120,184,0,0.12)]"
            : "border-white/8 bg-[#2a2a2b] hover:border-white/16"
        }`}
      >
        {icon && (
          <span
            className={`absolute left-3.5 transition-colors duration-300 ${
              focused ? "text-[#78B800]" : "text-white/25"
            }`}
          >
            {icon}
          </span>
        )}

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent text-white text-sm font-light placeholder-white/20 outline-none py-3.5 pl-10 pr-10"
        />

        {rightEl && <span className="absolute right-3.5 flex items-center">{rightEl}</span>}
      </div>

      {error && <p className="text-red-400 text-[10px] mt-1.5 font-medium">{error}</p>}
    </div>
  );
}

/* ─── Types ─── */
interface ServerResponse {
  success: boolean;
  error?: string;
}

/* ─── Main Component ─── */
export default function SignUpForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [step, setStep] = useState(1);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, []);

  const strength = getStrength(form.password);

  const validate = () => {
    const e: { [key: string]: string } = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.includes("@")) e.email = "Enter a valid email address";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    if (!agreed) e.agreed = "You must accept the terms";
    return e;
  };

  // ✅ API call now lives directly in the component, no dead prop needed
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/users/create-user`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      const data: ServerResponse & { message?: string } = await res.json();

      if (data?.success) {
        setStep(2); // ✅ Show success screen first, login link handles navigation
      } else {
        setErrors({ server: data?.error || data?.message || "Registration failed." });
      }
    } catch {
      console.log(errors)
      setErrors({ server: "An unexpected error occurred." });
    } finally {
      setLoading(false);
    }
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  /* ─── Success Screen ─── */
  if (step === 2) {
    return (
      <div className="text-center max-w-sm mx-auto">
        <div className="w-20 h-20 rounded-full bg-[#78B800]/15 border-2 border-[#78B800]/40 flex items-center justify-center mx-auto mb-6 relative">
          <svg viewBox="0 0 24 24" fill="none" stroke="#78B800" strokeWidth="2.5" className="w-9 h-9">
            <polyline points="20,6 9,17 4,12" />
          </svg>
        </div>

        <h2 className="text-white text-3xl font-bold mb-2">Account Created!</h2>
        <p className="text-white/40 text-sm font-light mb-8">
          Welcome to Haven Hotels.
        </p>

        <Link
          href="/login"
          className="inline-flex w-full justify-center py-3.5 rounded-xl bg-[#78B800] text-white text-sm"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className={`transition-opacity duration-500 ${mounted ? "opacity-100" : "opacity-0"}`}>
      <form onSubmit={handleSubmit} className="space-y-5">
        {errors.server && (
          <p className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl">
            {errors.server}
          </p>
        )}

        <InputField
          id="name"
          name="name"
          label="Full Name"
          placeholder="John Doe"
          value={form.name}
          onChange={set("name")}
          icon={<UserIcon />}
          error={errors.name}
        />

        <InputField
          id="email"
          name="email"
          label="Email Address"
          placeholder="you@example.com"
          value={form.email}
          onChange={set("email")}
          icon={<MailIcon />}
          error={errors.email}
        />

        <InputField
          id="password"
          name="password"
          label="Password"
          type={showPass ? "text" : "password"}
          placeholder="••••••••"
          value={form.password}
          onChange={set("password")}
          icon={<LockIcon />}
          error={errors.password}
          rightEl={
            <button type="button" onClick={() => setShowPass(!showPass)}>
              <EyeIcon open={showPass} />
            </button>
          }
        />

        {/* ✅ Password strength indicator — was computed but never rendered */}
        {form.password.length > 0 && (
          <div className="space-y-1.5">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    i <= strength ? STRENGTH_COLORS[strength] : "bg-white/10"
                  }`}
                />
              ))}
            </div>
            <p className={`text-[10px] font-medium ${STRENGTH_TEXT[strength]}`}>
              {STRENGTH_LABELS[strength]}
            </p>
          </div>
        )}

        <InputField
          id="confirm"
          name="confirm"
          label="Confirm Password"
          type={showConf ? "text" : "password"}
          placeholder="••••••••"
          value={form.confirm}
          onChange={set("confirm")}
          icon={<LockIcon />}
          error={errors.confirm}
          rightEl={
            <button type="button" onClick={() => setShowConf(!showConf)}>
              <EyeIcon open={showConf} />
            </button>
          }
        />

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <span className="text-xs text-white/40">
            I agree to Terms and Privacy Policy
          </span>
        </div>

        {errors.agreed && <p className="text-red-400 text-xs">{errors.agreed}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-[#78B800] text-white text-sm disabled:opacity-50"
        >
          {loading ? "Loading..." : "Create Account"}
        </button>
      </form>
    </div>
  );
}