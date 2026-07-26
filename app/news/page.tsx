
import NewsGrid from "../../component/NewsGrid/NewsGrid";

// Force Next.js to skip build-time caching and fetch fresh database updates on every request
export const dynamic = "force-dynamic";

async function getNewsArticles() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/news/allnews`, {
      cache: "no-store", // Prevents Data Cache for accurate server-side rendering
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch articles. Status: ${res.status}`);
    }

    const jsonResponse = await res.json();
    
    // Extracts the structured database response array from the 'data' key
    return jsonResponse?.data || [];
  } catch (error) {
    console.error("News API fetching error:", error);
    return []; // Graceful degradation fallback
  }
}

export default async function NewsPage() {
  const articles = await getNewsArticles();

  return (
    <main className="min-h-screen bg-[#1C1C1D] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 border-b border-white/5 pb-8">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2 sm:text-5xl">
            BD Journal
          </h1>
          <p className="text-sm font-light text-white/40 max-w-xl">
            Stay updated with our newest announcements, curated luxury experiences, and global culinary news.
          </p>
        </div>

        {articles.length > 0 ? (
          <NewsGrid initialArticles={articles} />
        ) : (
          <div className="text-center py-20 text-white/40 font-light">
            No news articles available at the moment.
          </div>
        )}
      </div>
      
    </main>
  );
}
