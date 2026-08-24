import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { ProgramItem } from '../config/rowellData';

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onOpenBookVisit: () => void;
}

export const ProgramModal: React.FC<ProgramModalProps> = ({ program, onClose, onOpenBookVisit }) => {
  if (!program) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/85 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl bg-[#F2F0E8] border-2 border-[#111111] shadow-2xl my-8 font-sans overflow-hidden"
        >
          {/* Header Bar */}
          <div className="bg-[#111111] text-[#F2F0E8] px-6 py-4 flex items-center justify-between font-grotesk text-xs tracking-widest">
            <span className="text-[#2455FF] font-bold">SPORTS EDITORIAL PROGRAM SPEC // {program.number}</span>
            <button onClick={onClose} className="p-1 hover:text-[#FF5A1F] transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Hero Banner */}
          <div className="relative h-64 sm:h-80 bg-[#111111] border-b border-[#111111]">
            <img
              src={program.image}
              alt={program.title}
              className="w-full h-full object-cover filter contrast-110 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-[#F2F0E8] font-grotesk">
              <span className="text-4xl sm:text-6xl font-black text-[#FF5A1F] block">{program.number}</span>
              <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">{program.title}</h1>
              <p className="text-xs sm:text-sm text-[#F2F0E8]/80 mt-1 font-mono">{program.tagline}</p>
            </div>
          </div>

          {/* Editorial Content Breakdown */}
          <div className="p-6 sm:p-8 space-y-8 font-sans">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#E2DFD2] p-4 border border-[#111111]/15 font-mono text-xs">
              <div>
                <span className="text-[#111111]/60 block text-[10px]">INTENSITY</span>
                <span className="font-bold text-[#2455FF]">{program.intensity}</span>
              </div>
              <div>
                <span className="text-[#111111]/60 block text-[10px]">DURATION</span>
                <span className="font-bold">{program.duration}</span>
              </div>
              <div>
                <span className="text-[#111111]/60 block text-[10px]">COACHING RATIO</span>
                <span className="font-bold">1:8 ATHLETES</span>
              </div>
              <div>
                <span className="text-[#111111]/60 block text-[10px]">LOCATION</span>
                <span className="font-bold">MAIN FLOOR</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-[#111111]">
              <div className="space-y-3">
                <h3 className="font-grotesk text-sm font-bold uppercase text-[#2455FF] tracking-wider border-b border-[#111111]/20 pb-1">
                  WHAT IT IS
                </h3>
                <p className="leading-relaxed">{program.whatItIs}</p>
              </div>

              <div className="space-y-3">
                <h3 className="font-grotesk text-sm font-bold uppercase text-[#2455FF] tracking-wider border-b border-[#111111]/20 pb-1">
                  WHO IT'S FOR
                </h3>
                <p className="leading-relaxed">{program.whoItsFor}</p>
              </div>

              <div className="space-y-3">
                <h3 className="font-grotesk text-sm font-bold uppercase text-[#2455FF] tracking-wider border-b border-[#111111]/20 pb-1">
                  HOW WE TRAIN
                </h3>
                <p className="leading-relaxed">{program.howWeTrain}</p>
              </div>

              <div className="space-y-3">
                <h3 className="font-grotesk text-sm font-bold uppercase text-[#2455FF] tracking-wider border-b border-[#111111]/20 pb-1">
                  WHAT YOU NEED
                </h3>
                <p className="leading-relaxed font-mono text-xs bg-[#E2DFD2] p-3 border border-[#111111]/10">
                  {program.whatYouNeed}
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="border-t border-[#111111]/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-mono text-xs text-[#111111]/70">
                NO LONG-TERM CONTRACTS REQUIRED.
              </span>
              <button
                onClick={() => {
                  onClose();
                  onOpenBookVisit();
                }}
                className="w-full sm:w-auto bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-grotesk text-xs font-bold uppercase tracking-widest px-8 py-4 border border-[#111111] transition-all flex items-center justify-center gap-2"
              >
                BOOK THIS PROGRAM →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
