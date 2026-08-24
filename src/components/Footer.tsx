import React from 'react';
import { rowellData } from '../config/rowellData';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenBookVisit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBookVisit }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-[#F2F0E8] pt-20 pb-12 px-4 md:px-8 border-t-2 border-[#111111]">
      <div className="max-w-[1600px] mx-auto space-y-16">
        {/* Huge Final Statement */}
        <div className="font-grotesk font-black text-6xl sm:text-8xl lg:text-[9.5rem] leading-[0.85] tracking-tighter uppercase text-[#F2F0E8] select-none">
          <div>SEE YOU</div>
          <div className="text-[#2455FF]">ON THE</div>
          <div className="text-[#FF5A1F]">FLOOR.</div>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-12 border-t border-[#F2F0E8]/20 font-grotesk text-xs tracking-wider">
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="text-xl font-black text-[#F2F0E8] flex items-center gap-2">
              <span className="w-3 h-3 bg-[#2455FF] inline-block"></span>
              {rowellData.name}
            </div>
            <p className="text-xs font-sans text-[#F2F0E8]/60 max-w-sm leading-relaxed">
              An experimental sports publication and official athletic training facility. Engineered for serious athletes, powerlifters, and dedicated lifters.
            </p>
            <div className="font-mono text-[10px] text-[#FF5A1F]">
              SWISS DIGITAL SYSTEM // COPYRIGHT © 2026 ROWELL FITNESS
            </div>
          </div>

          {/* Directory Links */}
          <div className="md:col-span-3 space-y-3 font-mono">
            <span className="text-[#2455FF] font-bold block mb-2 font-grotesk">DIRECTORY INDEX</span>
            <a href="#gym" className="block text-[#F2F0E8]/70 hover:text-[#F2F0E8]">01 / THE GYM FLOOR</a>
            <a href="#equipment" className="block text-[#F2F0E8]/70 hover:text-[#F2F0E8]">02 / EQUIPMENT CATALOGUE</a>
            <a href="#training" className="block text-[#F2F0E8]/70 hover:text-[#F2F0E8]">03 / TRAINING METHODOLOGY</a>
            <a href="#people" className="block text-[#F2F0E8]/70 hover:text-[#F2F0E8]">04 / ATHLETE & COACH ROSTER</a>
            <a href="#membership" className="block text-[#F2F0E8]/70 hover:text-[#F2F0E8]">05 / MEMBERSHIP MATRIX</a>
            <a href="#gallery" className="block text-[#F2F0E8]/70 hover:text-[#F2F0E8]">06 / THE SPACE GALLERY</a>
            <a href="#journal" className="block text-[#F2F0E8]/70 hover:text-[#F2F0E8]">07 / SPORTS JOURNAL</a>
          </div>

          {/* Contact Specs */}
          <div className="md:col-span-3 space-y-3 font-mono">
            <span className="text-[#FF5A1F] font-bold block mb-2 font-grotesk">FLOOR SPECIFICATIONS</span>
            <p className="text-[#F2F0E8]/70">{rowellData.address}</p>
            <p className="text-[#F2F0E8]/70">{rowellData.phone}</p>
            <p className="text-[#F2F0E8]/70">{rowellData.email}</p>
            <p className="text-[#2455FF] font-bold">{rowellData.instagram}</p>
          </div>

          {/* Back To Top CTA */}
          <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end space-y-4">
            <button
              onClick={scrollToTop}
              className="p-4 bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] transition-colors border border-[#F2F0E8]/20"
              aria-label="Back to top"
            >
              <ArrowUp className="w-6 h-6" />
            </button>
            <button
              onClick={onOpenBookVisit}
              className="bg-[#FF5A1F] hover:bg-[#2455FF] text-[#F2F0E8] font-bold text-xs px-6 py-3 uppercase tracking-widest transition-colors w-full md:w-auto text-center"
            >
              JOIN ROWELL →
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
