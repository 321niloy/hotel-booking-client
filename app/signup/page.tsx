// app/signup/page.tsx
import SignUpForm from "../../component/Auth/SignUpform";
import Link from "next/link";

export default async function SignUpPage() {
  

  return (
    <div className="min-h-screen bg-[#1C1C1D] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#222223] rounded-2xl border border-white/5 p-8 shadow-2xl">
        
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">Create Account</h1>
          <p className="text-xs font-light text-white/40">Sign up to access your luxury haven itinerary.</p>
        </div>

        {/* Pass the server function directly to the form wrapper */}
        <SignUpForm/>

        <p className="text-center text-xs font-light text-white/30 mt-6">
          Already have an account? <Link href="/login" className="text-[#78B800] hover:underline font-medium">Log In</Link>
        </p>
      </div>
    </div>
  );
}
