export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1C1C1D] text-white px-6">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="text-white/60 text-center mb-6">
        The page you’re looking for doesn’t exist.
      </p>

      <a
        href="/"
        className="px-5 py-2 rounded-full bg-[#78B800] text-black font-medium hover:opacity-90 transition"
      >
        Go Home
      </a>
    </div>
  );
}