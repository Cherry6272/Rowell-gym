import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { rowellData } from '../config/rowellData';
import { Check, Minus, HelpCircle } from 'lucide-react';

interface MembershipSectionProps {
  onOpenBookVisit: () => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onOpenBookVisit }) => {
  const [selectedNeed, setSelectedNeed] = useState<string>('TRAIN SOLO');

  // Find recommended plan based on user selection
  const recommendedPlan = rowellData.membership.find(
    (plan) => plan.recommendedFor === selectedNeed
  ) || rowellData.membership[0];

  return (
    <section id="membership" className="py-20 px-4 md:px-8 max-w-[1600px] mx-auto border-b border-[#111111]/20">
      {/* Section Header Tag */}
      <div className="flex items-center justify-between font-grotesk text-xs tracking-widest border-b border-[#111111]/15 pb-4 mb-8">
        <span className="text-[#2455FF] font-bold">05 / MEMBERSHIP</span>
        <span className="text-[#111111]/60">NO CONTRACTS // TRANSPARENT MATRIX</span>
      </div>

      {/* Huge Statement */}
      <div className="mb-12 font-grotesk">
        <h2 className="text-6xl sm:text-8xl font-black tracking-tighter uppercase text-[#111111] leading-[0.88]">
          GET ON
        </h2>
        <h2 className="text-6xl sm:text-8xl font-black tracking-tighter uppercase text-[#2455FF] leading-[0.88]">
          THE FLOOR.
        </h2>
      </div>

      {/* Interactive Membership Selector / Calculator */}
      <div className="bg-[#111111] text-[#F2F0E8] p-6 sm:p-8 border-2 border-[#111111] mb-12 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#F2F0E8]/20">
          <div>
            <div className="flex items-center gap-2 font-grotesk text-xs text-[#FF5A1F] font-bold tracking-widest mb-1">
              <HelpCircle className="w-4 h-4" /> INTERACTIVE SELECTION ENGINE
            </div>
            <h3 className="font-grotesk text-xl sm:text-2xl font-bold uppercase">
              WHAT ARE YOU LOOKING FOR?
            </h3>
          </div>

          {/* Interactive Option Buttons */}
          <div className="flex flex-wrap gap-3 font-grotesk text-xs">
            {['TRAIN SOLO', 'TRAIN WITH COACHING', 'TRAIN WITH A PERSONAL TRAINER'].map((option) => (
              <button
                key={option}
                onClick={() => setSelectedNeed(option)}
                className={`px-4 py-3 border transition-colors uppercase font-bold ${
                  selectedNeed === option
                    ? 'bg-[#2455FF] border-[#2455FF] text-[#F2F0E8]'
                    : 'bg-[#16171d] border-[#F2F0E8]/30 text-[#F2F0E8]/70 hover:text-[#F2F0E8]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Recommendation Banner */}
        <motion.div
          key={recommendedPlan.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#16171d] p-6 border border-[#2455FF]/50"
        >
          <div>
            <span className="text-[10px] font-mono text-[#2455FF] tracking-widest uppercase block">
              RECOMMENDED ATHLETIC SPECIFICATION:
            </span>
            <h4 className="font-grotesk text-2xl font-black text-[#F2F0E8] uppercase">
              {recommendedPlan.name} ({recommendedPlan.code}) — {recommendedPlan.price} {recommendedPlan.period}
            </h4>
            <p className="text-xs font-mono text-[#F2F0E8]/70 mt-1">"{recommendedPlan.tagline}"</p>
          </div>
          <button
            onClick={onOpenBookVisit}
            className="bg-[#FF5A1F] hover:bg-[#2455FF] text-[#F2F0E8] font-grotesk text-xs font-bold uppercase tracking-widest px-6 py-3 border border-[#F2F0E8]/30 transition-colors shrink-0"
          >
            JOIN ROWELL WITH THIS PLAN →
          </button>
        </motion.div>
      </div>

      {/* Swiss Editorial Membership Comparison Table */}
      <div className="overflow-x-auto border-2 border-[#111111] bg-[#F2F0E8]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#111111] text-[#F2F0E8] font-grotesk text-xs tracking-wider uppercase">
              <th className="p-4 sm:p-6 border-b border-[#F2F0E8]/20 w-1/3">BENEFIT SPECIFICATION</th>
              {rowellData.membership.map((plan) => (
                <th key={plan.id} className="p-4 sm:p-6 border-b border-l border-[#F2F0E8]/20 text-center">
                  <div className="text-[#FF5A1F] text-[10px] font-mono">{plan.code}</div>
                  <div className="text-lg sm:text-xl font-black">{plan.name}</div>
                  <div className="text-xs text-[#2455FF] font-bold mt-1">{plan.price} {plan.period}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="font-sans text-sm divide-y divide-[#111111]/20">
            {rowellData.membership[0].features.map((feature, fIdx) => (
              <tr key={fIdx} className="hover:bg-[#E2DFD2] transition-colors">
                <td className="p-4 sm:p-6 font-grotesk text-xs font-bold uppercase text-[#111111]">
                  {feature.name}
                </td>
                {rowellData.membership.map((plan) => {
                  const feat = plan.features[fIdx];
                  return (
                    <td key={plan.id} className="p-4 sm:p-6 border-l border-[#111111]/20 text-center font-mono text-xs">
                      {feat?.included ? (
                        <div className="inline-flex items-center justify-center w-7 h-7 bg-[#2455FF] text-[#F2F0E8] rounded-none">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      ) : (
                        <Minus className="w-5 h-5 mx-auto text-[#111111]/30" />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
            {/* Table Footer CTA Row */}
            <tr className="bg-[#E2DFD2] border-t-2 border-[#111111]">
              <td className="p-4 sm:p-6 font-grotesk text-xs font-bold uppercase text-[#111111]">
                GET ON THE FLOOR NOW
              </td>
              {rowellData.membership.map((plan) => (
                <td key={plan.id} className="p-4 sm:p-6 border-l border-[#111111]/20 text-center">
                  <button
                    onClick={onOpenBookVisit}
                    className="w-full bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-grotesk text-xs font-bold uppercase tracking-widest py-3 px-2 border border-[#111111] transition-colors flex items-center justify-center gap-1"
                  >
                    JOIN →
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};
