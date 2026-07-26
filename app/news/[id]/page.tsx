import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";
// Force Next.js to bypass static generation and fetch live database data per request
export const dynamic = "force-dynamic";

type NewsArticle = {
  _id: string;
  title: string;
  shortDescription: string;
  image: string;
  date: string;
  dateLabel: string;
  category: string;
  slug: string;
};

interface NewsDetailsPageProps {
  params: Promise<{ id: string }>;
}

async function getSingleNewsArticle(id: string): Promise<NewsArticle | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/news/${id}`, {
      cache: "no-store", // Prevents standard data caching
    });

    if (!res.ok) {
      return null;
    }

    const jsonResponse = await res.json();
    return jsonResponse?.data || null;
  } catch (error) {
    console.error("Error fetching single news article:", error);
    return null;
  }
}

// Placeholder body copy — swap for real article content once the schema
// grows a `body` field. Kept as an array so word-count/reading-time and
// rendering share one source of truth.
const BODY_PARAGRAPHS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
];

function estimateReadingTime(paragraphs: string[], extra: string): string {
  const words = (paragraphs.join(" ") + " " + extra).trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export default async function NewsDetailsPage({ params }: NewsDetailsPageProps) {
  const resolvedParams = await params;
  const article = await getSingleNewsArticle(resolvedParams.id);

  // Automatically render the local next.js 404 page if no data is found
  if (!article) {
    notFound();
  }

  const readingTime = estimateReadingTime(BODY_PARAGRAPHS, article.shortDescription);

  return (
    <main className="min-h-screen bg-[#1C1C1D] text-white">
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-white/10">
        <div
          id="reading-progress-fill"
          className="h-full bg-[#78B800] origin-left scale-x-0 transition-transform duration-150 ease-out"
        />
      </div>

      {/* Sticky condensed nav — shows once you scroll past the hero */}
      <div
        id="sticky-nav"
        className="fixed top-0 left-0 right-0 z-40 -translate-y-full opacity-0 transition-all duration-300 ease-out border-b border-white/10 bg-[#1C1C1D]/90 backdrop-blur-md"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-4">
          <Link
            href="/news"
            className="shrink-0 inline-flex items-center gap-2 text-xs font-medium text-white/50 hover:text-[#78B800] transition"
          >
            <span aria-hidden="true">←</span>
            Journal
          </Link>
          <span className="h-4 w-px bg-white/15 shrink-0" aria-hidden="true" />
          <p className="truncate text-sm font-medium text-white/80 font-['Inter']">
            {article.title}
          </p>
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="relative w-full h-[56vh] min-h-[380px] sm:h-[64vh] sm:min-h-[460px] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1D] via-[#1C1C1D]/40 to-[#1C1C1D]/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1D]/70 via-transparent to-transparent" />

        <div className="absolute top-6 left-4 right-4 sm:top-8 sm:left-6 sm:right-6 lg:left-8 lg:right-8 flex items-center justify-between">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-[#78B800] transition group bg-black/20 backdrop-blur-sm rounded-full px-4 py-2"
          >
            <span className="transition-transform group-hover:-translate-x-1" aria-hidden="true">
              ←
            </span>
            Back to Journal
          </Link>
          <span className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-black bg-[#78B800] rounded-full">
            {article.category}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
          <div className="max-w-4xl mx-auto">
            <p className="text-white/50 text-sm font-medium font-['Inter'] mb-3">
              {article.dateLabel}
            </p>
            <h1 className="font-['Playfair_Display'] font-bold text-white leading-[1.05] tracking-tight text-[40px] sm:text-[52px] lg:text-[64px]">
              {article.title}
            </h1>
          </div>
        </div>
      </section>

      {/* ── Article body ── */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        {/* Byline / meta row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#78B800]/15 border border-[#78B800]/30 flex items-center justify-center font-['Playfair_Display'] font-bold text-[#78B800] text-sm">
              BH
            </div>
            <div>
              <p className="text-sm font-medium text-white/80 font-['Inter']">
                Bangladesh Hotels &amp; Resorts Editorial
              </p>
              <p className="text-xs text-white/40 font-['Inter']">{readingTime}</p>
            </div>
          </div>

          {/* Share */}
          <div className="flex items-center gap-2">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#78B800] hover:border-[#78B800]/40 transition"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M18.9 3H22l-7.6 8.7L23.3 21h-6.9l-5.4-6.6L4.8 21H1.6l8.1-9.3L1 3h7l4.9 6zM16.6 19h1.9L7.5 5H5.5z" />
              </svg>
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#78B800] hover:border-[#78B800]/40 transition"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M13.5 21v-8.4h2.8l.4-3.3h-3.2V7c0-.95.27-1.6 1.63-1.6H17V2.4C16.7 2.36 15.7 2.27 14.5 2.27c-2.4 0-4 1.47-4 4.16v2.9H7.7v3.3h2.8V21z" />
              </svg>
            </a>
            <button
              id="copy-link-btn"
              type="button"
              aria-label="Copy link"
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#78B800] hover:border-[#78B800]/40 transition relative"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
                <path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 4.5" />
                <path d="M14 11a5 5 0 0 0-7.07 0l-2.83 2.83a5 5 0 0 0 7.07 7.07L12.5 19.5" />
              </svg>
              <span
                id="copy-link-tooltip"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#78B800] px-2 py-1 text-[10px] font-semibold text-black opacity-0 transition-opacity"
              >
                Copied!
              </span>
            </button>
          </div>
        </div>

        {/* Pull quote */}
        <blockquote className="relative pl-6 sm:pl-8 mb-10">
          <span
            aria-hidden="true"
            className="absolute -left-1 -top-3 font-['Playfair_Display'] text-6xl text-[#78B800]/40 select-none"
          >
            &ldquo;
          </span>
          <span className="absolute left-0 top-1 bottom-1 w-[2px] bg-[#78B800]" aria-hidden="true" />
          <p className="text-lg sm:text-xl text-white/70 font-light italic leading-relaxed font-['Inter']">
            {article.shortDescription}
          </p>
        </blockquote>

        {/* Body */}
        <div className="space-y-6 font-['Inter'] text-[16px] font-light leading-loose text-white/80 max-w-[68ch]">
          {BODY_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0
                  ? "first-letter:font-['Playfair_Display'] first-letter:text-[#78B800] first-letter:text-6xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:leading-[0.85]"
                  : undefined
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Closing CTA */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <h3 className="font-['Playfair_Display'] font-bold text-white text-[26px] sm:text-[32px] mb-4">
            Explore more from the Journal
          </h3>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#1C1C1D] bg-[#78B800] hover:bg-[#89d100] rounded-full px-6 py-3 transition group"
          >
            Back to Journal
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>

    </main>
  );
}