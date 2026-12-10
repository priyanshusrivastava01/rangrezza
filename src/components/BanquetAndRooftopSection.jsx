import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Users, Music2, Wine, ArrowRight } from 'lucide-react';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import AnimatedImage from './motion/AnimatedImage';
import MagneticButton from './motion/MagneticButton';
import FloatingFoodLayer from './motion/FloatingFoodLayer';

const VENUE_SPACES = [
  {
    id: 'banquet',
    title: 'Grand Banquet Hall',
    badge: 'Weddings & Galas · Custom Seating',
    description:
      'Architectural timber arches, crystal-warm lighting, bespoke celebration menus, and dedicated event hospitality for weddings, engagements, and corporate galas.',
    image: '/images/rangrezza-dining-real.jpg',
    secondary: '/images/rangrezza-banquet-real.jpg',
    icon: Users,
    gradient: 'from-[#6D38E8] to-[#9333EA]',
  },
  {
    id: 'ruhani-rooftop',
    title: 'Ruhani Rooftop',
    badge: 'Open-Air Terrace · Live Music',
    description:
      'Sunlit bougainvillea arches by day and glowing brass lanterns by night — Gorakhpur’s favorite open-air terrace for live acoustic evenings.',
    image: '/images/rangrezza-lounge-1.jpg',
    secondary: '/images/rangrezza-lounge-2.jpg',
    icon: Music2,
    gradient: 'from-[#C95B2B] to-[#F59E0B]',
  },
  {
    id: 'neurons-restrobar',
    title: 'Neurons RestroBar',
    badge: 'Botanical Mixology & Lounge',
    description:
      'Smoked saffron elixirs, botanical mocktails, and lively evening plates served across a veined-marble counter at Arbit 2, Park Road.',
    image: '/images/experience-cocktail.jpg',
    secondary: '/images/rangrezza-platter-real.jpg',
    icon: Wine,
    gradient: 'from-[#1F5F4A] to-[#0D9488]',
  },
];

const VENUE_RESERVATION_MAP = {
  banquet: 'Private Banquet',
  'ruhani-rooftop': 'Ruhani Rooftop',
  'neurons-restrobar': 'Neurons Restrobar',
};

export default function BanquetAndRooftopSection({ onOpenReservation }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = VENUE_SPACES[activeIdx];
  const Icon = current.icon;

  return (
    <section
      id="banquet"
      className="relative overflow-hidden bg-gradient-to-br from-[#EFE2FF] via-[#E7D5FE] to-[#F5EAFF] text-[#221833] py-12 md:py-16"
    >
      <RestaurantVibeBackground variant="lavender" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Interactive Venue Selector & Editorial Typography */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 bg-white/95 text-[#6D38E8] px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.28em] font-bold shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Celebrations &amp; Nightlife
            </span>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.03]">
              Celebrate in <br />
              <span className="italic font-normal text-[#C95B2B]">Grand Style</span>
            </h2>

            <div className="mt-8 space-y-3">
              {VENUE_SPACES.map((v, idx) => {
                const VIcon = v.icon;
                const active = idx === activeIdx;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer border ${active
                      ? 'bg-white border-[#6D38E8]/40 shadow-xl scale-[1.02]'
                      : 'bg-white/60 border-transparent hover:bg-white/90'
                      }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-full bg-gradient-to-br ${v.gradient} text-white flex items-center justify-center shrink-0`}
                      >
                        <VIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-display text-2xl font-bold text-[#221833]">
                          {v.title}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#6D38E8] font-semibold">
                          {v.badge}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${active ? 'text-[#6D38E8] translate-x-1' : 'text-[#221833]/35'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#382952]">
              {current.description}
            </p>

            <div className="mt-7">
              <MagneticButton
                onClick={() => onOpenReservation?.(VENUE_RESERVATION_MAP[current.id] || '')}
                className="inline-flex items-center gap-2.5 bg-[#6D38E8] hover:bg-[#5724CC] text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold shadow-xl transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4" />
                <span>Book {current.title}</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right: Overlapping Kinetic Dual-Photo Stage */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative pb-10 sm:pb-12">
            <div className="w-full sm:w-[88%] ml-auto bg-white p-3 rounded-[32px] shadow-2xl border border-[#E6D9FA] animate-image-lr">
              <div className="relative overflow-hidden rounded-[24px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.image}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55 }}
                  >
                    <AnimatedImage
                      src={current.image}
                      alt={current.title}
                      aspectClass="aspect-[4/3]"
                      reveal="curtain"
                    />
                  </motion.div>
                </AnimatePresence>
                <span
                  className={`absolute top-4 left-4 bg-gradient-to-r ${current.gradient} text-white px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.22em] font-bold shadow-lg`}
                >
                  {current.badge}
                </span>
              </div>
            </div>

            <div className="relative sm:absolute sm:bottom-0 sm:left-0 mt-4 sm:mt-0 w-full sm:w-[46%] bg-white p-2.5 rounded-3xl shadow-2xl border border-[#E6D9FA] animate-image-ud overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.secondary}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <AnimatedImage
                    src={current.secondary}
                    alt={`${current.title} ambience`}
                    aspectClass="aspect-[4/3]"
                    containerClass="rounded-2xl"
                    reveal="circle"
                    flip="ud"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
