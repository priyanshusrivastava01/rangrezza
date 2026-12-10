import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, Calendar, Crown, Sparkles, Users } from 'lucide-react';
import NeuronNetworkCanvas from '../motion/NeuronNetworkCanvas';
import MagneticButton from '../motion/MagneticButton';
import { BanquetWordReveal, ChandelierLightBackdrop } from './BanquetMotionPrimitives';
import SequentialText from '../motion/SequentialText';
import { VENUE_SPACES } from './banquetData';
import RestaurantVibeBackground from '../RestaurantVibeBackground';

const HERO_GALLERY = [
  {
    src: '/images/banquet-ceiling.jpg',
    label: 'Golden Chandelier Grandeur',
  },
  {
    src: '/images/banquet-stage.jpg',
    label: 'Floral Wedding Stage Setup',
  },
  {
    src: '/images/banquet-entrance.jpg',
    label: 'Grand Celebration Entrance',
  },
  {
    src: '/images/rangrezza-dining-real.jpg',
    label: 'Spacious Indoor Celebration Hall',
  },
];

export function BanquetHero({ onPlanClick }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const parallaxY = useSpring(mouseY, { stiffness: 45, damping: 20 });

  useEffect(() => {
    const t = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_GALLERY.length);
    }, 5200);
    return () => clearInterval(t);
  }, []);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set((e.clientX / innerWidth - 0.5) * -20);
    mouseY.set((e.clientY / innerHeight - 0.5) * -14);
  };

  const currentSlide = HERO_GALLERY[slideIdx];

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      className="relative min-h-screen w-full overflow-hidden bg-[#120A07] text-[#FAF5EB] flex flex-col justify-between pt-24 pb-8"
    >
      {/* Full-Screen Slow-Zoom Cinematography Backdrop */}
      <motion.div
        style={{ x: parallaxX, y: parallaxY }}
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-4"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide.src}
            src={currentSlide.src}
            alt={`Rangrezza Luxury Banquet Hall — ${currentSlide.label}`}
            initial={{ scale: 1.08, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 0.78 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover img-vibrant"
          />
        </AnimatePresence>
      </motion.div>

      {/* Rich Deep Black & Warm Bronze Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(16,9,7,0.78) 0%, rgba(28,16,11,0.44) 50%, rgba(14,8,6,0.92) 100%)',
        }}
      />

      {/* Animated Chandelier Rings & Golden Filigree Drapes */}
      <ChandelierLightBackdrop />

      {/* Floating Golden Dust Particles */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-85">
        <NeuronNetworkCanvas
          density={0.00009}
          maxNodes={68}
          linkDistance={120}
          palette={['#E5A93B', '#FDE68A', '#FFF8EE']}
          nodeOpacity={0.85}
          linkOpacity={0.08}
        />
      </div>

      {/* Sweeping Warm Chandelier Sheen */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-100%', '220%'] }}
        transition={{ duration: 5.8, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5A93B]/18 to-transparent -skew-x-12 z-[2]"
      />

      {/* Centered Monumental Celebration Editorial */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 md:px-14 text-center my-auto py-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-[#E5A93B]/45 px-4 py-1.5 rounded-full shadow-lg"
        >
          <Crown className="w-3.5 h-3.5 text-[#E5A93B]" />
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
            Rangrezza Luxury Banquet Hall · Civil Lines, Gorakhpur
          </span>
        </motion.div>

        <BanquetWordReveal
          as="h1"
          immediate
          text="Where Every Celebration Becomes A Beautiful Memory."
          stagger={0.055}
          className="mt-6 font-display text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.03] text-[#FFFDF9]"
        />

        <BanquetWordReveal
          as="p"
          immediate
          text="From weddings and grand celebrations to birthdays and special gatherings, Rangrezza brings your most precious moments to life."
          delay={0.45}
          stagger={0.022}
          className="mt-5 text-base sm:text-lg leading-relaxed text-[#EEDCC8]/95 max-w-2xl mx-auto"
        />

        {/* Dual Primary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.72 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            onClick={() =>
              document.getElementById('explore-venue')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-2.5 bg-[#E5A93B] hover:bg-[#D4972A] text-[#120A07] px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold shadow-xl transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Explore Our Venue</span>
          </MagneticButton>

          <button
            type="button"
            onClick={onPlanClick}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-7 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#E5A93B]" />
            <span>Plan Your Celebration</span>
          </button>
        </motion.div>

        {/* Bottom Scene Dot Switcher */}
        <div className="mt-10 flex items-center justify-center gap-2.5">
          {HERO_GALLERY.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`View ${item.label}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                slideIdx === idx ? 'w-10 bg-[#E5A93B]' : 'w-2.5 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="relative z-10 flex justify-center">
        <button
          type="button"
          onClick={() =>
            document.getElementById('discover-banquet')?.scrollIntoView({ behavior: 'smooth' })
          }
          className="inline-flex flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-[#EEDCC8]/80 hover:text-[#E5A93B] transition-colors cursor-pointer"
        >
          <span>Discover The Venue</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-7 h-7 rounded-full border border-[#E5A93B]/45 flex items-center justify-center"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#E5A93B]" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}

export function WhatIsBanquetSection() {
  return (
    <section
      id="discover-banquet"
      className="py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510] border-b border-[#E5D6C3]"
    >
      <RestaurantVibeBackground variant="heritage" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Editorial Clarity & Stated Capacity */}
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-block text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
            01 · Welcome To Rangrezza
          </span>
          <BanquetWordReveal
            as="h2"
            text="Discover Rangrezza – Your Celebration Destination."
            stagger={0.055}
            className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1510] leading-tight"
          />
          <BanquetWordReveal
            as="p"
            text="A banquet hall is a special indoor venue where people gather to celebrate important occasions such as weddings, birthdays, anniversaries and family functions."
            delay={0.2}
            stagger={0.02}
            className="text-base sm:text-lg text-[#4E3D31] leading-relaxed"
          />
          <BanquetWordReveal
            as="p"
            text="Rangrezza Luxury Banquet Hall is a celebration venue in Gorakhpur designed to bring families, friends and guests together for memorable occasions."
            delay={0.4}
            stagger={0.02}
            className="text-base sm:text-lg text-[#4E3D31] leading-relaxed"
          />

          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#DFD1BE] shadow-sm">
              <div className="flex items-center gap-2 text-[#8E1C35] font-bold text-xs uppercase tracking-[0.2em]">
                <Users className="w-4 h-4" />
                <span>Venue Capacity</span>
              </div>
              <p className="font-display text-3xl font-bold text-[#1E1510] mt-2">
                Flexible Seating Layouts
              </p>
              <p className="text-xs text-[#6B5749] mt-1">
                Adaptable hall capacity depending on your chosen event setup &amp; seating arrangement — confirm exact guest count with our team.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#2A0C14] text-white shadow-lg">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold block">
                Comfort Indoors
              </span>
              <p className="font-display text-2xl font-medium text-white mt-2 leading-snug">
                All-Season Indoor Elegance
              </p>
              <p className="text-xs text-[#EEDCC8]/85 mt-1">
                Chandelier ceilings, stage area &amp; guest dining together in one space.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Arched Architectural Photo Showcase with Floating Secondary Frame */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 relative"
        >
          <div className="bg-[#FFFDF9] p-3 rounded-t-[190px] rounded-b-[28px] border border-[#DFD1BE] shadow-2xl max-w-lg mx-auto">
            <div className="relative aspect-[4/4.3] rounded-t-[176px] rounded-b-[20px] overflow-hidden">
              <img
                src="/images/rangrezza-dining-real.jpg"
                alt="Rangrezza Luxury Banquet Hall indoor celebration venue"
                className="w-full h-full object-cover img-vibrant rotate-180-lr"
              />
            </div>
          </div>

          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute -bottom-5 left-2 w-48 bg-[#FFFDF9] p-2 rounded-2xl border border-[#DFD1BE] shadow-xl"
          >
            <img
              src="/images/banquet-entrance.jpg"
              alt="Rangrezza banquet welcome entrance"
              className="w-full aspect-[4/3] rounded-xl object-cover img-vibrant rotate-180-ud"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function ExploreVenueSpacesSection() {
  const [spaceIdx, setSpaceIdx] = useState(0);
  const current = VENUE_SPACES[spaceIdx];

  return (
    <section
      id="explore-venue"
      className="py-16 md:py-24 bg-[#F4ECE0] text-[#1E1510] border-b border-[#E5D6C3]"
    >
      <RestaurantVibeBackground variant="royal" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#B84A24] font-bold">
              02 · Understand Every Space
            </span>
            <BanquetWordReveal
              as="h2"
              text="Explore The Venue Area By Area"
              stagger={0.055}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510]"
            />
          </div>
          <SequentialText
            as="p"
            text="Tap any space below to inspect where your guests arrive, sit, dine, and celebrate together inside Rangrezza."
            cursorClassName="bg-[#B84A24]"
            className="text-sm sm:text-base text-[#4E3D31] max-w-md leading-relaxed"
          />
        </div>

        {/* Interactive 6-Area Space Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8">
          {VENUE_SPACES.map((space, idx) => {
            const active = idx === spaceIdx;
            return (
              <button
                key={space.code}
                type="button"
                onClick={() => setSpaceIdx(idx)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2A0C14] text-white border-[#2A0C14] shadow-lg'
                    : 'bg-[#FFFDF9] text-[#1E1510] border-[#DFD1BE] hover:border-[#B84A24]'
                }`}
              >
                <span
                  className={`block text-[10px] uppercase tracking-[0.2em] font-bold ${
                    active ? 'text-[#E5A93B]' : 'text-[#B84A24]'
                  }`}
                >
                  {space.code}
                </span>
                <p className="font-display text-base font-semibold mt-1 leading-snug">
                  {space.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Feature Venue Visual Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FFFDF9] p-4 sm:p-7 rounded-[32px] border border-[#DFD1BE] shadow-xl">
          <div className="lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#1E1510]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.image}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0.35, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full object-cover img-vibrant rotate-180-lr"
              />
            </AnimatePresence>
            <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#1E1510]/85 border border-[#E5A93B]/45 text-[11px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
              Space {current.code} · {current.tagline}
            </span>
          </div>

          <div className="lg:col-span-5 px-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
              >
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#B84A24] font-bold">
                  {current.tagline}
                </span>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1E1510] leading-tight">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#4E3D31] leading-relaxed">
                  {current.description}
                </p>
                <div className="mt-6 pt-5 border-t border-[#EDE0CE] text-xs font-medium text-[#1F5F4A]">
                  Venue Detail: {current.detail}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
