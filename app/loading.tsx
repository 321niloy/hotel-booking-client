"use client";

import { motion, Variants } from "framer-motion";

// 1. Explicitly type the container variants globally
const containerVariants: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// 2. Explicitly type the item variants globally
const itemVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: "easeOut",
    },
  },
};

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1C1C1D] px-4 font-['Inter'] text-[#FFFFFF]">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-[#78B800] rounded-full blur-[120px] opacity-10 pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="text-center relative z-10 max-w-2xl"
      >
        {/* Animated Brand Core/Icon */}
        <motion.div 
          variants={itemVariants}
          className="flex justify-center mb-6"
        >
          <div className="relative flex items-center justify-center">
            {/* Pulsing Outer Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-t-2 border-r-2 border-[#78B800] border-b border-l border-opacity-10"
            />
            {/* Solid Center Dot */}
            <motion.div
              animate={{ scale: [0.9, 1.1, 0.9] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="absolute w-4 h-4 rounded-full bg-[#78B800] shadow-[0_0_15px_#78B800]"
            />
          </div>
        </motion.div>

        {/* Luxury Heading Text */}
        <motion.h1 
          variants={itemVariants}
          className="font-['Playfair_Display'] text-[36px] sm:text-[48px] md:text-[64px] font-bold leading-tight mb-4 tracking-tight"
        >
          Luxury <span className="text-[#78B800]">Stays</span>
        </motion.h1>

        {/* Paragraph Text */}
        <motion.p 
          variants={itemVariants}
          className="text-[14px] sm:text-[16px] text-gray-400 font-light tracking-wide max-w-md mx-auto mb-8"
        >
          Experience comfort and elegance. Preparing your perfect destination...
        </motion.p>

        {/* Minimalist Linear Progress Bar */}
        <motion.div 
          variants={itemVariants}
          className="w-48 sm:w-64 h-[2px] bg-white/10 rounded-full mx-auto overflow-hidden"
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut",
            }}
            className="w-full h-full bg-[#78B800]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
