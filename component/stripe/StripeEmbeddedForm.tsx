
"use client";

import { useState } from "react";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";

export default function StripeEmbeddedForm({ transactionId }: { transactionId: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setErrorMessage(null);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/payment/success?tranId=${transactionId}`,
      },
    });

    if (error) {
      setErrorMessage(error.message ?? "An unexpected processing error occurred.");
    }
    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-[#1C1C1D] p-4 rounded-2xl border border-white/5">
        <PaymentElement options={{ layout: "tabs" }} />
      </div>

      {errorMessage && (
        <div className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
          {errorMessage}
        </div>
      )}

      <button
        disabled={!stripe || isProcessing}
        className="w-full bg-[#78B800] text-[#1C1C1D] font-bold text-xs tracking-widest uppercase py-4 rounded-xl hover:bg-[#89d100] disabled:opacity-40 transition-all shadow-[0_0_24px_rgba(120,184,0,0.2)]"
      >
        {isProcessing ? "Verifying Transaction..." : "Confirm & Pay Now"}
      </button>
    </form>
  );
}
