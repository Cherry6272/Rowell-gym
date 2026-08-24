import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { rowellData } from '../config/rowellData';
import type { EquipmentItem } from '../config/rowellData';
import { EquipmentModal } from './EquipmentModal';
import { ArrowUpRight } from 'lucide-react';

interface EquipmentIndexProps {
  onOpenBookVisit: () => void;
}

export const EquipmentIndex: React.FC<EquipmentIndexProps> = ({ onOpenBookVisit }) => {
  const [hoveredEquipment, setHoveredEquipment] = useState<EquipmentItem>(rowellData.equipment[0]);
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentItem | null>(null);

  return (
    <section id="equipment" className="py-20 px-4 md:px-8 max-w-[1600px] mx-auto border-b border-[#111111]/20">
      {/* Section Header Tag */}
      <div className="flex items-center justify-between font-grotesk text-xs tracking-widest border-b border-[#111111]/15 pb-4 mb-8">
        <span className="text-[#2455FF] font-bold">02 / EQUIPMENT</span>
        <span className="text-[#111111]/60">OFFICIAL ATHLETIC HARDWARE INDEX</span>
      </div>

      <div className="mb-12 font-grotesk">
        <h2 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-[#111111]">
          KNOW YOUR TOOLS.
        </h2>
        <p className="mt-2 text-sm text-[#111111]/70 font-sans max-w-xl">
          We source calibrated competition-grade iron, Swedish structural steel racks, and zero-friction ergometers.
        </p>
      </div>

      {/* 2-Column Swiss Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Columns: Vertical Equipment Index List */}
        <div className="lg:col-span-7 divide-y divide-[#111111]/20 border-y border-[#111111]/20">
          {rowellData.equipment.map((item) => {
            const isSelected = hoveredEquipment.id === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredEquipment(item)}
                onClick={() => setSelectedEquipment(item)}
                data-cursor="SPEC"
                className={`py-5 px-4 cursor-pointer transition-all duration-200 flex items-center justify-between group ${
                  isSelected ? 'bg-[#2455FF] text-[#F2F0E8]' : 'hover:bg-[#E2DFD2] text-[#111111]'
                }`}
              >
                <div className="flex items-center gap-6">
                  <span className={`font-mono text-sm ${isSelected ? 'text-[#FF5A1F]' : 'text-[#2455FF]'}`}>
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-grotesk text-lg sm:text-xl font-bold uppercase tracking-tight">
                      {item.name}
                    </h3>
                    <span className={`text-[10px] font-mono tracking-wider ${isSelected ? 'text-[#F2F0E8]/80' : 'text-[#111111]/60'}`}>
                      {item.category} // {item.supplier}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`hidden sm:inline-block text-xs font-mono px-2 py-1 border ${
                    isSelected ? 'border-[#F2F0E8]/40 bg-[#111111]/30' : 'border-[#111111]/20 bg-[#F2F0E8]'
                  }`}>
                    {item.zone}
                  </span>
                  <ArrowUpRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                    isSelected ? 'text-[#FF5A1F]' : 'text-[#111111]/60'
                  }`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 5 Columns: Dynamic Image Preview Panel */}
        <div className="lg:col-span-5 sticky top-28 hidden lg:block">
          <div className="bg-[#111111] p-4 border-2 border-[#111111] shadow-xl">
            <div className="relative w-full h-[420px] overflow-hidden border border-[#F2F0E8]/20 bg-[#16171d]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={hoveredEquipment.id}
                  src={hoveredEquipment.image}
                  alt={hoveredEquipment.name}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover filter contrast-110"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 text-[#F2F0E8] font-grotesk">
                <span className="text-[10px] text-[#FF5A1F] tracking-widest uppercase font-mono block mb-1">
                  PREVIEW // {hoveredEquipment.number}
                </span>
                <h4 className="text-xl font-bold tracking-tight uppercase">
                  {hoveredEquipment.name}
                </h4>
                <p className="text-xs font-sans text-[#F2F0E8]/70 mt-1 line-clamp-2">
                  {hoveredEquipment.description}
                </p>
                <button
                  onClick={() => setSelectedEquipment(hoveredEquipment)}
                  className="mt-3 text-xs font-bold text-[#2455FF] bg-[#F2F0E8] hover:bg-[#FF5A1F] hover:text-[#F2F0E8] px-3 py-1.5 transition-colors uppercase"
                >
                  FULL TECHNICAL SPECS →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Detail Modal */}
      <EquipmentModal
        item={selectedEquipment}
        onClose={() => setSelectedEquipment(null)}
        onOpenBookVisit={onOpenBookVisit}
      />
    </section>
  );
};
