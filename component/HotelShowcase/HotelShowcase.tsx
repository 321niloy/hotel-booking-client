'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

// Self-contained embedded high-end hotel placeholder images (No external dependencies, zero Next.js domain errors)
const HOTELS_DATA = {
  paris: [
    { 
      id: 1, 
      name: 'Grand Palace Resort', 
      city: 'Paris, France', 
      price: 89, 
      rooms: '340+ Hotels', 
      image: "https://i.ibb.co.com/2G6hgXR/image-asset.webp",
    },
    { 
      id: 2, 
      name: 'Lumiere Luxury Stay', 
      city: 'Paris, France', 
      price: 140, 
      rooms: '120+ Hotels', 
      image: "https://i.ibb.co.com/2G6hgXR/image-asset.webp"
    },
  ],
  london: [
    { 
      id: 3, 
      name: 'The Westminster Regal', 
      city: 'London, UK', 
      price: 110, 
      rooms: '210+ Hotels', 
      image: "https://i.ibb.co.com/2G6hgXR/image-asset.webp"
    },
  ],
  tokyo: [
    { 
      id: 4, 
      name: 'Shibuya Sky Pavilion', 
      city: 'Tokyo, Japan', 
      price: 195, 
      rooms: '95+ Hotels', 
      image: "https://i.ibb.co.com/2G6hgXR/image-asset.webp"
    }
  ]
};

type CityKey = keyof typeof HOTELS_DATA;

export default function HotelShowcase() {
  const [activeTab, setActiveTab] = useState<CityKey>('paris');

  const tabs = [
    { id: 'paris', label: 'Paris' },
    { id: 'london', label: 'London' },
    { id: 'tokyo', label: 'Tokyo' },
  ];

  return (
    <section className="bg-[#1C1C1D] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center mb-12">
          <span className="text-xs tracking-[0.25em] uppercase text-gray-500 font-sans block mb-3">
            ROOM TYPE
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white">
            Inspired Lodging
          </h2>
        </div>

        {/* Tab System System Navigation */}
        <div className="flex justify-center border-b border-white/10 mb-16">
          <nav className="flex gap-8 md:gap-12 overflow-x-auto scrollbar-none pb-px" role="tablist">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as CityKey)}
                  className={`relative pb-4 text-base font-medium font-sans transition-colors duration-300 whitespace-nowrap outline-none ${
                    isActive ? 'text-[#78B800]' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#78B800]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Responsive Grid with Framer Motion Layout Transitions */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
            >
              {HOTELS_DATA[activeTab].map((hotel) => (
                <motion.div 
                  key={hotel.id} 
                  className="group flex flex-col cursor-pointer"
                  whileHover="hover"
                >
                  {/* City Label Placed Structurally Above Image */}
                  <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#78B800] mb-3 transition-colors group-hover:text-white">
                    {hotel.city}
                  </span>

                  {/* Image Container System */}
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#262627] shadow-sm">
                    <motion.div
                      className="w-full h-full relative"
                      variants={{
                        hover: { scale: 1.05 }
                      }}
                      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                    >
                      <Image
                        src={hotel.image}
                        alt={hotel.name}
                        width={800}
                        height={1000}
                        className="w-full h-full object-cover brightness-[0.85] group-hover:brightness-100 transition-all duration-300"
                        priority={hotel.id <= 2}
                        unoptimized // Tells Next.js to immediately skip download checks for local inline data strings
                      />
                    </motion.div>

                    {/* Gradient Overlay & Room Meta Counter */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex items-end p-6">
                      <span className="text-white text-xs font-medium font-sans bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                        {hotel.rooms}
                      </span>
                    </div>
                  </div>

                  {/* Card Descriptive Typography */}
                  <div className="mt-5">
                    <h3 className="font-serif text-2xl text-white group-hover:text-[#78B800] transition-colors duration-300 leading-tight">
                      {hotel.name}
                    </h3>
                    <p className="font-sans text-sm text-gray-400 mt-2">
                      From <span className="font-bold text-white text-base">${hotel.price}</span> / night
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
