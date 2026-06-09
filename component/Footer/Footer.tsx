'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function FooterSection() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Subscribed successfully: ${email}`);
    setEmail('');
  };

  const socialLinks = [
    {
      id: 'facebook',
      url: '#',
      // Facebook SVG Icon
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.5.5-1 1-1h2V2h-3a4 4 0 00-4 4v2z" />
        </svg>
      )
    },
    {
      id: 'x-twitter',
      url: '#',
      isFeatured: true, // Matches your highlighted green icon layout perfectly
      // X (formerly Twitter) SVG Icon
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    },
    {
      id: 'behance',
      url: '#',
      // Behance SVG Icon
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M8.1 6.3c1 0 2 .1 2.7.7s1 1.4 1 2.3c0 .8-.3 1.4-.8 1.9-.6.4-1.2.6-2 .7 1 .2 1.8.6 2.3 1.2s.8 1.5.8 2.5c0 1.2-.4 2.2-1.3 2.9-.8.7-2 1.1-3.5 1.1H3V6.3h5.1zm-2 4.4h1.7c.6 0 1.1-.1 1.4-.4s.4-.6.4-1c0-.4-.1-.7-.4-.9-.3-.2-.7-.3-1.4-.3H6.1v2.6zm0 6h2c.7 0 1.2-.1 1.5-.4.3-.3.5-.7.5-1.1 0-.5-.2-.9-.5-1.1-.3-.3-.9-.4-1.6-.4h-1.9v3zm11.7-5.5h4.6c0-.6-.1-1.2-.4-1.7s-.6-.9-1.1-1.2c-.5-.3-1.1-.5-1.8-.5-.8 0-1.4.2-2 .5-.6.3-1 .8-1.3 1.5-.3.6-.5 1.4-.5 2.3 0 .9.2 1.6.5 2.3.3.6.8 1.1 1.4 1.5.6.3 1.3.5 2.1.5 1.2 0 2.1-.4 2.8-1.1l-1.2-1c-.4.4-.9.6-1.5.6-.5 0-1-.1-1.3-.4-.4-.3-.5-.8-.6-1.4h6.1c0-.2.1-.5.1-.9 0-1.1-.3-2-.9-2.7-.5-.6-1.3-1-2.4-1zm-2.4 1.7c0-.5.2-.9.5-1.2.3-.3.8-.5 1.3-.5s.9.2 1.2.5c.3.3.4.7.4 1.2h-3.4zm-.2-4.7h4.8v-1.1h-4.8v1.1z" />
        </svg>
      )
    },
    {
      id: 'linkedin',
      url: '#',
      // LinkedIn SVG Icon
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      )
    },
    {
      id: 'youtube',
      url: '#',
      // YouTube SVG Icon
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.516 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.872.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )
    }
  ];

  return (
    <footer className="bg-[#1C1C1D] text-white pt-20 border-t border-white/5 font-sans relative overflow-hidden">
      
      {/* Background Ambience Radial Blend Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[#78B800]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* Brand Header */}
        <div className="flex items-center gap-4 mb-8 group cursor-pointer">
          <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center font-bold text-xl rounded-lg tracking-wider transition-all duration-300 group-hover:border-[#78B800] group-hover:bg-[#78B800]/10">
            <span className="text-white group-hover:text-[#78B800] transition-colors">BD</span>
          </div>
          <div className="text-left flex flex-col justify-center">
            <span className="font-serif text-lg font-bold tracking-[0.2em] leading-tight uppercase">BD HOTELS</span>
            <span className="font-serif text-sm tracking-[0.3em] leading-none uppercase text-gray-400 group-hover:text-white transition-colors">ALL IN ONE</span>
          </div>
        </div>

        {/* Brand Editorial Description Paragraph */}
        <p className="text-[16px] text-gray-400 max-w-2xl mx-auto leading-relaxed mb-12 font-light">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed doing
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
          veniam, quis nostrud exercitation ullamco laboris nisi.
        </p>

        {/* Newsletter Subscription Form */}
        <form onSubmit={handleSubscribe} className="w-full max-w-xl flex flex-col sm:flex-row items-stretch bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden p-2 mb-20 shadow-2xl transition-all focus-within:border-[#78B800] focus-within:shadow-[#78B800]/5">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="ENTER YOUR EMAIL ADDRESS"
            className="flex-1 bg-transparent px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white placeholder-gray-500 outline-none min-w-0"
          />
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: '#8cd402' }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="bg-[#78B800] text-[#1C1C1D] text-[16px] font-bold tracking-[0.15em] uppercase px-8 py-4 sm:py-0 rounded-lg cursor-pointer transition-colors outline-none whitespace-nowrap"
          >
            Subscribe
          </motion.button>
        </form>

      </div>

      {/* Bottom Sub-Footer Copyright Ribbon and Social Ribbon Area */}
      <div className="bg-black/40 border-t border-white/5 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          <span className="text-xs uppercase tracking-[0.25em] text-gray-500 font-semibold text-center md:text-left">
            COPYRIGHT BY @EXAMPLE
          </span>

          {/* Social Icon Grid System (Styled exactly to match your reference image structure) */}
          <div className="flex items-center gap-3">
            {socialLinks.map((item) => (
              <motion.a
                key={item.id}
                href={item.url}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 flex items-center justify-center rounded-xl text-sm transition-all border outline-none ${
                  item.isFeatured 
                    ? 'bg-[#78B800] text-[#1C1C1D] border-[#78B800] shadow-lg shadow-[#78B800]/10' // Active icon state match
                    : 'bg-white/[0.02] text-gray-400 border-white/5 hover:bg-white/5 hover:text-white hover:border-white/10'
                }`}
              >
                {item.icon}
              </motion.a>
            ))}
          </div>

        </div>
      </div>

    </footer>
  );
}
