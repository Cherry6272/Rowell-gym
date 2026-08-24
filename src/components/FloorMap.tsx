import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { rowellData } from '../config/rowellData';
import type { ZoneData } from '../config/rowellData';
import { Layers, ArrowRight, ShieldCheck } from 'lucide-react';

export const FloorMap: React.FC = () => {
  const [activeZone, setActiveZone] = useState<ZoneData>(rowellData.zones[0]);

  return (
    <section className="py-20 px-4 md:px-8 max-w-[1600px] mx-auto border-b border-[#111111]/20">
      {/* Section Header Tag */}
      <div className="flex items-center justify-between font-grotesk text-xs tracking-widest border-b border-[#111111]/15 pb-4 mb-8">
        <span className="text-[#2455FF] font-bold">INTERACTIVE SPECIFICATION</span>
        <span className="text-[#FF5A1F] font-bold">// ARCHITECTURAL FLOOR PLAN</span>
      </div>

      <div className="mb-12 font-grotesk">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase text-[#111111]">
          THE TRAINING FLOOR MAP
        </h2>
        <p className="mt-2 text-sm text-[#111111]/70 font-sans max-w-xl">
          Hover or tap any architectural training zone on the blueprint below to view real-time capacity, key tools, and spatial specifications.
        </p>
      </div>

      {/* Main Grid: Interactive Blueprint on Left, Zone Details on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Columns: Stylized Architectural Blueprint Canvas */}
        <div className="lg:col-span-7 bg-[#111111] p-6 border-2 border-[#111111] relative shadow-xl overflow-hidden">
          <div className="flex items-center justify-between font-grotesk text-[10px] text-[#F2F0E8]/60 border-b border-[#F2F0E8]/20 pb-3 mb-6">
            <span className="flex items-center gap-2 text-[#2455FF]">
              <Layers className="w-4 h-4" /> ROWELL ATHLETIC PLAN // SCALE 1:100
            </span>
            <span className="font-mono text-[#FF5A1F]">STATUS: 100% OPERATIONAL</span>
          </div>

          {/* SVG Floor Map Plan */}
          <div className="relative w-full aspect-[4/3] bg-[#16171d] border border-[#F2F0E8]/10 p-4 font-mono text-xs">
            {/* Grid Backdrop Lines */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#F2F0E8_1px,transparent_1px),linear-gradient(to_bottom,#F2F0E8_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* Zone 01: STRENGTH BAY (Top Left) */}
            <button
              onClick={() => setActiveZone(rowellData.zones[0])}
              onMouseEnter={() => setActiveZone(rowellData.zones[0])}
              className={`absolute top-4 left-4 w-[45%] h-[42%] border-2 transition-all p-3 text-left flex flex-col justify-between group ${
                activeZone.id === 'strength-bay'
                  ? 'border-[#2455FF] bg-[#2455FF]/20 shadow-[0_0_15px_rgba(36,85,255,0.4)]'
                  : 'border-[#F2F0E8]/30 hover:border-[#FF5A1F] bg-[#111111]/70'
              }`}
            >
              <div className="flex justify-between text-[#F2F0E8] font-bold text-[11px]">
                <span>01 // STRENGTH BAY</span>
                <span className="text-[#2455FF] group-hover:text-[#FF5A1F]">4,200 SQFT</span>
              </div>
              <div className="text-[10px] text-[#F2F0E8]/60">ELEIKO POWER RACK MATRIX</div>
            </button>

            {/* Zone 03: CONDITIONING LAB (Top Right) */}
            <button
              onClick={() => setActiveZone(rowellData.zones[2])}
              onMouseEnter={() => setActiveZone(rowellData.zones[2])}
              className={`absolute top-4 right-4 w-[48%] h-[42%] border-2 transition-all p-3 text-left flex flex-col justify-between group ${
                activeZone.id === 'cardio-lab'
                  ? 'border-[#2455FF] bg-[#2455FF]/20 shadow-[0_0_15px_rgba(36,85,255,0.4)]'
                  : 'border-[#F2F0E8]/30 hover:border-[#FF5A1F] bg-[#111111]/70'
              }`}
            >
              <div className="flex justify-between text-[#F2F0E8] font-bold text-[11px]">
                <span>03 // CARDIO & ERG LAB</span>
                <span className="text-[#2455FF] group-hover:text-[#FF5A1F]">2,800 SQFT</span>
              </div>
              <div className="text-[10px] text-[#F2F0E8]/60">CONCEPT2 & WOODWAY</div>
            </button>

            {/* Zone 05: RECOVERY SUITE (Center Stripe) */}
            <button
              onClick={() => setActiveZone(rowellData.zones[4])}
              onMouseEnter={() => setActiveZone(rowellData.zones[4])}
              className={`absolute top-[48%] left-4 right-4 h-[12%] border-2 transition-all px-4 py-1 text-left flex items-center justify-between group ${
                activeZone.id === 'recovery-suite'
                  ? 'border-[#FF5A1F] bg-[#FF5A1F]/20 shadow-[0_0_15px_rgba(255,90,31,0.4)]'
                  : 'border-[#F2F0E8]/30 hover:border-[#FF5A1F] bg-[#111111]/70'
              }`}
            >
              <span className="text-[#F2F0E8] font-bold text-[11px]">05 // RECOVERY & MOBILITY SUITE</span>
              <span className="text-[10px] text-[#FF5A1F]">THERAGUN / HYPERICE</span>
            </button>

            {/* Zone 02: DUMBBELL FREE WEIGHTS (Bottom Left) */}
            <button
              onClick={() => setActiveZone(rowellData.zones[1])}
              onMouseEnter={() => setActiveZone(rowellData.zones[1])}
              className={`absolute bottom-4 left-4 w-[45%] h-[36%] border-2 transition-all p-3 text-left flex flex-col justify-between group ${
                activeZone.id === 'free-weights'
                  ? 'border-[#2455FF] bg-[#2455FF]/20 shadow-[0_0_15px_rgba(36,85,255,0.4)]'
                  : 'border-[#F2F0E8]/30 hover:border-[#FF5A1F] bg-[#111111]/70'
              }`}
            >
              <div className="flex justify-between text-[#F2F0E8] font-bold text-[11px]">
                <span>02 // FREE WEIGHTS</span>
                <span className="text-[#2455FF] group-hover:text-[#FF5A1F]">3,500 SQFT</span>
              </div>
              <div className="text-[10px] text-[#F2F0E8]/60">DUMBBELLS 2.5KG - 60KG</div>
            </button>

            {/* Zone 04: FUNCTIONAL SPRINT TURF (Bottom Right) */}
            <button
              onClick={() => setActiveZone(rowellData.zones[3])}
              onMouseEnter={() => setActiveZone(rowellData.zones[3])}
              className={`absolute bottom-4 right-4 w-[48%] h-[36%] border-2 transition-all p-3 text-left flex flex-col justify-between group ${
                activeZone.id === 'functional-turf'
                  ? 'border-[#2455FF] bg-[#2455FF]/20 shadow-[0_0_15px_rgba(36,85,255,0.4)]'
                  : 'border-[#F2F0E8]/30 hover:border-[#FF5A1F] bg-[#111111]/70'
              }`}
            >
              <div className="flex justify-between text-[#F2F0E8] font-bold text-[11px]">
                <span>04 // SPRINT TURF TRACK</span>
                <span className="text-[#2455FF] group-hover:text-[#FF5A1F]">30M TRACK</span>
              </div>
              <div className="text-[10px] text-[#F2F0E8]/60">PROWLER SLEDS & RIG</div>
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between font-grotesk text-[10px] text-[#F2F0E8]/60">
            <span>[ ENTRANCE / LOCKERS ]</span>
            <span>TOTAL FLOOR: 14,500 SQ FT</span>
          </div>
        </div>

        {/* Right 5 Columns: Dynamic Zone Detail Card */}
        <div className="lg:col-span-5 bg-[#E2DFD2] p-8 border-2 border-[#111111] flex flex-col justify-between min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeZone.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-[#111111]/20 pb-3">
                <span className="bg-[#2455FF] text-[#F2F0E8] font-grotesk font-bold text-xs px-2.5 py-1">
                  {activeZone.code}
                </span>
                <span className="font-mono text-xs text-[#111111]/70">CAPACITY: {activeZone.capacity}</span>
              </div>

              <div>
                <h3 className="font-grotesk text-3xl font-black tracking-tight text-[#111111] uppercase">
                  {activeZone.name}
                </h3>
                <p className="mt-3 text-sm text-[#111111]/80 leading-relaxed font-sans">
                  {activeZone.description}
                </p>
              </div>

              {/* Zone Image Preview */}
              <div className="relative w-full h-48 bg-[#111111] overflow-hidden border border-[#111111]">
                <img
                  src={activeZone.image}
                  alt={activeZone.name}
                  className="w-full h-full object-cover filter contrast-105"
                />
                <div className="absolute top-2 right-2 bg-[#111111]/80 text-[#F2F0E8] font-mono text-[10px] px-2 py-0.5">
                  AREA: {activeZone.areaSize}
                </div>
              </div>

              {/* Key Tools Installed */}
              <div>
                <span className="font-grotesk text-xs font-bold text-[#111111] uppercase block mb-3">
                  PRIMARY TOOLS ON FLOOR:
                </span>
                <ul className="grid grid-cols-2 gap-2 text-xs font-mono text-[#111111]/90">
                  {activeZone.keyEquipment.map((tool, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 bg-[#F2F0E8] p-2 border border-[#111111]/10">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2455FF] shrink-0" />
                      <span className="truncate">{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-4 border-t border-[#111111]/20 flex items-center justify-between text-xs font-grotesk">
            <span className="text-[#111111]/60">ROWELL FACILITY SPECIFICATION</span>
            <a href="#equipment" className="text-[#2455FF] font-bold hover:text-[#FF5A1F] flex items-center gap-1">
              INSPECT TOOLS INDEX <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
