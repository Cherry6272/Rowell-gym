import React from 'react';
import { rowellData } from '../config/rowellData';
import { MapPin, Phone, MessageSquare, Clock } from 'lucide-react';

interface LocationSectionProps {
  onOpenBookVisit: () => void;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ onOpenBookVisit }) => {
  return (
    <section id="contact" className="py-20 px-4 md:px-8 max-w-[1600px] mx-auto border-b border-[#111111]/20">
      {/* Section Header Tag */}
      <div className="flex items-center justify-between font-grotesk text-xs tracking-widest border-b border-[#111111]/15 pb-4 mb-8">
        <span className="text-[#2455FF] font-bold">LOCATION & DIRECTORY</span>
        <span className="text-[#111111]/60">PHYSICAL FACILITY COORDINATES</span>
      </div>

      <div className="mb-12 font-grotesk">
        <h2 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-[#111111]">
          FIND THE FLOOR.
        </h2>
        <p className="mt-2 text-sm text-[#111111]/70 font-sans max-w-xl">
          Located in the heart of the Metro Athletic District. Easy parking, high-capacity lockers, and 100% fresh air recirculating HVAC systems.
        </p>
      </div>

      {/* 2-Column Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left 6 Columns: Address & Specifications Data Grid */}
        <div className="lg:col-span-6 bg-[#E2DFD2] p-8 border-2 border-[#111111] space-y-8 flex flex-col justify-between font-grotesk">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#2455FF] text-[#F2F0E8] rounded-none shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-[#2455FF] font-bold tracking-widest uppercase block mb-1">
                  FACILITY ADDRESS
                </span>
                <p className="text-xl font-bold text-[#111111]">{rowellData.address}</p>
                <p className="text-xs font-mono text-[#111111]/70 mt-1">{rowellData.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-[#111111]/15 pt-6">
              <div className="p-3 bg-[#111111] text-[#F2F0E8] rounded-none shrink-0">
                <Clock className="w-6 h-6 text-[#FF5A1F]" />
              </div>
              <div>
                <span className="text-xs text-[#FF5A1F] font-bold tracking-widest uppercase block mb-1">
                  OPERATING HOURS
                </span>
                <div className="font-mono text-xs text-[#111111] space-y-1">
                  <p className="flex justify-between gap-6"><span>MONDAY — FRIDAY:</span> <span className="font-bold">{rowellData.hours.weekday}</span></p>
                  <p className="flex justify-between gap-6"><span>SATURDAY:</span> <span className="font-bold">{rowellData.hours.saturday}</span></p>
                  <p className="flex justify-between gap-6"><span>SUNDAY:</span> <span className="font-bold">{rowellData.hours.sunday}</span></p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#111111]/15 pt-6 text-xs font-mono">
              <a
                href={`tel:${rowellData.phone}`}
                className="p-4 bg-[#F2F0E8] border border-[#111111]/20 hover:border-[#2455FF] transition-colors flex items-center gap-3"
              >
                <Phone className="w-4 h-4 text-[#2455FF]" />
                <div>
                  <span className="text-[10px] text-[#111111]/60 block">DIRECT PHONE</span>
                  <span className="font-bold text-[#111111]">{rowellData.phone}</span>
                </div>
              </a>

              <a
                href={`https://wa.me/${rowellData.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-[#F2F0E8] border border-[#111111]/20 hover:border-[#25D366] transition-colors flex items-center gap-3"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <div>
                  <span className="text-[10px] text-[#111111]/60 block">WHATSAPP</span>
                  <span className="font-bold text-[#111111]">CHAT WITH FLOOR</span>
                </div>
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-[#111111]/20">
            <button
              onClick={onOpenBookVisit}
              className="w-full bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-bold text-xs py-4 uppercase tracking-widest border border-[#111111] transition-colors flex items-center justify-center gap-2"
            >
              BOOK A VISIT TO THE FLOOR →
            </button>
          </div>
        </div>

        {/* Right 6 Columns: Interactive Stylized Map View */}
        <div className="lg:col-span-6 bg-[#111111] p-6 border-2 border-[#111111] relative shadow-xl min-h-[400px] flex flex-col justify-between">
          <div className="flex items-center justify-between font-grotesk text-xs text-[#F2F0E8] border-b border-[#F2F0E8]/20 pb-3">
            <span className="text-[#FF5A1F] font-bold">STYLIZED MAP VECTOR // LAT 40.7128</span>
            <span className="font-mono text-[#2455FF]">DISTRICT 01</span>
          </div>

          {/* Interactive Stylized Map Graphic Canvas */}
          <div className="relative w-full h-80 bg-[#16171d] border border-[#F2F0E8]/20 my-4 p-4 font-mono text-xs flex flex-col items-center justify-center text-center overflow-hidden">
            {/* Grid Overlay */}
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#F2F0E8_1px,transparent_1px),linear-gradient(to_bottom,#F2F0E8_1px,transparent_1px)] bg-[size:32px_32px]" />

            {/* Stylized Marker */}
            <div className="relative z-10 space-y-3">
              <div className="w-16 h-16 bg-[#2455FF] text-[#F2F0E8] mx-auto flex items-center justify-center border-2 border-[#F2F0E8] animate-bounce">
                <MapPin className="w-8 h-8" />
              </div>
              <div className="bg-[#111111] p-3 border border-[#F2F0E8]/30">
                <span className="text-[#FF5A1F] font-bold font-grotesk block">ROWELL FITNESS — THE TRAINING CLUB</span>
                <span className="text-[10px] text-[#F2F0E8]/70">{rowellData.address}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center text-xs font-grotesk text-[#F2F0E8]/60">
            <span>INSTAGRAM: {rowellData.instagram}</span>
            <a
              href={`https://instagram.com`}
              target="_blank"
              rel="noreferrer"
              className="text-[#2455FF] font-bold hover:text-[#FF5A1F] flex items-center gap-1"
            >
              FOLLOW INSTAGRAM <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
