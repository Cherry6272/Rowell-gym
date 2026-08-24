import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, User, Calendar } from 'lucide-react';
import type { JournalArticle } from '../config/rowellData';

interface JournalModalProps {
  article: JournalArticle | null;
  onClose: () => void;
  onOpenBookVisit: () => void;
}

export const JournalModal: React.FC<JournalModalProps> = ({ article, onClose, onOpenBookVisit }) => {
  if (!article) return null;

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
          {/* Header */}
          <div className="bg-[#111111] text-[#F2F0E8] px-6 py-4 flex items-center justify-between font-grotesk text-xs tracking-widest">
            <span className="text-[#2455FF] font-bold">ROWELL JOURNAL // {article.number}</span>
            <button onClick={onClose} className="p-1 hover:text-[#FF5A1F] transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Article Banner */}
          <div className="relative h-64 sm:h-80 bg-[#111111] border-b border-[#111111]">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover filter contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-[#F2F0E8] font-grotesk">
              <span className="text-xs text-[#FF5A1F] tracking-widest uppercase font-mono block mb-1">
                {article.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">{article.title}</h1>
              <div className="flex items-center gap-4 mt-3 text-xs font-mono text-[#F2F0E8]/70">
                <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {article.author}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
                <span className="flex items-center gap-1 text-[#2455FF]"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
              </div>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-10 space-y-6 text-[#111111] font-sans text-base sm:text-lg leading-relaxed">
            <div className="border-l-4 border-[#2455FF] pl-4 italic text-[#111111]/80 font-serif">
              "{article.excerpt}"
            </div>

            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {/* Footer Author Box */}
            <div className="mt-8 pt-6 border-t border-[#111111]/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-grotesk text-xs">
              <div>
                <span className="text-[#111111]/60 block text-[10px]">PUBLISHED BY</span>
                <span className="font-bold text-[#111111]">{article.author} // ROWELL ATHLETIC EDITORIAL</span>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenBookVisit();
                }}
                className="bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-bold px-6 py-3 uppercase tracking-widest border border-[#111111] transition-colors"
              >
                TRAIN WITH US →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
