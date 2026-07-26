"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import "swiper/css";
import "swiper/css/navigation";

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

export default function NewsFeedSliderSection() {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [swiperReady, setSwiperReady] = useState(false);

  // Direct client-side fetch pipeline
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/news/allnews`);
        if (res.ok) {
          const jsonResponse = await res.json();
          setArticles(jsonResponse?.data || []);
        }
      } catch (error) {
        console.error("Client side news feed fetch failed:", error);
      } finally {
        setIsLoading(false);
        setSwiperReady(true);
      }
    };

    fetchArticles();
  }, []);

  return (
    <section className="bg-[#1C1C1D] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-[#78B800] text-xs tracking-[0.3em] font-semibold uppercase">
              BLOG
            </span>
            <h2 className="text-white text-4xl font-bold mt-1">News Feeds</h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex gap-3">
            <button
              ref={prevRef}
              className="w-12 h-12 rounded-full border border-white/20 text-white flex items-center justify-center select-none active:scale-95 transition"
            >
              ←
            </button>
            <button
              ref={nextRef}
              className="w-12 h-12 rounded-full bg-[#78B800] text-black flex items-center justify-center select-none active:scale-95 transition"
            >
              →
            </button>
          </div>
        </div>

        {/* Skeleton Card Loader Display while loading */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((num) => (
              <div key={num} className="bg-white/5 rounded-2xl border border-white/10 h-[450px] flex flex-col overflow-hidden">
                <div className="h-56 bg-white/5 w-full shrink-0" />
                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="h-4 bg-white/10 rounded w-1/3" />
                    <div className="h-6 bg-white/10 rounded w-5/6" />
                  </div>
                  <div className="h-4 bg-white/10 rounded w-1/4 mt-auto" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Carousel Platform */}
        {!isLoading && swiperReady && articles.length > 0 ? (
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              // @ts-ignore
              swiper.params.navigation.prevEl = prevRef.current;
              // @ts-ignore
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="w-full"
          >
            {articles.map((item) => (
              <SwiperSlide key={item._id} className="h-auto pb-4">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col h-full hover:border-white/20 transition-all duration-300 group"
                >
                  {/* Dynamic Thumbnail */}
                  <div className="relative h-56 w-full shrink-0 bg-black/40">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-w-768px) 100vw, (max-w-1024px) 50vw, 33vw"
                      className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition duration-500"
                    />
                  </div>

                  {/* Body Content Container */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-center text-white/40 text-xs mb-3">
                      <span className="text-[#78B800] uppercase tracking-wider font-semibold">
                        {item.category}
                      </span>
                      <span>{item.dateLabel}</span>
                    </div>

                    <h3 className="text-white text-xl font-semibold line-clamp-2 min-h-[3.5rem] group-hover:text-[#78B800] transition duration-200 font-['Playfair_Display']">
                      {item.title}
                    </h3>

                    <p className="text-white/60 text-sm mt-2 line-clamp-3 leading-relaxed mb-6 font-['Inter']">
                      {item.shortDescription}
                    </p>

                    {/* Router Navigation Anchor Link */}
                    <Link
                      href={`/news/${item._id}`}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-[#78B800] group-hover:gap-3 transition-all duration-200"
                    >
                      Read more
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          !isLoading && swiperReady && (
            <div className="text-center py-20 text-white/40 font-light border border-dashed border-white/10 rounded-2xl">
              No recent news articles were fetched from the database pipeline.
            </div>
          )
        )}
      </div>
    </section>
  );
}
