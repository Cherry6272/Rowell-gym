import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { rowellData } from '../config/rowellData';
import type { FacilityPhoto } from '../config/rowellData';
import { X, Maximize2, MoveLeft, MoveRight } from 'lucide-react';

export const FilmstripGallery: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<FacilityPhoto | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section id="gallery" className="py-20 px-4 md:px-8 max-w-[1600px] mx-auto border-b border-[#111111]/20">
      {/* Section Header Tag */}
      <div className="flex items-center justify-between font-grotesk text-xs tracking-widest border-b border-[#111111]/15 pb-4 mb-8">
        <span className="text-[#2455FF] font-bold">06 / THE SPACE</span>
        <span className="text-[#111111]/60">INTERACTIVE HORIZONTAL FILMSTRIP</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 font-grotesk">
        <div>
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-[#111111]">
            THE ATMOSPHERE.
          </h2>
          <p className="mt-2 text-sm text-[#111111]/70 font-sans max-w-xl">
            Raw plates, chalked bars, high density sprint turf, and focused athletic training.
          </p>
        </div>

        {/* Scroll Control Arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={scrollLeft}
            className="p-3 bg-[#E2DFD2] hover:bg-[#2455FF] text-[#111111] hover:text-[#F2F0E8] border border-[#111111]/20 transition-colors"
            aria-label="Scroll left"
          >
            <MoveLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollRight}
            className="p-3 bg-[#E2DFD2] hover:bg-[#2455FF] text-[#111111] hover:text-[#F2F0E8] border border-[#111111]/20 transition-colors"
            aria-label="Scroll right"
          >
            <MoveRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Drag & Scroll Filmstrip Horizontal Carousel */}
      <div
        ref={containerRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-6 cursor-grab active:cursor-grabbing select-none"
      >
        {rowellData.gallery.map((photo, idx) => (
          <motion.div
            key={photo.id}
            onClick={() => setSelectedPhoto(photo)}
            data-cursor="LIGHTBOX"
            whileHover={{ y: -6 }}
            className="shrink-0 w-[300px] sm:w-[420px] bg-[#111111] border-2 border-[#111111] overflow-hidden group snap-start"
          >
            {/* Filmstrip Frame Counter */}
            <div className="bg-[#111111] text-[#F2F0E8] px-4 py-2 font-mono text-[10px] flex justify-between items-center border-b border-[#F2F0E8]/20">
              <span className="text-[#FF5A1F]">FRAME // 0{idx + 1}</span>
              <span>{photo.category}</span>
            </div>

            {/* Photo Thumbnail */}
            <div className="relative h-64 sm:h-80 bg-[#16171d] overflow-hidden">
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 bg-[#111111]/80 text-[#F2F0E8] p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>

            {/* Frame Caption */}
            <div className="p-4 bg-[#F2F0E8] border-t border-[#111111] text-[#111111] font-grotesk">
              <h4 className="text-base font-black uppercase tracking-tight">{photo.title}</h4>
              <p className="text-xs font-sans text-[#111111]/70 mt-1">{photo.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Fullscreen Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 bg-[#111111]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-5xl w-full bg-[#111111] border-2 border-[#F2F0E8]/30 p-4 sm:p-6 text-[#F2F0E8] font-grotesk"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 text-[#F2F0E8] hover:text-[#FF5A1F] p-2 transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative w-full h-[60vh] sm:h-[70vh] bg-[#000] overflow-hidden mb-4 border border-[#F2F0E8]/20">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#F2F0E8]/20 pt-4">
                <div>
                  <span className="text-xs text-[#FF5A1F] font-mono tracking-widest uppercase">
                    CATEGORY: {selectedPhoto.category}
                  </span>
                  <h3 className="text-2xl font-black uppercase">{selectedPhoto.title}</h3>
                  <p className="text-xs font-sans text-[#F2F0E8]/70 mt-1">{selectedPhoto.caption}</p>
                </div>
                <div className="font-mono text-xs text-[#F2F0E8]/50">
                  EXIF: 35MM // F/2.8 // ISO 400
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
