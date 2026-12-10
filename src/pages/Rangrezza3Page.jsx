import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Calendar, MapPin, Phone, Sparkles } from 'lucide-react';
import DiningPodsShowcase from '../components/DiningPodsShowcase';
import SignatureDishesSection from '../components/SignatureDishesSection';
import ReservationSection from '../components/ReservationSection';
import MagneticButton from '../components/motion/MagneticButton';
import PageMeta from '../components/PageMeta';
import { BRAND_INFO } from '../data/restaurantData';

const POD_HERO_FRAMES = [
  {
    code: '01',
    src: '/images/rangrezza-pods-2.jpg',
    label: 'Sunlit Bamboo Hall',
    meta: '4–8 Guests · Curved Timber Pods',
    alt: 'Curved timber lattice and dining pods at Rangrezza 3.0',
  },
  {
    code: '02',
    src: '/images/rangrezza-lounge-1.jpg',
    label: 'Private Couple Alcoves',
    meta: '2 Guests · Corner Booths',
    alt: 'Intimate wooden dining alcove for private lunches and dinners',
  },
  {
    code: '03',
    src: '/images/gal-interiors-4.jpg',
    label: 'Round Family Bays',
    meta: '2–8 Guests · Family Pods',
    alt: 'Curved wooden family dining bays at Rangrezza 3.0',
  },
];

const MARQUEE_TAGS = [
  'Sculptural Bamboo Dining Pods',
  'Intimate Acoustic Privacy',
  'Sunlit Travertine Arches',
  '2–8 Guests Per Pod',
  'Arbit 30 · Medical College Road',
  'Open Daily 11:30 AM – 11:30 PM',
];

export default function Rangrezza3Page() {
  const navigate = useNavigate();
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedDiningSpace, setSelectedDiningSpace] = useState('');

  const activeFrame = POD_HERO_FRAMES[activeFrameIdx];

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveFrameIdx((prev) => (prev + 1) % POD_HERO_FRAMES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const scrollToShowcase = () => {
    const el = document.getElementById('pods-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FFFDF9] text-[#1E1510] overflow-x-clip">
      <PageMeta
        title="Dining Pods — Rangrezza 3.0 | Arbit 30, Gorakhpur"
        description="Step inside sculptural curved bamboo dining pods framed by backlit travertine walls at Rangrezza 3.0, 2nd Floor, Arbit 30, Medical College Road, Gorakhpur."
        canonicalPath="/dining-pods"
      />
      {/* 1. Full-Bleed Bright Widescreen HD Dining Pods Hero */}
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative min-h-screen w-full overflow-hidden bg-[#FFF6E8] pt-24 sm:pt-28 pb-0 flex flex-col justify-between"
      >
        {/* Full-Bleed Tack-Sharp 1920px HD Background (Vibrant & Bright) */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeFrame.src}
              src={activeFrame.src}
              alt={activeFrame.alt}
              decoding="sync"
              fetchPriority="high"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.5 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>

        {/* Vertically Centered Frosted-Ivory Card + 3-Space Thumbnail Rail */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-14 my-auto py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left: Luminous Frosted-Ivory Editorial Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-[28px] bg-[#FFFDF8]/90 backdrop-blur-xl border border-white/90 p-6 sm:p-8 shadow-[0_24px_60px_rgba(60,28,12,0.18)] space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF0E6] border border-[#F2C6AA] text-[10px] uppercase tracking-[0.22em] text-[#C84B24] font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Rangrezza 3.0 · Arbit 30
              </span>

              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F6B52] hover:underline"
              >
                <Phone className="w-3.5 h-3.5" />
                {BRAND_INFO.phone}
              </a>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-semibold leading-[1.0] text-[#1E1510]">
              Sculptural{' '}
              <span className="italic font-normal text-[#C84B24]">Dining</span>{' '}
              <span className="text-[#1F6B52]">Pods</span>
            </h1>

            <p className="text-sm sm:text-base text-[#4E3D31] leading-relaxed max-w-xl">
              Cozy curved wooden seats made for quiet couple dinners, happy family meals, and comfortable group gatherings in Gorakhpur.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton
                onClick={() => navigate('/contact#reservation')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C84B24] via-[#D96B27] to-[#E5A93B] hover:brightness-105 text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold shadow-lg transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve a Dining Pod</span>
              </MagneticButton>

              <button
                type="button"
                onClick={scrollToShowcase}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#1E1510] hover:text-white text-[#1E1510] border border-[#E2D2BD] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold shadow-sm transition-colors cursor-pointer"
              >
                <span>Explore All 7 Pods</span>
                <ArrowDown className="w-4 h-4 text-[#C84B24]" />
              </button>
            </div>
          </motion.div>

          {/* Right: 3-Space Glass Thumbnail Switcher */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {POD_HERO_FRAMES.map((item, idx) => {
              const isActive = idx === activeFrameIdx;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setActiveFrameIdx(idx)}
                  className={`relative overflow-hidden rounded-2xl p-2.5 backdrop-blur-xl border flex items-center gap-3.5 text-left transition-all cursor-pointer shadow-lg ${
                    isActive
                      ? 'bg-[#FFFDF8] border-[#C84B24] shadow-xl'
                      : 'bg-[#FFFDF8]/84 border-white/80 hover:bg-[#FFFDF8]'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    decoding="sync"
                    className="w-20 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[9px] uppercase tracking-[0.2em] text-[#C84B24] font-bold">
                      {item.code} · {item.meta}
                    </span>
                    <span className="block font-display text-base font-semibold text-[#1E1510] truncate">
                      {item.label}
                    </span>
                  </div>
                  <MapPin className="w-4 h-4 text-[#1F6B52] shrink-0 mr-1" />

                  {isActive && (
                    <motion.span
                      key={`pod-prog-${activeFrameIdx}-${isPaused ? 'p' : 'l'}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 0.35 : 1 }}
                      transition={{ duration: isPaused ? 0.2 : 5.2, ease: 'linear' }}
                      style={{ transformOrigin: 'left' }}
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#C84B24] via-[#E5A93B] to-[#1F6B52]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Continuous Horizontal Typographic Marquee */}
        <div className="relative z-10 w-full border-t border-[#E5D6C3] bg-[#FFF8EE]/95 py-3 overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-8 w-max text-[11px] uppercase tracking-[0.26em] text-[#3B261B] font-semibold"
          >
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
              <React.Fragment key={`${tag}-${idx}`}>
                <span>{tag}</span>
                <span className="text-[#C84B24]">◆</span>
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </section>

      <div id="pods-showcase">
        <DiningPodsShowcase onSelectSpace={setSelectedDiningSpace} />
      </div>
      <SignatureDishesSection />
      <ReservationSection tightTop preselectedSpace={selectedDiningSpace} />
    </div>
  );
}
