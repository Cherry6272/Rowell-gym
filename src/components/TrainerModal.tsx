import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import type { PersonItem } from '../config/rowellData';

interface TrainerModalProps {
  person: PersonItem | null;
  onClose: () => void;
  onOpenBookVisit: () => void;
}

export const TrainerModal: React.FC<TrainerModalProps> = ({ person, onClose, onOpenBookVisit }) => {
  if (!person) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/85 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-[#F2F0E8] border-2 border-[#111111] shadow-2xl overflow-hidden font-sans"
        >
          {/* Header */}
          <div className="bg-[#111111] text-[#F2F0E8] px-6 py-4 flex items-center justify-between font-grotesk text-xs tracking-widest">
            <span className="text-[#2455FF] font-bold">ROSTER PROFILE // {person.number}</span>
            <button onClick={onClose} className="p-1 hover:text-[#FF5A1F] transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 sm:p-8">
            {/* Portrait Left */}
            <div className="md:col-span-5 bg-[#111111] h-72 md:h-full border border-[#111111] relative overflow-hidden">
              <img
                src={person.image}
                alt={person.name}
                className="w-full h-full object-cover filter contrast-105"
              />
              <div className="absolute bottom-3 left-3 bg-[#2455FF] text-[#F2F0E8] font-grotesk text-xs font-bold px-2.5 py-1">
                {person.role} // {person.experience}
              </div>
            </div>

            {/* Details Right */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-mono text-[#FF5A1F] tracking-widest uppercase block mb-1">
                  SPECIALTY: {person.specialty}
                </span>
                <h2 className="font-grotesk text-3xl sm:text-4xl font-black uppercase text-[#111111] tracking-tight">
                  {person.name}
                </h2>
                <p className="mt-4 text-sm text-[#111111]/80 leading-relaxed font-sans">
                  {person.bio}
                </p>
              </div>

              {/* Core Focus Tags */}
              <div className="border-t border-b border-[#111111]/20 py-4 space-y-2">
                <span className="font-grotesk text-xs font-bold text-[#111111] uppercase tracking-wider block">
                  ATHLETIC FOCUS AREAS:
                </span>
                <div className="flex flex-wrap gap-2">
                  {person.focus.map((item, idx) => (
                    <span key={idx} className="bg-[#E2DFD2] text-[#111111] font-mono text-xs px-3 py-1.5 border border-[#111111]/15 flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-[#2455FF]" /> {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    onClose();
                    onOpenBookVisit();
                  }}
                  className="flex-1 bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-grotesk text-xs font-bold uppercase tracking-widest py-3 px-4 border border-[#111111] transition-colors"
                >
                  REQUEST COACHING SESSION →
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
