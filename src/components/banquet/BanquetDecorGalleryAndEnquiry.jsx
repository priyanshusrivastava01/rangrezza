import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Mail,
  MapPin,
  Maximize2,
  Pause,
  Phone,
  Play,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import MagneticButton from '../motion/MagneticButton';
import SequentialText from '../motion/SequentialText';
import { BRAND_INFO } from '../../data/restaurantData';
import { BanquetWordReveal } from './BanquetMotionPrimitives';
import RestaurantVibeBackground from '../RestaurantVibeBackground';
import {
  BANQUET_EVENTS,
  BANQUET_GALLERY_ITEMS,
  DECOR_HIGHLIGHTS,
  HALL_MOTION_REEL,
  WHY_CHOOSE_BANQUET,
} from './banquetData';

const GALLERY_CATEGORIES = [
  'All',
  'Wedding',
  'Engagement',
  'Birthday',
  'Stage Decoration',
  'Interior',
  'Seating Arrangements',
  'Family Celebrations',
  'Corporate Events',
];

const GUEST_RANGE_OPTIONS = [
  'Up to 75 Guests',
  '75–150 Guests',
  '150–300 Guests',
  'Grand Reception (Confirm Capacity)',
];

export function DecorExperienceSection() {
  const [idx, setIdx] = useState(0);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const current = DECOR_HIGHLIGHTS[idx];

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-[#140D0A] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              05 · Visual Atmosphere &amp; Details
            </span>
            <BanquetWordReveal
              as="h2"
              text="Every Detail Makes Your Celebration Special."
              stagger={0.055}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white"
            />
          </div>
          <SequentialText
            as="p"
            text="Explore the golden chandeliers, stage framing, welcoming floral entrance, and seating layouts visible inside Rangrezza."
            className="text-sm sm:text-base text-[#EEDCC8]/85 max-w-md leading-relaxed"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {DECOR_HIGHLIGHTS.map((item, i) => {
            const active = i === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIdx(i)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#E5A93B] border-[#E5A93B] text-[#140D0A]'
                    : 'bg-white/[0.06] border-white/15 text-[#EEDCC8] hover:border-[#E5A93B]'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        <div className="relative rounded-[32px] overflow-hidden border border-[#E5A93B]/35 bg-[#1B0B0F] shadow-2xl min-h-[380px] sm:min-h-[470px] flex items-end">
          <motion.div style={{ y: bgY }} className="pointer-events-none absolute -inset-6">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.image}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0.35, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.75 }}
                className="w-full h-full object-cover img-vibrant"
              />
            </AnimatePresence>
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140D0A] via-[#140D0A]/35 to-transparent" />

          <div className="relative z-10 w-full p-6 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold block mb-2">
                Venue Detail
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                {current.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed">
                {current.caption}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setIdx((prev) => (prev - 1 + DECOR_HIGHLIGHTS.length) % DECOR_HIGHLIGHTS.length)
                }
                aria-label="Previous decor highlight"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#140D0A] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setIdx((prev) => (prev + 1) % DECOR_HIGHLIGHTS.length)}
                aria-label="Next decor highlight"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#140D0A] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseBanquetSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510] border-b border-[#E5D6C3]">
      <RestaurantVibeBackground variant="royal" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="max-w-3xl mb-12">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
            06 · Venue Strengths
          </span>
          <BanquetWordReveal
            as="h2"
            text="Why Choose Rangrezza Banquet Hall?"
            stagger={0.055}
            className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_BANQUET.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              whileHover={{ y: -6 }}
              className="group bg-[#FFFDF9] rounded-[28px] overflow-hidden border border-[#DFD1BE] shadow-lg flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2A0C14]/90 text-[#E5A93B] text-[10px] font-bold tracking-[0.2em]">
                  {item.code}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-[#1E1510] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#5C493C] leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BanquetMasonryGallerySection() {
  const [filter, setFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [reelIdx, setReelIdx] = useState(0);
  const [playingReel, setPlayingReel] = useState(true);

  useEffect(() => {
    if (!playingReel) return undefined;
    const t = setInterval(() => {
      setReelIdx((prev) => (prev + 1) % HALL_MOTION_REEL.length);
    }, 3400);
    return () => clearInterval(t);
  }, [playingReel]);

  const items =
    filter === 'All'
      ? BANQUET_GALLERY_ITEMS
      : BANQUET_GALLERY_ITEMS.filter((i) => i.category === filter);

  const openPhoto = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section className="py-16 md:py-24 bg-[#160A0D] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              07 · Photo &amp; Visual Experience
            </span>
            <BanquetWordReveal
              as="h2"
              text="Inside Rangrezza Celebrations"
              stagger={0.055}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white"
            />
          </div>

          <SequentialText
            as="p"
            text="Switch categories below to inspect venue interiors, seating layouts, stages, and celebration settings, or preview the Animated Hall Tour reel."
            className="text-sm text-[#EEDCC8]/85 max-w-md"
          />
        </div>

        {/* Choreographed Motion-Picture Hall Sequence Reel */}
        <div className="mb-12 rounded-[32px] overflow-hidden border border-[#E5A93B]/30 bg-[#230C12] p-4 sm:p-6 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
              <Film className="w-4 h-4" />
              <span>Hall Transformation Motion Tour · {HALL_MOTION_REEL[reelIdx].step}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlayingReel((p) => !p)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#160A0D] text-xs font-semibold transition-colors cursor-pointer"
              >
                {playingReel ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{playingReel ? 'Pause Tour' : 'Play Tour'}</span>
              </button>
            </div>
          </div>

          <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden bg-black">
            <AnimatePresence mode="sync">
              <motion.img
                key={HALL_MOTION_REEL[reelIdx].src}
                src={HALL_MOTION_REEL[reelIdx].src}
                alt={HALL_MOTION_REEL[reelIdx].step}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
                className="absolute inset-0 w-full h-full object-cover img-vibrant"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-2">
              {HALL_MOTION_REEL.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setReelIdx(idx)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                    idx === reelIdx ? 'bg-[#E5A93B] text-[#160A0D]' : 'bg-black/55 text-white'
                  }`}
                >
                  {s.step}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#E5A93B] border-[#E5A93B] text-[#160A0D]'
                    : 'bg-white/[0.06] border-white/15 text-[#EEDCC8] hover:border-[#E5A93B]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Masonry Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[220px] sm:auto-rows-[250px]"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className={`group relative rounded-2xl overflow-hidden border border-[#E5A93B]/25 hover:border-[#E5A93B] bg-[#240B12] text-left cursor-pointer ${
                  filter === 'All' ? item.span : 'md:col-span-2 md:row-span-1'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${
                    idx % 2 === 0 ? '' : 'rotate-180-lr-delayed'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4 text-[#E5A93B]" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold block">
                    {item.category}
                  </span>
                  <p className="font-display text-lg text-white font-medium truncate">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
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
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#E5A93B] hover:text-[#160A0D] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-black">
                <img
                  src={openPhoto.image}
                  alt={openPhoto.title}
                  className="w-full max-h-[72vh] object-contain mx-auto img-vibrant"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                    {openPhoto.category}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {openPhoto.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EEDCC8]/85 mt-1">{openPhoto.caption}</p>
                </div>

                {items.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((prev) => (prev - 1 + items.length) % items.length)
                      }
                      aria-label="Previous image"
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#160A0D] text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((prev) => (prev + 1) % items.length)}
                      aria-label="Next image"
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#160A0D] text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function BanquetLocationSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510] border-b border-[#E5D6C3]">
      <RestaurantVibeBackground variant="royal" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Address, Directions & Contact Details */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-5 bg-[#FFFDF9] p-7 sm:p-9 rounded-[28px] border border-[#DFD1BE] shadow-lg flex flex-col justify-between"
        >
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
              08 · Visit Civil Lines Venue
            </span>
            <BanquetWordReveal
              as="h2"
              text="Location & Visit Information"
              stagger={0.055}
              className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#1E1510]"
            />
            <SequentialText
              as="p"
              text="Easy to locate right in the heart of Civil Lines, Gorakhpur so family elders and guests arrive without confusion."
              cursorClassName="bg-[#8E1C35]"
              className="mt-3 text-sm text-[#5C493C] leading-relaxed"
            />

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAF6EE] border border-[#EDE0CE]">
                <MapPin className="w-5 h-5 text-[#8E1C35] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B84A24] font-bold">
                    Rangrezza Banquet Hall
                  </span>
                  <p className="font-semibold text-[#1E1510] mt-0.5 leading-snug">
                    {BRAND_INFO.locations[1].address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAF6EE] border border-[#EDE0CE]">
                <Phone className="w-5 h-5 text-[#8E1C35] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B84A24] font-bold">
                    Booking Desk Phone
                  </span>
                  <a
                    href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                    className="font-semibold text-[#1E1510] hover:text-[#8E1C35] block mt-0.5"
                  >
                    {BRAND_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAF6EE] border border-[#EDE0CE]">
                <Mail className="w-5 h-5 text-[#8E1C35] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B84A24] font-bold">
                    Email Enquiry
                  </span>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="font-semibold text-[#1E1510] hover:text-[#8E1C35] block mt-0.5"
                  >
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#EDE0CE]">
            <a
              href="https://maps.google.com/?q=Above+Tata+Westside+Civil+Lines+Gorakhpur"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#2A0C14] hover:bg-[#8E1C35] text-white px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              <span>Get Civil Lines Directions</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#E5A93B]" />
            </a>
          </div>
        </motion.div>

        {/* Map Canvas */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7 bg-[#FFFDF9] p-3 rounded-[28px] border border-[#DFD1BE] shadow-lg flex flex-col"
        >
          <div className="relative flex-1 min-h-[340px] rounded-[20px] overflow-hidden border border-[#EDE0CE]">
            <iframe
              title="Rangrezza Banquet Hall Civil Lines Gorakhpur Map"
              src="https://www.google.com/maps?q=Civil+Lines+Gorakhpur+Uttar+Pradesh+273001&output=embed"
              className="w-full h-full min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="px-4 py-3 text-xs text-[#5C493C]">
            Located directly above Tata Westside in Civil Lines, Gorakhpur – 273001. Flagship Dining Pods &amp; Rooftop at Arbit 30, Medical College Road.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export function BanquetEnquirySection({ preselectedEvent = BANQUET_EVENTS[0].title }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    eventType: preselectedEvent,
    bookingDate: '',
    guests: GUEST_RANGE_OPTIONS[1],
    requirements: '',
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
      className="py-16 md:py-24 bg-[#F4ECE0] text-[#1E1510]"
    >
      <RestaurantVibeBackground variant="concierge" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[32px] overflow-hidden border border-[#DFD1BE] bg-[#FFFDF9] shadow-2xl">
          {/* Left Luxury Consultation Panel */}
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
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
                  09 · Event Enquiry
                </span>
                <BanquetWordReveal
                  as="h2"
                  text="Let's Plan Your Perfect Celebration."
                  stagger={0.055}
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight"
                />
                <p className="mt-3 text-sm text-[#EEDCC8]/85 leading-relaxed">
                  Submitting an enquiry shares your event details with our team so we can check date
                  availability and discuss arrangements with you directly.
                </p>
              </div>

              <div className="pt-5 border-t border-white/15 space-y-2 text-xs text-[#EEDCC8]/90">
                <p>{BRAND_INFO.locations[1].address}</p>
                <p>Tel: {BRAND_INFO.phone}</p>
                <p>Email: {BRAND_INFO.email}</p>
              </div>
            </div>
          </div>

          {/* Right Complete 7-Field Celebration Enquiry Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 md:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#1F5F4A]" />
                <h3 className="font-display text-3xl font-semibold text-[#1E1510]">
                  Celebration Enquiry Submitted
                </h3>
                <p className="text-sm text-[#5C493C] max-w-md leading-relaxed">
                  Thank you, <strong className="text-[#1E1510]">{form.fullName}</strong>. We have
                  received your enquiry for <strong>{form.eventType}</strong> (
                  <strong>{form.guests}</strong>) on <strong>{form.bookingDate}</strong>. Submission
                  does not confirm a booking — our coordinator will contact you on{' '}
                  <strong>{form.mobile}</strong> to check availability and finalize arrangements.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-2.5 rounded-full border border-[#8E1C35] text-xs uppercase tracking-[0.2em] font-semibold text-[#8E1C35] hover:bg-[#8E1C35] hover:text-white transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="banquet-name"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Full Name *
                    </label>
                    <input
                      id="banquet-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="banquet-email"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Email
                    </label>
                    <input
                      id="banquet-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="banquet-mobile"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="banquet-mobile"
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="banquet-date"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Booking Date *
                    </label>
                    <input
                      id="banquet-date"
                      type="date"
                      required
                      value={form.bookingDate}
                      onChange={(e) => setForm({ ...form, bookingDate: e.target.value })}
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="banquet-event"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Event Type
                    </label>
                    <select
                      id="banquet-event"
                      value={form.eventType}
                      onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-3.5 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    >
                      {BANQUET_EVENTS.map((ev) => (
                        <option key={ev.code} value={ev.title}>
                          {ev.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="banquet-guests"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="banquet-guests"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-3.5 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    >
                      {GUEST_RANGE_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="banquet-req"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                  >
                    Your Requirements
                  </label>
                  <textarea
                    id="banquet-req"
                    rows={3}
                    value={form.requirements}
                    onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                    placeholder="Share preferred seating setup, meal preferences, ceremony details, or questions..."
                    className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full py-4 bg-[#8E1C35] hover:bg-[#6E1428] text-white rounded-full text-xs uppercase tracking-[0.24em] font-bold flex items-center justify-center gap-2.5 shadow-xl transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#E5A93B]" />
                  <span>Submit Enquiry</span>
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BanquetFinalBanner({ onEnquireClick }) {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[#120A07] text-white text-center">
      <motion.img
        src="/images/banquet-entrance.jpg"
        alt="Rangrezza Banquet Hall Reception Entrance"
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35 img-vibrant"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120A07] via-[#1B0D10]/70 to-[#120A07]/90"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-100%', '220%'] }}
        transition={{ duration: 6, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5A93B]/15 to-transparent -skew-x-12"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          Rangrezza Luxury Banquet Hall
        </span>

        <BanquetWordReveal
          as="h2"
          text="Your Special Moments Deserve A Special Place."
          stagger={0.055}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-tight"
        />

        <BanquetWordReveal
          as="p"
          text="Let Rangrezza become a part of the memories you will cherish forever."
          delay={0.35}
          stagger={0.028}
          className="mt-5 text-base sm:text-lg text-[#EEDCC8]/95 max-w-2xl mx-auto leading-relaxed"
        />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              document.getElementById('explore-venue')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
          >
            <span>Explore Venue</span>
            <ArrowRight className="w-4 h-4 text-[#E5A93B]" />
          </button>

          <MagneticButton
            onClick={onEnquireClick}
            className="inline-flex items-center gap-2 bg-[#E5A93B] hover:bg-[#D4972A] text-[#120A07] px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-xl transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Enquire Now</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
