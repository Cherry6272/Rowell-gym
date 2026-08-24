import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { EquipmentItem } from '../config/rowellData';

interface EquipmentModalProps {
  item: EquipmentItem | null;
  onClose: () => void;
  onOpenBookVisit: () => void;
}

export const EquipmentModal: React.FC<EquipmentModalProps> = ({ item, onClose, onOpenBookVisit }) => {
  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-[#F2F0E8] border-2 border-[#111111] shadow-2xl overflow-hidden font-sans"
        >
          {/* Top Bar */}
          <div className="bg-[#111111] text-[#F2F0E8] px-6 py-4 flex items-center justify-between font-grotesk text-xs tracking-widest">
            <div className="flex items-center gap-3">
              <span className="bg-[#2455FF] px-2 py-0.5 font-bold text-[#F2F0E8]">
                EQUIPMENT CATALOGUE // {item.number}
              </span>
              <span>{item.supplier}</span>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:text-[#FF5A1F] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Grid Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
            {/* Image Left Column */}
            <div className="md:col-span-6 bg-[#111111] border border-[#111111] relative h-64 sm:h-80 md:h-full overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover filter contrast-105"
              />
              <div className="absolute bottom-3 left-3 bg-[#111111]/90 text-[#F2F0E8] font-mono text-[10px] px-2 py-1 border border-[#F2F0E8]/20">
                ZONE: {item.zone}
              </div>
            </div>

            {/* Content Right Column */}
            <div className="md:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 font-grotesk text-xs text-[#2455FF] font-bold tracking-widest mb-2">
                  <span>{item.category}</span>
                  <span>//</span>
                  <span>SUPPLIER: {item.supplier}</span>
                </div>
                <h2 className="font-grotesk text-2xl sm:text-3xl font-black uppercase text-[#111111] tracking-tight">
                  {item.name}
                </h2>
                <p className="mt-3 text-sm text-[#111111]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Specifications Block */}
              <div className="border-t border-b border-[#111111]/20 py-4 space-y-2">
                <h4 className="font-grotesk text-xs font-bold text-[#111111] uppercase tracking-wider">
                  TECHNICAL SPECIFICATIONS
                </h4>
                <div className="space-y-1.5 font-mono text-xs text-[#111111]">
                  {item.specs.map((spec, idx) => (
                    <div key={idx} className="flex justify-between bg-[#E2DFD2] p-2 border border-[#111111]/10">
                      <span className="text-[#111111]/70">{spec.label}:</span>
                      <span className="font-bold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    onClose();
                    onOpenBookVisit();
                  }}
                  className="flex-1 bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-grotesk text-xs font-bold uppercase tracking-widest py-3 px-4 border border-[#111111] transition-colors"
                >
                  TEST THIS TOOL ON FLOOR →
                </button>
                <button
                  onClick={onClose}
                  className="bg-[#E2DFD2] hover:bg-[#111111] text-[#111111] hover:text-[#F2F0E8] font-grotesk text-xs font-bold py-3 px-4 border border-[#111111]/30 transition-colors"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
