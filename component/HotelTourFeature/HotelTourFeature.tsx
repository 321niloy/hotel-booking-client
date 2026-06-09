'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function HotelTourFeature() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#1C1C1D] py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      
      {/* Absolute Cinematic Backdrop Ambient Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#78B800]/5 blur-[140px] rounded-full" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Dynamic Descriptive Text Content */}
        <div className="lg:col-span-5 flex flex-col items-start space-y-6">
          <span className="font-sans text-xs font-semibold tracking-[0.3em] uppercase text-gray-500">
            TAKE A VIRTUAL TOUR
          </span>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] font-normal">
            Discover Our <br />
            <span className="text-[#78B800] italic font-medium">Underground.</span>
          </h2>
          
          <p className="font-sans text-sm sm:text-base text-gray-400 leading-relaxed max-w-md">
            Experience comfort and elegance. Step inside our premium boutique suites through an immersive cinematic experience detailing world-class luxury architecture.
          </p>
          
          {/* Animated Elegant Button CTA */}
          <motion.button 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="font-sans text-sm font-semibold tracking-wider uppercase text-[#1C1C1D] bg-[#78B800] hover:bg-[#8cd402] transition-colors duration-300 px-8 py-4 rounded-lg shadow-lg shadow-[#78B800]/10 outline-none"
          >
            Book Now
          </motion.button>
        </div>

        {/* Right Side: Interactive Video Player Thumbnail Showcase */}
        <div className="lg:col-span-7 relative w-full h-full">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            onClick={() => setIsVideoOpen(true)}
            className="group relative aspect-[16/9] w-full rounded-2xl overflow-hidden cursor-pointer bg-[#262627] shadow-2xl border border-white/5"
          >
            {/* Main Interactive Thumbnail Image */}
            <Image
              src="https://i.ibb.co.com/2G6hgXR/image-asset.webp" // Using your working direct ImgBB link asset
              alt="Luxury Space Virtual Showcase Tour"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover brightness-[0.75] group-hover:brightness-[0.85] group-hover:scale-[1.03] transition-all duration-700 ease-out"
            />

            {/* Micro-gradient Layer Mesh */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1D]/60 via-transparent to-black/20" />

            {/* Custom Interactive Pulsing Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                variants={{
                  hover: { scale: 1.1 }
                }}
                className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white shadow-xl group-hover:bg-[#78B800] group-hover:border-[#78B800] transition-colors duration-400"
              >
                {/* Background Ring Pulse Wave Animation */}
                <span className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-75 group-hover:bg-[#78B800]/30" />
                
                {/* Play Triangle Icon Graphic */}
                <svg 
                  className="w-6 h-6 sm:w-7 sm:h-7 fill-current translate-x-0.5 transition-colors duration-300 group-hover:text-[#1C1C1D]" 
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.div>
            </div>
            
            {/* Subtle Floating Bottom Label */}
            <div className="absolute bottom-5 left-6 font-sans text-xs tracking-widest uppercase text-white/70 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-md border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Launch Player
            </div>
          </motion.div>
        </div>

      </div>

      {/* Cinematic Modal Popup Interface View */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 md:p-10 backdrop-blur-md"
            onClick={() => setIsVideoOpen(false)}
          >
            {/* Modal Exit Button Positioning */}
            <button 
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors p-2 text-sm uppercase tracking-widest font-sans font-medium flex items-center gap-2"
              onClick={() => setIsVideoOpen(false)}
            >
              Close ✕
            </button>

            {/* Video Canvas Framing Viewbox container */}
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-5xl aspect-[16/9] rounded-xl overflow-hidden bg-black shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()} // Stop click bubbling out to close container event
            >
              {/* Embed Placeholder Video Iframe (Using generic stock video wrapper link) */}
              <iframe
                src="https://youtube.com"
                title="Virtual Luxury Space Showcase Video Tour Player"
                className="w-full h-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
