'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const NEWS_DATA = [

  {

    id: 1,

    date: '23rd March 2026',

    author: 'By Admin',

    title: 'Each of our 8 double rooms has its own distinct.',

    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore.',

    image: 'https://i.ibb.co.com/2G6hgXR/image-asset.webp'

  },

  {

    id: 2,

    date: '24th March 2026',

    author: 'By Staff',

    title: 'Discover luxury comfort amidst the city skyline views.',

    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore.',

    image: 'https://i.ibb.co.com/2G6hgXR/image-asset.webp'

  },

  {

    id: 3,

    date: '25th March 2026',

    author: 'By Editor',

    title: 'Experience elegance crafted perfectly for long stays.',

    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore.',

    image: 'https://i.ibb.co.com/2G6hgXR/image-asset.webp'

  }

  ,

  {

    id: 4,

    date: '25th March 2026',

    author: 'By Editor',

    title: 'Experience elegance crafted perfectly for long stays.',

    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore.',

    image: 'https://i.ibb.co.com/2G6hgXR/image-asset.webp'

  }

  ,

  {

    id: 5,

    date: '25th March 2026',

    author: 'By Editor',

    title: 'Experience elegance crafted perfectly for long stays.',

    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore.',

    image: 'https://i.ibb.co.com/2G6hgXR/image-asset.webp'

  }

  ,

  {

    id: 6,

    date: '25th March 2026',

    author: 'By Editor',

    title: 'Experience elegance crafted perfectly for long stays.',

    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore.',

    image: 'https://i.ibb.co.com/2G6hgXR/image-asset.webp'

  }

];


export default function NewsFeedSection() {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const [swiperReady, setSwiperReady] = useState(false);

  useEffect(() => {
    setSwiperReady(true);
  }, []);

  return (
    <section className="bg-[#1C1C1D] py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-[#78B800] text-xs tracking-[0.3em]">
              BLOG
            </span>
            <h2 className="text-white text-4xl">News Feeds</h2>
          </div>

          {/* Controls */}
          <div className="flex gap-3">
            <button
              ref={prevRef}
              className="w-12 h-12 rounded-full border border-white/20 text-white"
            >
              ←
            </button>

            <button
              ref={nextRef}
              className="w-12 h-12 rounded-full bg-[#78B800] text-black"
            >
              →
            </button>
          </div>
        </div>

        {/* Swiper */}
        {swiperReady && (
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 3000 }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              // IMPORTANT FIX: bind refs properly
              // @ts-ignore
              swiper.params.navigation.prevEl = prevRef.current;
              // @ts-ignore
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {NEWS_DATA.map((item) => (
              <SwiperSlide key={item.id}>
                <motion.div className="bg-white/5 rounded-2xl overflow-hidden">
                  
                  <div className="relative h-56">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <p className="text-gray-400 text-sm">
                      {item.date} • {item.author}
                    </p>

                    <h3 className="text-white text-xl mt-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-3">
                      {item.desc}
                    </p>
                  </div>

                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}

      </div>
    </section>
  );
}