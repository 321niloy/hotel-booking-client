import React from 'react';
import Link from 'next/link';

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-[#1C1C1D] text-[#FFFFFF] font-['Inter'] flex flex-col items-center justify-center p-4">
      
      {/* Visual Status Indicator */}
      <div className="h-16 w-16 rounded-full bg-[#78B800]/10 border border-[#78B800]/30 flex items-center justify-center mb-6">
        <svg className="h-8 w-8 text-[#78B800]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      {/* Title Size: 32px (H3) */}
      <h3 className="font-['Playfair_Display'] text-[32px] font-bold text-[#FFFFFF] mb-8">
        Payment Paid Done
      </h3>

      {/* Button Size: 16px (Paragraph Text Size) */}
      <Link 
        href="/" 
        className="bg-[#78B800] hover:bg-[#669C00] text-[#1C1C1D] font-bold text-[16px] px-8 py-3 rounded-lg transition-colors duration-200"
      >
        Go to Home
      </Link>

    </div>
  );
}
