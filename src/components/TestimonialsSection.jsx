import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData';
import { DURATION_FEEDBACK, DURATION_TRANSITION, EASE_EDITORIAL } from '../data/motionConfig';
import RestaurantVibeBackground from './RestaurantVibeBackground';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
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
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [shouldPause]);

  const current = TESTIMONIALS[index];
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setPaused(false);
        }
      }}
      className="relative overflow-hidden bg-[#FAF6EE] text-[#1E1510] py-12 md:py-16 border-t border-[#E3D5C3]"
    >
      <RestaurantVibeBackground variant="chronicles" />
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-14 text-center">
        <span className="inline-block text-[11px] uppercase tracking-[0.3em] text-[#B84A24] font-semibold">
          Guest Chronicles
        </span>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {Array.from({ length: current.rating }).map((_, idx) => (
            <Star key={idx} className="w-4 h-4 fill-[#D99B26] text-[#D99B26]" />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {TESTIMONIALS.map((item, idx) => {
            const isSelected = idx === index;
            return (
              <button
                key={item.author}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Read testimonial from ${item.author}`}
                onClick={() => setIndex(idx)}
                className={`relative w-full max-w-[300px] aspect-[4/3] sm:w-64 sm:h-48 sm:aspect-auto rounded-2xl overflow-hidden p-1.5 transition-all cursor-pointer border ${isSelected
                  ? 'bg-[#FFFDF9] border-[#B84A24] shadow-lg'
                  : 'bg-[#FFFDF9] border-[#DFD1BE] opacity-75 hover:opacity-100'
                  }`}
              >
                <img
                  src={item.image}
                  alt={item.occasion}
                  className="w-full h-full object-cover rounded-xl img-vibrant"
                />
                {isSelected && (
                  <motion.span
                    layoutId="testimonial-active-bar"
                    transition={{ duration: DURATION_FEEDBACK, ease: EASE_EDITORIAL }}
                    className="absolute inset-x-3 bottom-1.5 h-1 rounded-full bg-[#B84A24]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.author}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: DURATION_TRANSITION, ease: EASE_EDITORIAL }}
            className="mt-8 max-w-2xl mx-auto"
          >
            <blockquote className="font-display text-xl sm:text-2xl leading-snug text-[#1E1510] line-clamp-3">
              “{current.quote}”
            </blockquote>
            <p className="mt-4 font-display text-xl font-medium text-[#1F5F4A]">
              {current.author}
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#5E4A3E] mt-0.5">
              {current.role} · {current.occasion}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous Testimonial"
            className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] flex items-center justify-center text-[#1E1510] hover:bg-[#1E1510] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next Testimonial"
            className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] flex items-center justify-center text-[#1E1510] hover:bg-[#1E1510] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
