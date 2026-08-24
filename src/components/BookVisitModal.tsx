import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, PhoneCall } from 'lucide-react';
import confetti from 'canvas-confetti';
import { rowellData } from '../config/rowellData';

interface BookVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookVisitModal: React.FC<BookVisitModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: 'STRENGTH DEVELOPMENT',
    preferredTime: 'MORNING (06:00 - 10:00)',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2455FF', '#FF5A1F', '#111111', '#F2F0E8']
      });
    } catch {
      // Ignore confetti errors
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/85 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-xl bg-[#F2F0E8] border-2 border-[#111111] shadow-2xl font-sans overflow-hidden my-8"
        >
          {/* Header */}
          <div className="bg-[#111111] text-[#F2F0E8] px-6 py-4 flex items-center justify-between font-grotesk text-xs tracking-widest">
            <span className="text-[#2455FF] font-bold">ROWELL VISIT SPECIFICATION</span>
            <button onClick={onClose} className="p-1 hover:text-[#FF5A1F] transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 font-sans">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-8 space-y-4 font-grotesk"
              >
                <div className="w-16 h-16 bg-[#2455FF] text-[#F2F0E8] mx-auto flex items-center justify-center rounded-none">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black uppercase text-[#111111]">
                  VISIT REQUEST CONFIRMED.
                </h3>
                <p className="text-xs font-mono text-[#111111]/70 max-w-md mx-auto">
                  Our floor director will contact you shortly at <span className="text-[#2455FF] font-bold">{formData.phone}</span> to confirm your time on the floor.
                </p>
                <div className="pt-4 flex justify-center gap-4">
                  <a
                    href={`https://wa.me/${rowellData.whatsapp}?text=Hi%20Rowell%20Fitness,%20my%20name%20is%20${encodeURIComponent(formData.name)}.%20I%20requested%20a%20visit.`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#25D366] text-white font-bold text-xs px-6 py-3 uppercase tracking-widest flex items-center gap-2"
                  >
                    WHATSAPP ROWELL DIRECTLY →
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                    className="bg-[#111111] text-[#F2F0E8] font-bold text-xs px-6 py-3 uppercase tracking-widest"
                  >
                    CLOSE WINDOW
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-[#111111]/15 pb-3">
                  <h3 className="font-grotesk text-2xl font-black uppercase text-[#111111]">
                    BOOK A VISIT TO THE FLOOR
                  </h3>
                  <p className="text-xs text-[#111111]/70 font-mono mt-1">
                    Inspect the equipment, view the floor map live, and test the facility.
                  </p>
                </div>

                <div>
                  <label className="font-grotesk text-xs font-bold uppercase text-[#111111] block mb-1">
                    YOUR FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#E2DFD2] border border-[#111111]/30 p-3 text-sm font-sans text-[#111111] focus:outline-none focus:border-[#2455FF]"
                  />
                </div>

                <div>
                  <label className="font-grotesk text-xs font-bold uppercase text-[#111111] block mb-1">
                    PHONE / WHATSAPP NUMBER *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#E2DFD2] border border-[#111111]/30 p-3 text-sm font-sans text-[#111111] focus:outline-none focus:border-[#2455FF]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-grotesk text-xs font-bold uppercase text-[#111111] block mb-1">
                      PRIMARY INTEREST
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full bg-[#E2DFD2] border border-[#111111]/30 p-3 text-xs font-mono text-[#111111] focus:outline-none focus:border-[#2455FF]"
                    >
                      <option value="STRENGTH DEVELOPMENT">STRENGTH DEVELOPMENT</option>
                      <option value="HYPERTROPHY & MUSCLE">HYPERTROPHY & MUSCLE</option>
                      <option value="CONDITIONING & ERGS">CONDITIONING & ERGS</option>
                      <option value="1-ON-1 PT">1-ON-1 PT COACHING</option>
                      <option value="SOLO FLOOR ACCESS">SOLO FLOOR ACCESS</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-grotesk text-xs font-bold uppercase text-[#111111] block mb-1">
                      PREFERRED TIME
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-[#E2DFD2] border border-[#111111]/30 p-3 text-xs font-mono text-[#111111] focus:outline-none focus:border-[#2455FF]"
                    >
                      <option value="MORNING (06:00 - 10:00)">MORNING (06:00 - 10:00)</option>
                      <option value="MIDDAY (10:00 - 16:00)">MIDDAY (10:00 - 16:00)</option>
                      <option value="EVENING (16:00 - 21:00)">EVENING (16:00 - 21:00)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-grotesk text-xs font-bold uppercase text-[#111111] block mb-1">
                    OPTIONAL MESSAGE
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Any specific equipment or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#E2DFD2] border border-[#111111]/30 p-3 text-sm font-sans text-[#111111] focus:outline-none focus:border-[#2455FF]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 font-grotesk">
                  <button
                    type="submit"
                    className="flex-1 bg-[#2455FF] hover:bg-[#FF5A1F] text-[#F2F0E8] font-bold text-xs py-4 uppercase tracking-widest border border-[#111111] transition-colors"
                  >
                    BOOK A VISIT NOW →
                  </button>
                  <a
                    href={`https://wa.me/${rowellData.whatsapp}?text=Hi%20Rowell%20Fitness,%20I'd%20like%20to%20book%20a%20visit.`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#25D366] hover:bg-emerald-700 text-white font-bold text-xs py-4 px-4 uppercase tracking-widest text-center flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" /> WHATSAPP ROWELL
                  </a>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
