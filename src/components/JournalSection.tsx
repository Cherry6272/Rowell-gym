import React, { useState } from 'react';
import { rowellData } from '../config/rowellData';
import type { JournalArticle } from '../config/rowellData';
import { JournalModal } from './JournalModal';
import { ArrowUpRight } from 'lucide-react';

interface JournalSectionProps {
  onOpenBookVisit: () => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({ onOpenBookVisit }) => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  return (
    <section id="journal" className="py-20 px-4 md:px-8 max-w-[1600px] mx-auto border-b border-[#111111]/20">
      {/* Section Header Tag */}
      <div className="flex items-center justify-between font-grotesk text-xs tracking-widest border-b border-[#111111]/15 pb-4 mb-8">
        <span className="text-[#2455FF] font-bold">07 / JOURNAL</span>
        <span className="text-[#111111]/60">ROWELL SPORTS EDITORIAL</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 font-grotesk">
        <div>
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-[#111111]">
            ROWELL JOURNAL.
          </h2>
          <p className="mt-2 text-sm text-[#111111]/70 font-sans max-w-xl">
            Technical papers, biomechanics, programming analysis, and sports equipment breakdowns.
          </p>
        </div>
        <span className="text-xs font-mono text-[#2455FF] font-bold">UPDATED WEEKLY</span>
      </div>

      {/* Editorial Magazine Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {rowellData.journal.map((article) => (
          <div
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            data-cursor="READ"
            className="bg-[#E2DFD2] border-2 border-[#111111] p-6 flex flex-col justify-between cursor-pointer group hover:border-[#2455FF] transition-all hover:bg-[#F2F0E8] shadow-md"
          >
            <div>
              <div className="relative h-48 bg-[#111111] overflow-hidden border border-[#111111] mb-6">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-[#2455FF] text-[#F2F0E8] font-mono text-[10px] px-2 py-0.5 font-bold">
                  {article.category}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#111111]/60 mb-2">
                <span>{article.number}</span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="font-grotesk text-xl font-bold uppercase tracking-tight text-[#111111] group-hover:text-[#2455FF] transition-colors leading-snug">
                {article.title}
              </h3>

              <p className="mt-3 text-xs font-sans text-[#111111]/80 line-clamp-3 leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#111111]/15 flex items-center justify-between font-grotesk text-xs">
              <span className="text-[#111111]/60">{article.author}</span>
              <span className="text-[#2455FF] font-bold group-hover:text-[#FF5A1F] flex items-center gap-1">
                READ ARTICLE <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Journal Article Modal */}
      <JournalModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenBookVisit={onOpenBookVisit}
      />
    </section>
  );
};
