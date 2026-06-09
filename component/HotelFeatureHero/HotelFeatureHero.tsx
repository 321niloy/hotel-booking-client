'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function HotelFeatureHero() {
  // Using your exact requested ImgBB Tokyo Tower asset link
  const tokyoImage = "https://i.ibb.co.com/2G6hgXR/image-asset.webp";

  return (
    <section className="relative overflow-hidden bg-[#1C1C1D] py-24 lg:py-36 px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[650px] lg:min-h-[750px]">
      
      {/* 🌌 Background Layout Layer (Dark Overlaid Imagery Mesh) */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={tokyoImage} 
          alt="Luxury Resort Background View"
          fill
          className="object-cover opacity-15 brightness-50 mix-blend-luminosity"
          priority
        />
        {/* Deep Gradient Mask Layer */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1D] via-[#1C1C1D]/90 to-[#1C1C1D]" />
      </div>

      {/* 🏷️ Large Background Watermark Accent Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <h1 className="font-sans text-[12vw] font-black uppercase tracking-[0.2em] text-white/[0.02] translate-y-[-5%]">
          ROOMS
        </h1>
      </div>

      {/* 💠 Floating Diamond Image Asset Components */}
      {/* Top Left Diamond */}
      <motion.div 
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[5%] top-[10%] w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 rotate-45 overflow-hidden rounded-xl border-2 border-white/15 shadow-2xl z-10 hidden sm:block"
      >
        <div className="-rotate-45 w-[145%] h-[145%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Image src={tokyoImage} alt="Resort view" fill className="object-cover" />
        </div>
      </motion.div>

      {/* Bottom Left Diamond */}
      <motion.div 
        animate={{ y: [0, -10, 0] }} // 💡 Fixed syntax here
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute left-[3%] bottom-[8%] w-20 h-20 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rotate-45 overflow-hidden rounded-xl border-2 border-white/15 shadow-2xl z-10 hidden md:block"
      >
        <div className="-rotate-45 w-[145%] h-[145%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Image src={tokyoImage} alt="Poolside lounging" fill className="object-cover" />
        </div>
      </motion.div>

      {/* Bottom Right Diamond */}
      <motion.div 
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute right-[5%] bottom-[12%] w-28 h-28 sm:w-40 sm:h-40 lg:w-52 lg:h-52 rotate-45 overflow-hidden rounded-xl border-2 border-white/15 shadow-2xl z-10 hidden sm:block"
      >
        <div className="-rotate-45 w-[145%] h-[145%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Image src={tokyoImage} alt="Tropical paradise stays" fill className="object-cover" />
        </div>
      </motion.div>

      {/* 🏛️ Main Core Content Area */}
      <div className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center">
        
        {/* Tiny Upper Subtitle */}
        <span className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.4em] uppercase text-[#78B800] mb-6">
          OUR ROOMS
        </span>

        {/* Large Cinematic Editorial Headline Typography */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal leading-[1.25] max-w-3xl tracking-wide px-2">
          Each of our nine lovely double guest rooms feature a private bath, wi-fi, cable television and include full breakfast.
        </h2>

        {/* 🔘 Interactive Control Button Elements */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          
          {/* Primary Call to Action Button */}
          <motion.button
            whileHover={{ scale: 1.03, backgroundColor: '#8cd402' }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto font-sans text-xs font-bold tracking-[0.2em] uppercase text-[#1C1C1D] bg-[#78B800] px-8 py-4 rounded transition-all shadow-lg shadow-[#78B800]/10"
          >
            Take A Tour
          </motion.button>

          {/* Secondary Outline Action Button */}
          <motion.button
            whileHover={{ scale: 1.03, borderColor: '#ffffff', color: '#ffffff' }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto font-sans text-xs font-bold tracking-[0.2em] uppercase text-gray-300 bg-transparent border border-white/20 px-8 py-4 rounded transition-all"
          >
            Package & Policy
          </motion.button>

        </div>
      </div>
    </section>
  );
}
