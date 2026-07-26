"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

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

type Props = {
  initialArticles: NewsArticle[];
};

const categories = ["All", "Amenities", "Culinary", "Experiences", "Awards"];

export default function NewsGrid({ initialArticles }: Props) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState<"new" | "old">("new");

  const sortedArticles = useMemo(() => {
    const sorted = [...initialArticles].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return sortOrder === "new" ? sorted : sorted.reverse();
  }, [initialArticles, sortOrder]);

  const filteredArticles = useMemo(() => {
    if (activeCategory === "All") return sortedArticles;
    return sortedArticles.filter((a) => a.category === activeCategory);
  }, [activeCategory, sortedArticles]);

  return (
    <section>
      {/* Top Bar (Categories + Sort Toggle) */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-10">
        
        {/* LEFT: Categories */}
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-sm rounded-full border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-[#78B800] text-black border-[#78B800]"
                  : "border-white/10 text-white/60 hover:text-white hover:border-white/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* RIGHT: Sort Toggle */}
        <div className="flex gap-3 lg:justify-end">
          <button
            onClick={() => setSortOrder("new")}
            className={`px-4 py-2 text-sm rounded-full border transition ${
              sortOrder === "new"
                ? "bg-white text-black border-white"
                : "border-white/10 text-white/60 hover:text-white hover:border-white/30"
            }`}
          >
            Newest
          </button>

          <button
            onClick={() => setSortOrder("old")}
            className={`px-4 py-2 text-sm rounded-full border transition ${
              sortOrder === "old"
                ? "bg-white text-black border-white"
                : "border-white/10 text-white/60 hover:text-white hover:border-white/30"
            }`}
          >
            Oldest
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.map((article) => (
          <Link
            key={article._id}
            href={`/news/${article._id}`}
            className="group cursor-pointer bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition duration-300"
          >
            {/* Image */}
            <div className="h-52 overflow-hidden bg-black">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-[#78B800] font-medium uppercase tracking-wide">
                  {article.category}
                </span>
                <span className="text-xs text-white/40">
                  {article.dateLabel}
                </span>
              </div>

              <h3 className="text-[24px] font-semibold leading-snug mb-3 text-white font-['Playfair_Display'] group-hover:text-[#78B800] transition">
                {article.title}
              </h3>

              <p className="text-[16px] text-white/60 leading-relaxed font-['Inter'] mb-5">
                {article.shortDescription}
              </p>

              {/* Read More */}
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-[#78B800] group-hover:gap-3 transition-all duration-200">
                Read more
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty state */}
      {filteredArticles.length === 0 && (
        <div className="text-center text-white/40 mt-12">
          No articles found in this category.
        </div>
      )}
    </section>
  );
}