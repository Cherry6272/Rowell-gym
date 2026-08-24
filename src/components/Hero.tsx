import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { rowellData } from '../config/rowellData';

interface HeroProps {
  onOpenBookVisit: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBookVisit }) => {
  return (
    <section className="relative min-h-[92vh] lg:min-h-screen bg-[#F2F0E8] pt-24 pb-12 px-4 md:px-8 flex flex-col justify-between overflow-hidden border-b border-[#111111]/20">
      {/* Editorial Grid Lines */}
      <div className="absolute inset-0 pointer-events-none grid grid-cols-12 max-w-[1600px] mx-auto px-4 md:px-8 opacity-20">
        <div className="border-r border-[#111111] h-full col-span-3 hidden lg:block"></div>
        <div className="border-r border-[#111111] h-full col-span-3 hidden lg:block"></div>
        <div className="border-r border-[#111111] h-full col-span-3 hidden lg:block"></div>
        <div className="border-r border-[#111111] h-full col-span-3 hidden lg:block"></div>
      </div>

      {/* Top Issue Identifier */}
      <div className="relative z-10 flex items-center justify-between font-grotesk text-xs tracking-widest uppercase border-b border-[#111111]/15 pb-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-2 text-[#2455FF] font-bold"
        >
          <span>ROWELL FITNESS / ISSUE 001</span>
          <span className="text-[#111111]/40">//</span>
          <span className="text-[#111111]">{rowellData.location}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden md:flex items-center gap-6 text-[#111111]/70"
        >
          <span>EST. {rowellData.established}</span>
          <span>14,500 SQ FT FLOOR</span>
        </motion.div>
      </div>

      {/* Hero Central Typographic Stack & Full-Bleed Photo Expansion */}
      <div className="relative z-10 my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-[1600px] mx-auto w-full">
        {/* Left Column: Oversized Headlines */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1 font-grotesk"
          >
            <span className="text-[#2455FF] text-xs font-bold tracking-widest block mb-2">
              [ OFFICIAL ATHLETIC SPECIFICATION ]
            </span>
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.88] font-black tracking-tighter uppercase text-[#111111]">
              THIS
            </h1>
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.88] font-black tracking-tighter uppercase text-[#2455FF]">
              IS
            </h1>
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.88] font-black tracking-tighter uppercase text-[#111111]">
              ROWELL.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-sm md:text-base text-[#111111]/80 max-w-lg font-sans leading-relaxed border-l-2 border-[#2455FF] pl-4"
          >
            A digital sports publication and official athletic website. We do not do transformation storytelling. We built a serious place to train.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <button
              onClick={onOpenBookVisit}
              data-cursor="ENTER"
              className="bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-grotesk text-xs font-bold uppercase tracking-widest px-8 py-4 border border-[#111111] transition-all shadow-md active:scale-95"
            >
              BOOK A VISIT NOW →
            </button>
            <a
              href="#equipment"
              data-cursor="CATALOGUE"
              className="bg-[#E2DFD2] hover:bg-[#111111] text-[#111111] hover:text-[#F2F0E8] font-grotesk text-xs font-bold uppercase tracking-widest px-8 py-4 border border-[#111111]/30 transition-all"
            >
              VIEW EQUIPMENT INDEX
            </a>
          </motion.div>
        </div>

        {/* Right Column: Expanding Magazine Image Frame */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <motion.div
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full h-[360px] sm:h-[480px] lg:h-[540px] bg-[#111111] overflow-hidden group border border-[#111111]"
            data-cursor="OPEN"
          >
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1400&auto=format&fit=crop"
              alt="Rowell Fitness Training Floor"
              className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-transparent to-transparent opacity-80" />

            {/* Photo Overlay Technical Metadata */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between text-[#F2F0E8] font-grotesk">
              <div>
                <span className="text-[10px] text-[#FF5A1F] tracking-widest uppercase block mb-1">
                  MAIN FACILITY // ARCHIVAL SHOT
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight">THE TRAINING FLOOR</h3>
              </div>
              <div className="mt-3 sm:mt-0 text-[10px] tracking-widest space-y-0.5 text-right font-mono bg-[#111111]/80 p-2 border border-[#F2F0E8]/20">
                <p>01 / STRENGTH BAY</p>
                <p>02 / CONDITIONING LAB</p>
                <p>03 / PERFORMANCE TURF</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="relative z-10 flex items-center justify-between font-grotesk text-xs text-[#111111]/70 border-t border-[#111111]/15 pt-4"
      >
        <div className="flex items-center gap-2">
          <ArrowDown className="w-4 h-4 text-[#2455FF] animate-bounce" />
          <span className="tracking-widest uppercase">SCROLL TO ENTER THE FLOOR</span>
        </div>
        <span className="hidden sm:inline-block tracking-widest text-[#2455FF] font-semibold">
          SWISS GRAPHIC SYSTEM // EDITION 2026
        </span>
      </motion.div>
    </section>
  );
};
