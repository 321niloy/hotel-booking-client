"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react"; 

type BookNowButtonProps = {
  roomId: string;
  hotelId: string;
  pricePerNight: number;
};

export default function BookNowButton({ roomId, hotelId, pricePerNight }: BookNowButtonProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { data: session, status } = useSession();

  const handleBookingAndRedirect = async () => {
    // Block action if the user isn't logged in
    if (status === "unauthenticated" || !session?.user?.email) {
      alert("Please log in to your account before reserving a room!");
      router.push("/login");
      return;
    }

    setIsLoading(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      if (!backendUrl) {
        throw new Error("NEXT_PUBLIC_BACKEND_URL is missing in environment setup.");
      }

      // ── Step 1: Fetch user profile from your backend using the session email ──
      // Update this endpoint path if your user-by-email route uses a different path
      const userResponse = await fetch(`${backendUrl}/api/v1/users/email/${session.user.email}`);
      const userData = await userResponse.json();
      console.log("Fetched user data:", userData);

      if (!userResponse.ok || !userData?.data?._id) {
        throw new Error(userData?.message || "Could not retrieve your database user profile ID.");
      }

      const exactUserId = userData?.data?._id; // This ensures you pass a valid MongoDB ObjectId

      // ── Step 2: Create the booking with the verified ObjectId ──
      const response = await fetch(`${backendUrl}/api/v1/bookings/create-booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: exactUserId, // 🚀 Now safely passing the Mongoose ObjectId
          roomId: roomId,
          hotelId: hotelId,
          checkInDate: new Date().toISOString(),
          checkOutDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
          totalAmount: pricePerNight,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.message || "Failed to create booking on server.");
      }

      // ── Step 3: Redirect to payment page ──
      const createdBookingId = result?.data?._id;
      router.push(`/booking/${createdBookingId}`);

    } catch (err) {
      console.error(err);
      alert(err instanceof Error ? err.message : "An unexpected booking process error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleBookingAndRedirect}
      disabled={isLoading || status === "loading"}
      className="relative overflow-hidden group/btn flex items-center justify-center gap-2 bg-[#78B800] hover:bg-[#89d100] text-[#1C1C1D] font-bold text-xs tracking-[0.2em] uppercase px-5 py-3 rounded-xl transition-all duration-300 hover:shadow-[0_0_24px_rgba(120,184,0,0.5)] hover:scale-[1.03] active:scale-[0.98] w-full disabled:opacity-50"
    >
      {status === "loading"
        ? "Checking Session..."
        : isLoading 
          ? "Processing..." 
          : "Book Now →"
      }
    </button>
  );
}
