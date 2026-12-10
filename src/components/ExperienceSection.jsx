import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/restaurantData';
import { EASE_PREMIUM, MOTION_FAST, VIEWPORT_ONCE } from '../data/motionConfig';
import RestaurantVibeBackground from './RestaurantVibeBackground';

const SPACE_RESERVATION_MAP = {
  'dining-pods': '02 Guests · Pod',
  'ruhani-rooftop': 'Ruhani Rooftop',
  'banquet-hall': 'Private Banquet',
  'heritage-lounge': '04 Guests · Table',
};

export default function ExperienceSection({ onOpenReservation }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const current = EXPERIENCES[activeIdx];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + EXPERIENCES.length) % EXPERIENCES.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % EXPERIENCES.length);

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#F4ECE0] text-[#1E1510] py-14 md:py-20 border-t border-[#E3D5C3]"
    >
      <RestaurantVibeBackground variant="botanical" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: EASE_PREMIUM }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#DFD1BE]"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#B84A24]" aria-hidden="true" />
              <span>Rangrezza 3.0 Showcase</span>
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.02]">
              Explore Our <span className="italic font-normal text-[#B84A24]">Spaces</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="font-mono text-xs tracking-[0.2em] text-[#5C4636] font-semibold">
              {current.number} / {String(EXPERIENCES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Space"
              className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] flex items-center justify-center text-[#1E1510] hover:bg-[#1E1510] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Space"
              className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] flex items-center justify-center text-[#1E1510] hover:bg-[#1E1510] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Space Selector Rail: Compact 2x2 Grid on Mobile Below Photo, Vertical Rail on Desktop Left */}
          <div className="order-2 lg:order-1 lg:col-span-4 space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 lg:gap-3" role="group" aria-label="Select dining space">
              {EXPERIENCES.map((exp, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIdx(idx)}
                    className={`relative w-full text-left p-3 sm:p-4 rounded-xl sm:rounded-2xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-[#1F5F4A] shadow-md'
                        : 'bg-[#FFFDF9]/60 border-[#DFD1BE] hover:bg-[#FFFDF9]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="experience-chapter-marker"
                        transition={{ duration: MOTION_FAST, ease: EASE_PREMIUM }}
                        className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-[#1F5F4A]"
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] sm:text-xs font-bold text-[#B84A24]">
                        {exp.number}
                      </span>
                      <span className="hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-[#5C4636] font-medium truncate">
                        {exp.tag}
                      </span>
                    </div>
                    <p className="mt-0.5 sm:mt-1 font-display text-sm sm:text-xl lg:text-2xl font-medium text-[#1E1510] leading-snug">
                      {exp.title.replace('Rangrezza 3.0 ', '')}
                    </p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenReservation?.(SPACE_RESERVATION_MAP[current.id] || '')}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#B84A24] hover:bg-[#9C3B1A] text-white px-5 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
            >
              <span>Book {current.title.replace('Rangrezza 3.0 ', '')}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Cinematic Venue Scene: Appears First on Mobile, Right Column on Desktop */}
          <div className="order-1 lg:order-2 lg:col-span-8 bg-[#FFFDF9] p-2.5 sm:p-3 rounded-[24px] sm:rounded-[28px] shadow-lg border border-[#DFD1BE]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] sm:rounded-[20px] bg-[#1E1510]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.05 }
                  }
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE_PREMIUM }}
                  className="w-full h-full object-cover object-center img-vibrant"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1E1510]/90 via-[#1E1510]/20 to-transparent pointer-events-none"
              />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                    className="max-w-xl"
                  >
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-semibold text-[#E5A93B]">
                      {current.number} · {current.tag}
                    </span>
                    <h3 className="font-display text-xl sm:text-3xl lg:text-4xl text-white font-medium mt-0.5 sm:mt-1">
                      {current.title}
                    </h3>
                    <p className="hidden sm:block mt-2 text-sm text-white/85 leading-relaxed">
                      {current.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Description Below Photo */}
            <p className="sm:hidden px-2 pt-3 pb-1 text-xs text-[#4E3D31] leading-relaxed">
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
