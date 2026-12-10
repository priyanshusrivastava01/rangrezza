import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crown,
  ExternalLink,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Send,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import RestaurantVibeBackground from '../RestaurantVibeBackground';
import MagneticButton from '../motion/MagneticButton';
import SequentialText from '../motion/SequentialText';
import { BanquetWordReveal } from './BanquetMotionPrimitives';
import { BRAND_INFO } from '../../data/restaurantData';
import {
  BANQUET_EVENTS,
  BANQUET_GALLERY_ITEMS,
  BOOKING_STEPS,
  DECOR_HIGHLIGHTS,
  EVENT_CATEGORIES_FILTER,
  VENUE_SPACES,
} from './banquetData';

/* --------------------------------------------------------------------------
   01 · DISCOVER RANGREZZA BANQUET & EXPLORE SPACES
   Combines Venue Welcome, Capacity (Up To 500 Guests) & 5 Interactive Hall Spaces
   -------------------------------------------------------------------------- */
export function BanquetSpacesOverviewSection() {
  const [spaceIdx, setSpaceIdx] = useState(0);
  const current = VENUE_SPACES[spaceIdx] || VENUE_SPACES[0];

  return (
    <section
      id="discover-banquet"
      className="relative py-14 md:py-20 bg-[#FAF6EE] text-[#1E1510] border-b border-[#E5D6C3] overflow-hidden"
    >
      <RestaurantVibeBackground variant="heritage" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Welcome, Capacity & Interactive 5-Space Selector */}
          <div id="explore-venue" className="lg:col-span-6 space-y-5">
            <span className="inline-block text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
              01 · Welcome &amp; Hall Spaces
            </span>

            <BanquetWordReveal
              as="h2"
              text="Discover Rangrezza – Your Celebration Destination."
              stagger={0.045}
              className="font-display text-3xl sm:text-5xl font-semibold text-[#1E1510] leading-[1.08]"
            />

            <SequentialText
              as="p"
              text="An air-conditioned indoor celebration sanctuary in Gorakhpur built for weddings, engagements, receptions, milestones, and corporate gatherings — uniting chandelier ceilings, stage framing, and seated dining under one roof."
              cursorClassName="bg-[#8E1C35]"
              className="text-sm sm:text-base text-[#4E3D31] leading-relaxed"
            />

            {/* Key Capacity & Comfort Highlights */}
            <div className="grid grid-cols-2 gap-3.5 pt-1">
              <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#DFD1BE] shadow-sm">
                <div className="flex items-center gap-2 text-[#8E1C35] font-bold text-[10px] uppercase tracking-[0.2em]">
                  <Users className="w-3.5 h-3.5" />
                  <span>Hall Capacity</span>
                </div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#1E1510] mt-1">
                  Flexible Seating
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#2A0C14] text-white shadow-md">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold block">
                  Indoor Comfort
                </span>
                <p className="font-display text-xl sm:text-2xl font-medium text-white mt-1 leading-snug">
                  All-Season Elegance
                </p>
              </div>
            </div>

            {/* Interactive 5-Area Selector Pills */}
            <div className="pt-2">
              <span className="block text-[10px] uppercase tracking-[0.24em] text-[#B84A24] font-bold mb-2.5">
                Explore Each Area Inside The Hall
              </span>
              <div className="flex flex-wrap gap-2">
                {VENUE_SPACES.map((sp, idx) => {
                  const active = idx === spaceIdx;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => setSpaceIdx(idx)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#2A0C14] border-[#2A0C14] text-[#E5A93B] shadow-md'
                          : 'bg-[#FFFDF9] border-[#DFD1BE] text-[#3B2C22] hover:border-[#8E1C35]'
                      }`}
                    >
                      {sp.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Area Summary Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#DFD1BE] shadow-sm space-y-2"
              >
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#8E1C35] font-bold block">
                  {current.tagline}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#1E1510]">
                  {current.name}
                </h3>
                <p className="text-sm text-[#5C493C] leading-relaxed">{current.summary}</p>
                {current.highlights?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {current.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 rounded-full bg-[#FAF6EE] border border-[#DFD1BE] text-[11px] font-medium text-[#3B2C22]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Arched Architectural Photo Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="bg-[#FFFDF9] p-3 sm:p-4 rounded-t-[200px] rounded-b-[28px] border border-[#DFD1BE] shadow-2xl max-w-lg mx-auto">
              <div className="relative aspect-[4/4.3] rounded-t-[186px] rounded-b-[20px] overflow-hidden bg-[#190A0E]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.name}
                    initial={{ opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover img-vibrant"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold block">
                    Area 0{spaceIdx + 1} of 0{VENUE_SPACES.length}
                  </span>
                  <p className="font-display text-xl font-medium">{current.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   02 · EVENTS YOU CAN CELEBRATE HERE
   13 Bespoke Celebration Cards paired with Dark Burgundy Spotlight
   -------------------------------------------------------------------------- */
export function BanquetCelebrationsSection({ onPlanEvent }) {
  const [groupFilter, setGroupFilter] = useState('All 13 Occasions');
  const [selectedCode, setSelectedCode] = useState(BANQUET_EVENTS[0].code);
  const spotlightRef = useRef(null);

  const visibleEvents =
    groupFilter === 'All 13 Occasions'
      ? BANQUET_EVENTS
      : BANQUET_EVENTS.filter((e) => e.group === groupFilter);

  const spotlight =
    visibleEvents.find((e) => e.code === selectedCode) || visibleEvents[0] || BANQUET_EVENTS[0];

  const currentIdx = Math.max(
    0,
    visibleEvents.findIndex((e) => e.code === spotlight.code)
  );

  const stepSpotlight = (dir) => {
    if (!visibleEvents.length) return;
    const nextIdx = (currentIdx + dir + visibleEvents.length) % visibleEvents.length;
    setSelectedCode(visibleEvents[nextIdx].code);
  };

  return (
    <section className="relative py-14 md:py-20 bg-[#190A0E] text-white overflow-hidden">
      <RestaurantVibeBackground variant="royal" dark />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              02 · Every Milestone Under One Roof
            </span>
            <BanquetWordReveal
              as="h2"
              text="Which Events Can You Celebrate Here?"
              stagger={0.045}
              className="mt-2.5 font-display text-3xl sm:text-5xl font-semibold text-white"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {EVENT_CATEGORIES_FILTER.map((cat) => {
              const active = groupFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setGroupFilter(cat);
                    const nextList =
                      cat === 'All 13 Occasions'
                        ? BANQUET_EVENTS
                        : BANQUET_EVENTS.filter((e) => e.group === cat);
                    if (nextList[0]) setSelectedCode(nextList[0].code);
                  }}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#E5A93B] border-[#E5A93B] text-[#190A0E]'
                      : 'bg-white/[0.06] border-white/15 text-[#EEDCC8] hover:border-[#E5A93B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Spotlight + Compact 2-Column Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div
            ref={spotlightRef}
            className="scroll-mt-24 lg:col-span-7 rounded-[28px] overflow-hidden border border-[#E5A93B]/35 bg-[#240D13] shadow-2xl flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={spotlight.image}
                  src={spotlight.image}
                  alt={spotlight.title}
                  initial={{ opacity: 0.4, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.45 }}
                  className="w-full h-full object-cover img-vibrant"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240D13] via-[#240D13]/20 to-transparent" />
              <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#190A0E]/85 border border-[#E5A93B]/45 text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                Event {spotlight.code} · {spotlight.group}
              </span>

              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepSpotlight(-1)}
                  aria-label="Previous event"
                  className="w-9 h-9 rounded-full bg-[#190A0E]/80 hover:bg-[#E5A93B] hover:text-[#190A0E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSpotlight(1)}
                  aria-label="Next event"
                  className="w-9 h-9 rounded-full bg-[#190A0E]/80 hover:bg-[#E5A93B] hover:text-[#190A0E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={spotlight.code}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#E5A93B] font-semibold">
                    <Crown className="w-3.5 h-3.5" />
                    {spotlight.highlight}
                  </span>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
                    {spotlight.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed">
                    {spotlight.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onPlanEvent(spotlight.title)}
                  className="inline-flex items-center gap-2 bg-[#E5A93B] hover:bg-[#D4972A] text-[#190A0E] px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Enquire For {spotlight.title}</span>
                </button>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#EEDCC8]/70 font-semibold">
                  {currentIdx + 1} / {visibleEvents.length} Celebrations
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5 content-start">
            {visibleEvents.map((ev) => {
              const isSelected = ev.code === spotlight.code;
              return (
                <button
                  key={ev.code}
                  type="button"
                  onMouseEnter={() => setSelectedCode(ev.code)}
                  onClick={() => {
                    setSelectedCode(ev.code);
                    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                      spotlightRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className={`group text-left p-2.5 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFFDF9] border-[#E5A93B] text-[#1E1510] shadow-xl'
                      : 'bg-white/[0.06] border-white/15 text-white hover:border-[#E5A93B]/60'
                  }`}
                >
                  <img
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    className="w-14 h-14 rounded-xl object-cover img-vibrant shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span
                      className={`block text-[10px] font-bold tracking-[0.18em] ${
                        isSelected ? 'text-[#8E1C35]' : 'text-[#E5A93B]'
                      }`}
                    >
                      {ev.code}
                    </span>
                    <span className="block font-display text-base font-semibold leading-tight truncate">
                      {ev.title}
                    </span>
                    <span
                      className={`block text-[11px] truncate mt-0.5 ${
                        isSelected ? 'text-[#5C493C]' : 'text-[#EEDCC8]/70'
                      }`}
                    >
                      {ev.group}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      isSelected ? 'text-[#8E1C35]' : 'text-[#E5A93B]/70'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   03 · DECOR, ATMOSPHERE & VISUAL HALL GALLERY
   Interactive Decor Spotlight + Lightbox Gallery Strip
   -------------------------------------------------------------------------- */
const GALLERY_CATS = ['All', 'Wedding', 'Interior', 'Engagement', 'Seating Arrangements', 'Corporate Events'];

export function BanquetDecorGallerySection() {
  const [filter, setFilter] = useState('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const items =
    filter === 'All'
      ? BANQUET_GALLERY_ITEMS
      : BANQUET_GALLERY_ITEMS.filter((i) => i.category === filter);

  const safeIdx = activeIdx < items.length ? activeIdx : 0;
  const activeItem = items[safeIdx] || DECOR_HIGHLIGHTS[0];
  const openPhoto = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section className="relative py-14 md:py-20 bg-[#F4ECE0] text-[#1E1510] border-b border-[#DFD1BE] overflow-hidden">
      <RestaurantVibeBackground variant="chronicles" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
              03 · Decor, Lighting &amp; Gallery
            </span>
            <BanquetWordReveal
              as="h2"
              text="Inside Rangrezza Celebrations"
              stagger={0.045}
              className="mt-2.5 font-display text-3xl sm:text-5xl font-semibold text-[#1E1510]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_CATS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setActiveIdx(0);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#2A0C14] border-[#2A0C14] text-[#E5A93B]'
                      : 'bg-[#FFFDF9] border-[#DFD1BE] text-[#4E3D31] hover:border-[#8E1C35]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Gallery Feature Banner */}
        {activeItem && (
          <div className="rounded-[28px] overflow-hidden border border-[#DFD1BE] bg-[#190A0E] text-white shadow-2xl mb-5">
            <div className="relative aspect-[16/8] sm:aspect-[21/9] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.image}
                  src={activeItem.image}
                  alt={activeItem.title}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover img-vibrant"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190A0E] via-[#190A0E]/25 to-transparent" />

              <button
                type="button"
                onClick={() => setLightboxIdx(safeIdx)}
                aria-label="Open full-screen photo"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/65 hover:bg-[#E5A93B] hover:text-[#190A0E] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold block">
                    {activeItem.category || 'Banquet Atmosphere'}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#EEDCC8]/90 max-w-xl">
                    {activeItem.caption}
                  </p>
                </div>

                {items.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveIdx((p) => (p - 1 + items.length) % items.length)}
                      aria-label="Previous photo"
                      className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#E5A93B] hover:text-[#190A0E] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIdx((p) => (p + 1) % items.length)}
                      aria-label="Next photo"
                      className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#E5A93B] hover:text-[#190A0E] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Uniform 4-Column Thumbnail Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {items.map((item, idx) => {
            const selected = idx === safeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => (selected ? setLightboxIdx(idx) : setActiveIdx(idx))}
                className={`group relative rounded-2xl overflow-hidden border text-left transition-all cursor-pointer aspect-[4/3] ${
                  selected
                    ? 'border-[#8E1C35] ring-2 ring-[#8E1C35]/50 shadow-xl'
                    : 'border-[#DFD1BE] bg-[#FFFDF9] opacity-85 hover:opacity-100'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover img-vibrant transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold block">
                    {item.category}
                  </span>
                  <p className="font-display text-xs sm:text-sm text-white font-medium truncate">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {openPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#160A0D] border border-[#E5A93B]/40 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#E5A93B] hover:text-[#160A0D] text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={openPhoto.image}
                alt={openPhoto.title}
                className="w-full max-h-[72vh] object-contain bg-black mx-auto img-vibrant"
              />
              <div className="p-5 text-white flex items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                    {openPhoto.category}
                  </span>
                  <h3 className="font-display text-2xl font-semibold">{openPhoto.title}</h3>
                  <p className="text-xs sm:text-sm text-[#EEDCC8]/85 mt-1">{openPhoto.caption}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* --------------------------------------------------------------------------
   04 · BOOKING STEPS, LOCATION & EVENT ENQUIRY
   Closing Concierge Chapter
   -------------------------------------------------------------------------- */
export function BanquetBookingAndEnquirySection({ preselectedEvent = 'Marriage & Wedding' }) {
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    eventType: preselectedEvent,
    guests: '150–300 Guests',
    bookingDate: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedEvent) {
      setForm((prev) => ({ ...prev, eventType: preselectedEvent }));
      setSubmitted(false);
    }
  }, [preselectedEvent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.mobile.trim() || !form.bookingDate) return;
    setSubmitted(true);
  };

  return (
    <section
      id="banquet-enquiry"
      className="relative py-14 md:py-20 bg-[#140D0A] text-[#FAF5EB] overflow-hidden"
    >
      <RestaurantVibeBackground variant="concierge" dark />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 space-y-12">
        {/* Top: 4-Step Booking Process Strip */}
        <div>
          <div className="max-w-2xl mb-7">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              04 · Booking Process &amp; Enquiry
            </span>
            <BanquetWordReveal
              as="h2"
              text="Plan Your Celebration Effortlessly"
              stagger={0.045}
              className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {BOOKING_STEPS.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl bg-white/[0.06] border border-white/15 p-4 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-[0.22em] text-[#E5A93B]">
                    {st.step}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {st.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#EEDCC8]/80 leading-relaxed">{st.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Concierge Card + Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[32px] overflow-hidden border border-[#E5A93B]/35 bg-[#FFFDF9] text-[#1E1510] shadow-2xl">
          <div className="lg:col-span-5 bg-[#240B11] text-[#FAF5EB] flex flex-col justify-between">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src="/images/banquet-stage.jpg"
                alt="Plan your celebration at Rangrezza Banquet Hall"
                className="w-full h-full object-cover img-vibrant"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240B11] via-transparent to-transparent" />
            </div>

            <div className="p-7 sm:p-9 space-y-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Direct Event Concierge</span>
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-white">
                  Rangrezza Banquet Hall
                </h3>
                <p className="mt-2 text-sm text-[#EEDCC8]/85 leading-relaxed">
                  Visit our Civil Lines venue or speak directly with our banquet team for availability, seating plans, and menu customization.
                </p>
              </div>

              <div className="space-y-3 text-xs sm:text-sm pt-4 border-t border-white/15">
                <a
                  href={BRAND_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 text-[#EEDCC8] hover:text-[#E5A93B] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                  <span className="inline-flex items-center gap-1">
                    {BRAND_INFO.locations[1]?.address || BRAND_INFO.locations[0].address}
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </span>
                </a>
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 text-[#E5A93B] font-semibold hover:underline"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{BRAND_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center gap-2.5 text-[#EEDCC8] hover:text-white"
                >
                  <Mail className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#1F5F4A] mx-auto" />
                <h3 className="font-display text-3xl font-semibold text-[#1E1510]">
                  Thank You, {form.fullName}
                </h3>
                <p className="text-sm text-[#5C493C] max-w-md mx-auto">
                  Your banquet enquiry for <strong>{form.eventType}</strong> on{' '}
                  <strong>{form.bookingDate}</strong> has been received. Our concierge will call{' '}
                  {form.mobile} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase tracking-[0.2em] font-bold text-[#8E1C35] underline cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="banquet-story-name" className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="banquet-story-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>
                  <div>
                    <label htmlFor="banquet-story-mobile" className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="banquet-story-mobile"
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 ..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="banquet-story-occasion" className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                      Occasion
                    </label>
                    <select
                      id="banquet-story-occasion"
                      value={form.eventType}
                      onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#8E1C35]"
                    >
                      {BANQUET_EVENTS.map((ev) => (
                        <option key={ev.code} value={ev.title}>
                          {ev.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="banquet-story-guests" className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                      Expected Guests
                    </label>
                    <select
                      id="banquet-story-guests"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#8E1C35]"
                    >
                      <option>Intimate Gathering (50–150 Guests)</option>
                      <option>Mid-Size Celebration (150–300 Guests)</option>
                      <option>Grand Reception (Confirm Capacity With Team)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="banquet-story-date" className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      id="banquet-story-date"
                      type="date"
                      required
                      value={form.bookingDate}
                      onChange={(e) => setForm({ ...form, bookingDate: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="banquet-story-details" className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                    Celebration Details
                  </label>
                  <textarea
                    id="banquet-story-details"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about stage decor, catering preferences, or timings..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#8E1C35]"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#8E1C35] hover:bg-[#701428] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-lg transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Banquet Availability</span>
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
