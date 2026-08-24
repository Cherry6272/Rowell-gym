import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect touch screen
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check for hovered element custom cursor data
      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;

      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor') || '';
        setCursorText(text);
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isVisible]);

  if (isTouch || !isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50 flex items-center gap-2 mix-blend-difference"
      animate={{
        x: position.x - 12,
        y: position.y - 12,
      }}
      transition={{ type: 'spring', damping: 30, stiffness: 400, mass: 0.1 }}
    >
      {/* Precision Crosshair / Ring */}
      <div
        className={`w-6 h-6 border transition-all duration-200 flex items-center justify-center ${
          isHovered
            ? 'border-[#FF5A1F] bg-[#2455FF]/20 scale-125 rounded-none'
            : 'border-[#F2F0E8] bg-transparent rounded-full'
        }`}
      >
        <div className="w-1 h-1 bg-[#F2F0E8]" />
      </div>

      {/* Technical Label Tag */}
      {cursorText && (
        <motion.span
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-[#2455FF] text-[#F2F0E8] font-grotesk text-[10px] tracking-widest uppercase px-2 py-0.5 border border-[#F2F0E8]/40 shadow-sm"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
};
