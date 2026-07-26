// app/booking/[id]/page.tsx
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import StripeEmbeddedForm from "../../../component/stripe/StripeEmbeddedForm";

// Ensure this matches your variable name inside your local .env.local file
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

export default function BookingCheckoutPage() {
  // In Next.js dynamic routing, the folder name [id] matches the key parameter name here
  const { id: bookingId } = useParams(); 
  
  const [gateway, setGateway] = useState<"STRIPE" | "SSLCOMMERZ">("SSLCOMMERZ");
  const [isLoading, setIsLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [txnId, setTxnId] = useState<string>("");



  console.log("Booking ID from URL params:", bookingId);
  const handleCheckoutSubmission = async () => {
    setIsLoading(true);
    setClientSecret(null);

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      if (!backendUrl) {
        throw new Error("NEXT_PUBLIC_BACKEND_URL environment variable is missing!");
      }

      // DIRECT CALL: Request session generation by wrapping payload keys inside a 'body' block
const paymentInitResponse = await fetch(`${backendUrl}/api/v1/payments/initiate`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    bookingId: bookingId as string,
    gateway: gateway as string,
  }),
});
      const paymentData = await paymentInitResponse.json();

      if (!paymentInitResponse.ok) {
        throw new Error(paymentData?.message || "Server validation rejected payload payload structure!");
      }

      // ROUTING ACTIONS
      if (gateway === "SSLCOMMERZ" && paymentData?.data?.paymentUrl) {
        // Redirect directly to SSLCommerz hosted interface
        window.location.href = paymentData.data.paymentUrl;
      } else if (gateway === "STRIPE" && paymentData?.data?.clientSecret) {
        // Initialize Stripe interactive elements container state
        setClientSecret(paymentData.data.clientSecret);
        setTxnId(paymentData.data.transactionId);
      }
    } catch (err) {
      console.error("Execution Exception Caught:", err);
      alert(err instanceof Error ? err.message : "Internal system workflow execution error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#1C1C1D] text-white py-16 px-4">
      <div className="max-w-xl mx-auto bg-[#222324] border border-white/5 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "Georgia, serif" }}>Finalize Reservation</h1>
        <p className="text-white/40 text-xs tracking-wider uppercase mb-8">Secure Gateway Processing Environment</p>

        {!clientSecret && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setGateway("SSLCOMMERZ")}
                className={`p-5 rounded-2xl border text-left transition-all ${gateway === "SSLCOMMERZ" ? "border-[#78B800] bg-[#78B800]/5" : "border-white/5 bg-[#1C1C1D]"}`}
              >
                <span className="block font-bold text-sm text-white">SSLCommerz</span>
                <span className="text-[10px] text-white/40 block mt-1">Cards / Mobile Banking</span>
              </button>

              <button
                type="button"
                onClick={() => setGateway("STRIPE")}
                className={`p-5 rounded-2xl border text-left transition-all ${gateway === "STRIPE" ? "border-[#78B800] bg-[#78B800]/5" : "border-white/5 bg-[#1C1C1D]"}`}
              >
                <span className="block font-bold text-sm text-white">Stripe Checkout</span>
                <span className="text-[10px] text-white/40 block mt-1">International Credit Cards</span>
              </button>
            </div>

            <button
              onClick={handleCheckoutSubmission}
              disabled={isLoading}
              className="w-full bg-[#78B800] text-[#1C1C1D] font-black text-xs tracking-[0.2em] uppercase py-4 rounded-xl hover:bg-[#89d100] disabled:opacity-50 transition-all"
            >
              {isLoading ? "Generating Payment Session..." : "Proceed to Payment"}
            </button>
          </div>
        )}

        {clientSecret && gateway === "STRIPE" && (
          <div className="mt-4 space-y-4">
            <div className="flex justify-between items-center bg-[#1C1C1D] px-4 py-3 rounded-xl border border-white/5 text-xs text-white/60">
              <span>Transaction Reference: <b>{txnId}</b></span>
              <button onClick={() => setClientSecret(null)} className="text-red-400 font-bold hover:underline">Cancel</button>
            </div>
            <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: "night" } }}>
              <StripeEmbeddedForm transactionId={txnId} />
            </Elements>
          </div>
        )}
      </div>
    </main>
  );
}
