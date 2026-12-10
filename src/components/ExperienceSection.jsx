import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/restaurantData';
import { DURATION_FEEDBACK, DURATION_TRANSITION, EASE_EDITORIAL } from '../data/motionConfig';
import RestaurantVibeBackground from './RestaurantVibeBackground';

const SPACE_RESERVATION_MAP = {
  'dining-pods': '02 Guests · Pod',
  'ruhani-rooftop': 'Ruhani Rooftop',
  'banquet-hall': 'Private Banquet',
  'heritage-lounge': '04 Guests · Table',
};

export default function ExperienceSection({ onOpenReservation }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const shouldPause = paused || isTabHidden || prefersReducedMotion;

  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (shouldPause) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % EXPERIENCES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [shouldPause]);

  const current = EXPERIENCES[activeIdx];
  const nextItem = EXPERIENCES[(activeIdx + 1) % EXPERIENCES.length];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + EXPERIENCES.length) % EXPERIENCES.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % EXPERIENCES.length);

  return (
    <section
      id="experience"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setPaused(false);
        }
      }}
      className="relative overflow-hidden bg-[#F4ECE0] text-[#1E1510] py-12 md:py-16 border-t border-[#E3D5C3]"
    >
      <RestaurantVibeBackground variant="botanical" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#B84A24]" />
              <span>Rangrezza 3.0 Showcase</span>
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.02]">
              Explore Our <span className="italic font-normal text-[#B84A24]">Spaces</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5 bg-[#FFFDF9] p-1 rounded-full border border-[#DFD1BE]">
              {EXPERIENCES.map((exp, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIdx(idx)}
                    className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-white'
                        : 'text-[#4E3D31] hover:bg-[#FAF5EB]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="experience-tab-active"
                        transition={{ duration: DURATION_FEEDBACK, ease: EASE_EDITORIAL }}
                        className="absolute inset-0 rounded-full bg-[#1F5F4A]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">
                      {exp.number} · {exp.title.replace('Rangrezza 3.0 ', '')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Space"
                className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] flex items-center justify-center text-[#1E1510] hover:bg-[#1E1510] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Space"
                className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] flex items-center justify-center text-[#1E1510] hover:bg-[#1E1510] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 relative group bg-[#FFFDF9] p-2.5 rounded-2xl shadow-lg border border-[#DFD1BE]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#1E1510]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0.65, scale: 1.04, clipPath: 'inset(0% 0% 0% 10%)' }
                  }
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
                  className={`w-full h-full object-cover ${
                    current.image.includes('about-chef') ? 'object-top' : 'object-center'
                  } img-vibrant`}
                />
              </AnimatePresence>
              <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#1E1510]/85 via-[#1E1510]/15 to-transparent pointer-events-none" />

              <div className="hidden md:flex absolute bottom-6 left-6 right-6 flex-row items-end justify-between gap-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: DURATION_TRANSITION, ease: EASE_EDITORIAL }}
                    className="max-w-lg"
                  >
                    <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#E5A93B]">
                      {current.number} · {current.tag}
                    </span>
                    <h3 className="font-display text-4xl text-white font-medium mt-1">
                      {current.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/85 leading-relaxed">
                      {current.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
                <button
                  type="button"
                  onClick={() => onOpenReservation?.(SPACE_RESERVATION_MAP[current.id] || '')}
                  className="inline-flex items-center gap-2 bg-[#B84A24] hover:bg-[#9C3B1A] text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <span>Book This Space</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="md:hidden px-3 pt-4 pb-2 flex flex-col gap-3">
              <h3 className="font-display text-2xl sm:text-3xl text-[#1E1510] font-medium leading-tight">
                {current.title}
              </h3>
              <p className="text-sm text-[#4E3D31] leading-relaxed">
                {current.description}
              </p>
              <button
                type="button"
                onClick={() => onOpenReservation?.(SPACE_RESERVATION_MAP[current.id] || '')}
                className="inline-flex items-center justify-center gap-2 bg-[#B84A24] text-white px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-semibold cursor-pointer self-start"
              >
                <span>Book This Space</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="flex-1 bg-[#FFFDF9] p-2 rounded-2xl shadow-md border border-[#DFD1BE]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#1E1510]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={current.secondaryImage}
                    src={current.secondaryImage}
                    alt={current.tag}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.48, delay: prefersReducedMotion ? 0 : 0.1, ease: EASE_EDITORIAL }}
                    className="w-full h-full object-cover object-center img-vibrant"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1510]/65 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.22em] text-[#FFF8EE] font-semibold">
                  Closer View · {current.tag}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="bg-[#FFFDF9] hover:bg-[#FAF5EB] p-3.5 rounded-2xl shadow-md border border-[#DFD1BE] flex items-center gap-4 text-left transition-colors cursor-pointer group"
            >
              <div className="w-24 h-20 rounded-xl overflow-hidden shrink-0">
                <img
                  src={nextItem.image}
                  alt={nextItem.title}
                  loading="lazy"
                  className="w-full h-full object-cover img-vibrant transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#B84A24] font-semibold">
                  Up Next · {nextItem.number}
                </span>
                <p className="font-display text-xl font-medium text-[#1E1510] truncate">
                  {nextItem.title}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#1F5F4A] shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
