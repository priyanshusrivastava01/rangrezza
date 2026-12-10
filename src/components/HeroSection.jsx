import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import MagneticButton from './motion/MagneticButton';
import { BRAND_INFO, SIGNATURE_DISHES } from '../data/restaurantData';
import {
  DURATION_FEEDBACK,
  DURATION_TRANSITION,
  EASE_EDITORIAL,
} from '../data/motionConfig';

const HERO_DISHES = SIGNATURE_DISHES.slice(0, 4);

export default function HeroSection({ onOpenReservation }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const featuredDish = HERO_DISHES[activeIdx] || SIGNATURE_DISHES[0];
  const flagshipLocation = BRAND_INFO.locations[0];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + HERO_DISHES.length) % HERO_DISHES.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % HERO_DISHES.length);
  };

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#241610] text-[#FFF8EE] pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-16 lg:pb-20"
    >
      {/* Subtle warm rust & saffron ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(201,91,43,0.20),_transparent_52%),radial-gradient(circle_at_bottom_left,_rgba(229,169,59,0.09),_transparent_50%)]"
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Brand Message, Actions & Verified Address (Immediately visible) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#352118] border border-[#E5A93B]/35 text-[11px] uppercase tracking-[0.22em] text-[#E5A93B] font-semibold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {BRAND_INFO.city} · Est. {BRAND_INFO.established}
              </span>
            </span>

            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EADBC8] hover:text-[#E5A93B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5A93B]" aria-hidden="true" />
              <span>{BRAND_INFO.phone}</span>
            </a>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.04] text-[#FFF8EE]">
            Where Indian Heritage{' '}
            <span className="italic font-normal text-[#E5A93B]">Meets</span>{' '}
            Fine Dining
          </h1>

          <p className="text-base sm:text-lg text-[#EADBC8] leading-relaxed max-w-xl">
            Sculpted bamboo dining pods, copper-handi Awadhi flavours, and open-air twilight dining
            at {BRAND_INFO.name} {BRAND_INFO.edition}.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <MagneticButton
              onClick={() => onOpenReservation?.()}
              className="inline-flex items-center justify-center gap-2.5 bg-[#C95B2B] hover:bg-[#D96B27] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold shadow-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93B]"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Reserve a Table</span>
            </MagneticButton>

            <Link
              to="/menu"
              className="group inline-flex items-center justify-center gap-2 bg-[#FFF8EE] hover:bg-[#E5A93B] text-[#241610] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93B]"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4 text-[#C95B2B] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          {/* Animated hairline divider + Verified Flagship Address & Hours */}
          <div className="pt-4 relative flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs text-[#DECBB6]">
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: 'left' }}
              className="absolute top-0 inset-x-0 h-px bg-white/15"
            />
            <a
              href={flagshipLocation.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 hover:text-[#E5A93B] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{flagshipLocation.address}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 shrink-0 text-[#EADBC8]">
              <Clock className="w-3.5 h-3.5 text-[#E5A93B]" aria-hidden="true" />
              <span>{BRAND_INFO.hours.dining}</span>
            </span>
          </div>
        </div>

        {/* Right Column: Interactive Signature Dish Showcase */}
        <div className="lg:col-span-6 space-y-3.5">
          <div className="rounded-[28px] overflow-hidden border border-[#E5A93B]/30 bg-[#1B100B] shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2D1C14]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={featuredDish.id}
                  src={featuredDish.image}
                  alt={`${featuredDish.name} — ${featuredDish.tag} at ${BRAND_INFO.fullName}`}
                  decoding="async"
                  fetchPriority="high"
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0.65, scale: 1.06, clipPath: 'inset(0% 0% 14% 0%)' }
                  }
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.56, ease: EASE_EDITORIAL }}
                  className="w-full h-full object-cover object-center img-vibrant"
                />
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1B100B]/80 via-[#1B100B]/20 to-transparent"
              />

              <span className="absolute top-4 left-4 inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#1B100B]/85 backdrop-blur-sm border border-[#E5A93B]/40 text-[10px] uppercase tracking-[0.22em] font-semibold text-[#E5A93B]">
                {featuredDish.tag}
              </span>

              {featuredDish.price && (
                <span className="absolute top-4 right-4 inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#FFF8EE] text-[#241610] text-xs font-bold shadow-md">
                  {featuredDish.price}
                </span>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-[#1B100B] border-t border-white/10 min-h-[136px] flex flex-col justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={featuredDish.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold">
                        Signature · {featuredDish.category}
                      </span>
                      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#FFF8EE] leading-snug">
                        {featuredDish.name}
                      </h2>
                    </div>
                    {featuredDish.price && (
                      <span className="font-display text-2xl font-bold text-[#E5A93B] shrink-0">
                        {featuredDish.price}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-[#DECBB6] leading-relaxed line-clamp-2">
                    {featuredDish.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Dish Selector Bar + Prev/Next Controls */}
          <div className="flex items-center justify-between gap-2.5">
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 flex-1"
              role="group"
              aria-label="Select featured signature dish"
            >
              {HERO_DISHES.map((dish, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIdx(idx)}
                    className={`relative shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-full border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#352118] border-[#E5A93B] text-[#FFF8EE]'
                        : 'bg-[#1B100B]/80 border-white/15 text-[#DECBB6] hover:border-[#E5A93B]/50 hover:text-[#FFF8EE]'
                    }`}
                  >
                    <img
                      src={dish.image}
                      alt=""
                      aria-hidden="true"
                      className="w-6 h-6 rounded-full object-cover shrink-0 border border-white/20"
                    />
                    <span className="text-[11px] font-semibold whitespace-nowrap">
                      {dish.category}
                    </span>
                    {isSelected && (
                      <motion.span
                        layoutId="hero-dish-indicator"
                        transition={{ duration: DURATION_FEEDBACK, ease: EASE_EDITORIAL }}
                        className="w-1.5 h-1.5 rounded-full bg-[#E5A93B] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured dish"
                className="w-9 h-9 rounded-full bg-[#1B100B] border border-white/20 text-[#FFF8EE] hover:border-[#E5A93B] hover:text-[#E5A93B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured dish"
                className="w-9 h-9 rounded-full bg-[#1B100B] border border-white/20 text-[#FFF8EE] hover:border-[#E5A93B] hover:text-[#E5A93B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

