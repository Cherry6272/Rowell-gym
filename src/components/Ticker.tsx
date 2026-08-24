import React from 'react';

export const Ticker: React.FC = () => {
  const items = [
    'TRAIN',
    'LIFT',
    'MOVE',
    'ROWELL FITNESS',
    'REPEAT',
    'STRENGTH',
    'POWER',
    'CONDITIONING',
    'FLOOR ACCESS',
  ];

  return (
    <div className="w-full bg-[#2455FF] text-[#F2F0E8] py-4 overflow-hidden border-y-2 border-[#111111] select-none">
      <div className="animate-marquee flex items-center whitespace-nowrap gap-8 font-grotesk font-black text-2xl sm:text-4xl lg:text-5xl tracking-tighter uppercase">
        {[...items, ...items, ...items, ...items].map((word, idx) => (
          <React.Fragment key={idx}>
            <span className={word === 'ROWELL FITNESS' ? 'text-[#111111] bg-[#F2F0E8] px-3 py-1' : ''}>
              {word}
            </span>
            <span className="text-[#FF5A1F] text-xl sm:text-3xl">/</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
