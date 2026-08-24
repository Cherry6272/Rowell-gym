import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { rowellData } from '../config/rowellData';

interface HeaderProps {
  onOpenBookVisit: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBookVisit, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'gym', label: '01 GYM', href: '#gym' },
    { id: 'equipment', label: '02 EQUIPMENT', href: '#equipment' },
    { id: 'training', label: '03 TRAINING', href: '#training' },
    { id: 'people', label: '04 PEOPLE', href: '#people' },
    { id: 'membership', label: '05 MEMBERSHIP', href: '#membership' },
    { id: 'gallery', label: '06 SPACE', href: '#gallery' },
    { id: 'journal', label: '07 JOURNAL', href: '#journal' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F2F0E8]/95 backdrop-blur-md swiss-border-b py-2'
            : 'bg-[#F2F0E8] swiss-border-b py-4'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between font-grotesk text-xs tracking-wider">
            {/* Left: Brand Identity */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-base font-bold tracking-tighter text-[#111111] hover:text-[#2455FF] transition-colors flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#2455FF] inline-block"></span>
                {rowellData.name.split(' — ')[0]}
              </a>
              <span className="hidden sm:inline-block text-[10px] text-[#111111]/50 border-l border-[#111111]/20 pl-3">
                SYS.V2.4 // THE TRAINING CLUB
              </span>
            </div>

            {/* Desktop Navigation Technical Interface */}
            <nav className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`transition-colors relative py-1 px-1.5 ${
                      isActive
                        ? 'text-[#2455FF] font-semibold'
                        : 'text-[#111111]/80 hover:text-[#FF5A1F]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2455FF]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right: Technical CTA & Status */}
            <div className="flex items-center gap-3">
              <span className="hidden md:inline-flex items-center gap-1.5 text-[10px] text-[#111111]/70 bg-[#E2DFD2] px-2.5 py-1 border border-[#111111]/15">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                FLOOR OPEN NOW
              </span>

              <button
                onClick={onOpenBookVisit}
                data-cursor="BOOK"
                className="bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-bold px-4 py-2 text-xs uppercase tracking-widest transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
              >
                JOIN <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              {/* Mobile Menu Trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 border border-[#111111]/20 text-[#111111] hover:bg-[#E2DFD2]"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[#F2F0E8] pt-24 px-6 pb-12 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="space-y-6">
              <div className="font-grotesk text-xs text-[#2455FF] tracking-widest border-b border-[#111111]/20 pb-2">
                INDEX / DIRECTORY
              </div>
              <nav className="flex flex-col space-y-4 font-grotesk">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-bold tracking-tight text-[#111111] hover:text-[#2455FF] transition-colors flex items-center justify-between border-b border-[#111111]/10 pb-2"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-5 h-5 text-[#2455FF]" />
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-bold tracking-tight text-[#111111] hover:text-[#2455FF] transition-colors border-b border-[#111111]/10 pb-2"
                >
                  LOCATION & HOURS
                </a>
              </nav>
            </div>

            <div className="pt-8 border-t border-[#111111]/20 space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookVisit();
                }}
                className="w-full bg-[#FF5A1F] text-[#F2F0E8] font-grotesk text-sm font-bold py-4 text-center tracking-widest uppercase"
              >
                BOOK A VISIT NOW →
              </button>

              <div className="flex justify-between text-xs font-grotesk text-[#111111]/60">
                <span>{rowellData.location}</span>
                <span>{rowellData.phone}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
