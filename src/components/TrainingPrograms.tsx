import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { rowellData } from '../config/rowellData';
import type { ProgramItem } from '../config/rowellData';
import { ProgramModal } from './ProgramModal';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface TrainingProgramsProps {
  onOpenBookVisit: () => void;
}

export const TrainingPrograms: React.FC<TrainingProgramsProps> = ({ onOpenBookVisit }) => {
  const [expandedId, setExpandedId] = useState<string>(rowellData.programs[0].id);
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  return (
    <section id="training" className="py-20 px-4 md:px-8 max-w-[1600px] mx-auto border-b border-[#111111]/20">
      {/* Section Header Tag */}
      <div className="flex items-center justify-between font-grotesk text-xs tracking-widest border-b border-[#111111]/15 pb-4 mb-8">
        <span className="text-[#2455FF] font-bold">03 / TRAINING</span>
        <span className="text-[#111111]/60">ATHLETIC METHODOLOGY & MATRIX</span>
      </div>

      <div className="mb-12 font-grotesk">
        <h2 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-[#111111]">
          HOW DO YOU TRAIN?
        </h2>
        <p className="mt-2 text-sm text-[#111111]/70 font-sans max-w-xl">
          Five specialized training systems built around raw barbell work, energy system development, and personal athletic architecture.
        </p>
      </div>

      {/* Vertical Expanding Editorial Accordion */}
      <div className="space-y-4">
        {rowellData.programs.map((program) => {
          const isExpanded = expandedId === program.id;
          return (
            <div
              key={program.id}
              className={`border-2 transition-all duration-300 overflow-hidden ${
                isExpanded ? 'border-[#2455FF] bg-[#111111] text-[#F2F0E8]' : 'border-[#111111]/20 bg-[#E2DFD2] text-[#111111] hover:border-[#111111]'
              }`}
            >
              {/* Row Header Bar */}
              <div
                onClick={() => setExpandedId(isExpanded ? '' : program.id)}
                data-cursor="EXPLORE"
                className="p-6 cursor-pointer flex items-center justify-between font-grotesk select-none"
              >
                <div className="flex items-center gap-6">
                  <span className={`text-2xl sm:text-3xl font-black ${isExpanded ? 'text-[#FF5A1F]' : 'text-[#2455FF]'}`}>
                    {program.number}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-3xl font-black uppercase tracking-tight">
                      {program.title}
                    </h3>
                    <span className={`text-xs font-mono tracking-wider ${isExpanded ? 'text-[#F2F0E8]/70' : 'text-[#111111]/60'}`}>
                      INTENSITY: {program.intensity} // {program.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className={`hidden md:inline-block text-xs font-mono px-3 py-1 border ${
                    isExpanded ? 'border-[#F2F0E8]/30 bg-[#2455FF]' : 'border-[#111111]/20 bg-[#F2F0E8]'
                  }`}>
                    {isExpanded ? 'ACTIVE SPEC' : 'EXPAND'}
                  </span>
                  <ChevronDown className={`w-6 h-6 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-[#FF5A1F]' : ''}`} />
                </div>
              </div>

              {/* Accordion Content Body */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="border-t border-[#F2F0E8]/20 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    {/* Left 6 Columns: Description & Bullet Breakdown */}
                    <div className="lg:col-span-6 space-y-6">
                      <div className="border-l-2 border-[#FF5A1F] pl-4">
                        <span className="text-xs text-[#FF5A1F] font-mono tracking-widest uppercase block mb-1">
                          PROGRAM OVERVIEW
                        </span>
                        <p className="text-base sm:text-lg font-mono leading-relaxed text-[#F2F0E8]">
                          "{program.tagline}"
                        </p>
                      </div>

                      <div className="space-y-3 font-sans text-sm text-[#F2F0E8]/80">
                        <p><strong className="text-[#F2F0E8] font-grotesk uppercase">WHAT IT IS:</strong> {program.whatItIs}</p>
                        <p><strong className="text-[#F2F0E8] font-grotesk uppercase">WHO IT'S FOR:</strong> {program.whoItsFor}</p>
                      </div>

                      <div className="flex flex-wrap gap-4 pt-4">
                        <button
                          onClick={() => setSelectedProgram(program)}
                          className="bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-grotesk text-xs font-bold uppercase tracking-widest px-6 py-3 border border-[#F2F0E8]/40 transition-colors flex items-center gap-2"
                        >
                          READ FULL EDITORIAL SPEC <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={onOpenBookVisit}
                          className="bg-[#F2F0E8] hover:bg-[#FF5A1F] text-[#111111] hover:text-[#F2F0E8] font-grotesk text-xs font-bold uppercase tracking-widest px-6 py-3 transition-colors"
                        >
                          BOOK TRIAL SESSION →
                        </button>
                      </div>
                    </div>

                    {/* Right 6 Columns: Image Slide Banner */}
                    <div className="lg:col-span-6 h-64 sm:h-80 bg-[#16171d] relative border border-[#F2F0E8]/20 overflow-hidden">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover filter contrast-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-60" />
                      <div className="absolute top-4 right-4 bg-[#111111]/90 text-[#F2F0E8] font-mono text-[10px] px-2 py-1">
                        PROGRAM CODE: PRG-{program.number}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Program Detailed Modal */}
      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onOpenBookVisit={onOpenBookVisit}
      />
    </section>
  );
};
