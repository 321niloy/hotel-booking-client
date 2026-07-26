
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tranId = searchParams.get("tranId");

  return (
    <div className="min-h-screen bg-[#1C1C1D] text-white flex flex-col items-center justify-center p-6">
      <div className="bg-[#222324] border border-[#78B800]/30 rounded-3xl p-8 max-w-md w-full text-center shadow-xl">
        <div className="w-16 h-16 bg-[#78B800]/15 rounded-full flex items-center justify-center mx-auto mb-4 border border-[#78B800]/30">
          <svg className="w-8 h-8 text-[#78B800]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "Georgia, serif" }}>Booking Confirmed!</h1>
        <p className="text-white/60 text-sm mb-6">Your room booking payment processed smoothly inside our network system configuration.</p>
        
        {tranId && (
          <div className="bg-[#1C1C1D] rounded-xl p-3 mb-6 border border-white/5">
            <span className="block text-[10px] text-white/40 uppercase tracking-widest mb-1">Transaction Ref</span>
            <span className="text-xs font-mono text-[#78B800]">{tranId}</span>
          </div>
        )}
        
        <button onClick={() => router.push("/")} className="w-full bg-[#78B800] text-[#1C1C1D] font-bold text-xs tracking-widest uppercase py-3 rounded-xl hover:bg-[#89d100] transition-all">
          Go To Dashboard
        </button>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#1C1C1D] text-white flex items-center justify-center">Loading...</div>}>
      <Suspense fallback={null}><SuccessContent /></Suspense>
    </Suspense>
  );
}
