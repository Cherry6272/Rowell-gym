import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { rowellData } from '../config/rowellData';
import type { PersonItem } from '../config/rowellData';
import { TrainerModal } from './TrainerModal';
import { ArrowUpRight } from 'lucide-react';

interface PeopleRosterProps {
  onOpenBookVisit: () => void;
}

export const PeopleRoster: React.FC<PeopleRosterProps> = ({ onOpenBookVisit }) => {
  const [filterRole, setFilterRole] = useState<'TRAINER' | 'ATHLETE' | 'ALL'>('ALL');
  const [hoveredPerson, setHoveredPerson] = useState<PersonItem>(rowellData.people[0]);
  const [selectedPerson, setSelectedPerson] = useState<PersonItem | null>(null);

  const filteredPeople = rowellData.people.filter((p) => {
    if (filterRole === 'ALL') return true;
    return p.role === filterRole;
  });

  return (
    <section id="people" className="py-20 px-4 md:px-8 max-w-[1600px] mx-auto border-b border-[#111111]/20">
      {/* Section Header Tag */}
      <div className="flex items-center justify-between font-grotesk text-xs tracking-widest border-b border-[#111111]/15 pb-4 mb-8">
        <span className="text-[#2455FF] font-bold">04 / PEOPLE</span>
        <span className="text-[#111111]/60">THE FLOOR ROSTER</span>
      </div>

      {/* Top Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 font-grotesk">
        <div>
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-[#111111]">
            THE PEOPLE
          </h2>
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-[#2455FF]">
            ON THE FLOOR.
          </h2>
        </div>

        {/* Filter Toggle Buttons */}
        <div className="flex items-center gap-2 border border-[#111111]/20 p-1 bg-[#E2DFD2]">
          {(['ALL', 'TRAINER', 'ATHLETE'] as const).map((role) => (
            <button
              key={role}
              onClick={() => setFilterRole(role)}
              className={`px-4 py-2 text-xs font-bold uppercase transition-colors ${
                filterRole === role
                  ? 'bg-[#2455FF] text-[#F2F0E8]'
                  : 'text-[#111111]/70 hover:text-[#111111]'
              }`}
            >
              {role === 'ALL' ? 'ALL ROSTER' : role === 'TRAINER' ? 'TRAINERS' : 'MEMBERS'}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Column Composition: Horizontal Roster Left, Giant Portrait Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Columns: Roster Rows */}
        <div className="lg:col-span-7 divide-y divide-[#111111]/20 border-y border-[#111111]/20">
          {filteredPeople.map((person) => {
            const isHovered = hoveredPerson.id === person.id;
            return (
              <div
                key={person.id}
                onMouseEnter={() => setHoveredPerson(person)}
                onClick={() => setSelectedPerson(person)}
                data-cursor="ROSTER"
                className={`py-6 px-4 cursor-pointer transition-all duration-200 flex items-center justify-between group ${
                  isHovered ? 'bg-[#111111] text-[#F2F0E8]' : 'hover:bg-[#E2DFD2] text-[#111111]'
                }`}
              >
                <div className="flex items-center gap-6">
                  <span className={`font-mono text-sm font-bold ${isHovered ? 'text-[#FF5A1F]' : 'text-[#2455FF]'}`}>
                    {person.number}
                  </span>
                  <div>
                    <h3 className="font-grotesk text-xl sm:text-2xl font-black uppercase tracking-tight">
                      {person.name}
                    </h3>
                    <p className={`text-xs font-mono tracking-wider ${isHovered ? 'text-[#F2F0E8]/70' : 'text-[#111111]/60'}`}>
                      {person.role} // {person.specialty}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`hidden sm:inline-block text-[10px] font-mono px-2.5 py-1 border ${
                    isHovered ? 'border-[#F2F0E8]/30 bg-[#2455FF] text-[#F2F0E8]' : 'border-[#111111]/20 bg-[#F2F0E8]'
                  }`}>
                    {person.experience}
                  </span>
                  <ArrowUpRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                    isHovered ? 'text-[#FF5A1F]' : 'text-[#111111]/60'
                  }`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 5 Columns: Giant Roster Portrait Reveal */}
        <div className="lg:col-span-5 sticky top-28 hidden lg:block">
          <div className="bg-[#111111] p-4 border-2 border-[#111111] shadow-2xl">
            <div className="relative w-full h-[460px] overflow-hidden border border-[#F2F0E8]/20 bg-[#16171d]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={hoveredPerson.id}
                  src={hoveredPerson.image}
                  alt={hoveredPerson.name}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover filter contrast-110"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 text-[#F2F0E8] font-grotesk">
                <span className="text-[10px] text-[#2455FF] tracking-widest uppercase font-mono block mb-1">
                  ROSTER FILE // {hoveredPerson.number}
                </span>
                <h4 className="text-2xl font-black tracking-tight uppercase">
                  {hoveredPerson.name}
                </h4>
                <p className="text-xs font-mono text-[#FF5A1F] mt-0.5">
                  {hoveredPerson.specialty}
                </p>
                <p className="text-xs font-sans text-[#F2F0E8]/70 mt-2 line-clamp-2">
                  {hoveredPerson.bio}
                </p>
                <button
                  onClick={() => setSelectedPerson(hoveredPerson)}
                  className="mt-3 text-xs font-bold text-[#F2F0E8] bg-[#2455FF] hover:bg-[#FF5A1F] px-4 py-2 transition-colors uppercase border border-[#F2F0E8]/30"
                >
                  VIEW FULL ATHLETE PROFILE →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trainer / Person Profile Modal */}
      <TrainerModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
        onOpenBookVisit={onOpenBookVisit}
      />
    </section>
  );
};
