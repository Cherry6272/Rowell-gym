import React from 'react';
import { motion } from 'framer-motion';
import { rowellData } from '../config/rowellData';

export const GymSection: React.FC = () => {
  return (
    <section id="gym" className="py-20 px-4 md:px-8 max-w-[1600px] mx-auto border-b border-[#111111]/20">
      {/* Section Header Tag */}
      <div className="flex items-center justify-between font-grotesk text-xs tracking-widest border-b border-[#111111]/15 pb-4 mb-8">
        <span className="text-[#2455FF] font-bold">01 / THE GYM</span>
        <span className="text-[#111111]/60">THE FLOOR ARCHITECTURE</span>
      </div>

      {/* Huge Heading */}
      <div className="mb-12 font-grotesk">
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.95] text-[#111111]">
          NOT JUST A ROOM
        </h2>
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.95] text-[#2455FF]">
          FULL OF EQUIPMENT.
        </h2>
      </div>

      {/* Huge Training Floor Editorial Image */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative w-full h-[400px] sm:h-[550px] lg:h-[650px] bg-[#111111] border border-[#111111] overflow-hidden group mb-12"
        data-cursor="EXPAND"
      >
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600&auto=format&fit=crop"
          alt="Rowell Main Facility Floor"
          className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/20 to-transparent" />

        <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between text-[#F2F0E8] font-grotesk">
          <div>
            <span className="text-xs text-[#FF5A1F] font-bold tracking-widest uppercase block mb-2">
              LOCATION SPECIFICATION // METRO DISTRICT
            </span>
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight">14,500 SQ FT ATHLETIC FACILITY</h3>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-[#F2F0E8]/80 bg-[#111111]/90 p-4 border border-[#F2F0E8]/20 space-y-1">
            <p>OPEN 7 DAYS A WEEK</p>
            <p>AIR FLOW // 100% RECIRCULATED FRESH AIR</p>
            <p>FLOORING // 18MM VULCANIZED RUBBER</p>
          </div>
        </div>
      </motion.div>

      {/* Short Factual Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-grotesk">
        {rowellData.zones.slice(0, 4).map((zone, idx) => (
          <div key={zone.id} className="bg-[#E2DFD2] p-6 border border-[#111111]/20 hover:border-[#2455FF] transition-all group">
            <div className="text-[#2455FF] text-xs font-bold mb-2">0{idx + 1} / CATEGORY</div>
            <h4 className="text-xl font-bold tracking-tight text-[#111111] group-hover:text-[#2455FF] transition-colors">
              {zone.name.split(' & ')[0]}
            </h4>
            <p className="mt-2 text-xs font-sans text-[#111111]/70">{zone.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
