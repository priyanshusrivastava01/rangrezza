import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import FallingVegetablesCanvas from './FallingVegetablesCanvas';
import RestaurantVibeBackground from '../RestaurantVibeBackground';

const SPOTLIGHT_DISHES = [
  {
    num: '01 / 04',
    eyebrow: 'Signature Collection',
    title: 'Copper Handi',
    highlight: 'Dum Biryani',
    desc: 'Aged basmati layered with saffron-steeped chicken, caramelized shallots & whole spices.',
    price: '₹495',
    tag: 'Slow-Sealed Copper',
    image: '/images/dish-biryani.jpg',
  },
  {
    num: '02 / 04',
    eyebrow: 'Charcoal Kitchen',
    title: 'Tandoori Paneer',
    highlight: 'ke Sholay',
    desc: 'Artisanal cottage cheese stuffed with aged cheddar, kissed by live charcoal & mint.',
    price: '₹425',
    tag: 'Live Charcoal',
    image: '/images/dish-tandoor.jpg',
  },
  {
    num: '03 / 04',
    eyebrow: 'House Classic',
    title: 'Velvet Murgh',
    highlight: 'Makhani',
    desc: 'Char-grilled chicken folded into heirloom tomato & cultured butter reduction.',
    price: '₹540',
    tag: '24-Hr Simmer',
    image: '/images/dish-butter-chicken.jpg',
  },
  {
    num: '04 / 04',
    eyebrow: 'Royal Dessert',
    title: 'Kesari Jalebi',
    highlight: '& Rabri',
    desc: 'Crisp saffron-infused spirals served warm over slow-thickened cardamom rabri.',
    price: '₹295',
    tag: 'Damascus Rose',
    image: '/images/dish-jalebi.jpg',
  },
];

const POCKET_VEG = [
  { id: 'v1', label: 'Biryani', src: '/images/dish-biryani.jpg', angle: -68, dist: 175 },
  { id: 'v2', label: 'Tandoor', src: '/images/dish-tandoor.jpg', angle: -42, dist: 200 },
  { id: 'v3', label: 'Jalebi', src: '/images/dish-jalebi.jpg', angle: -14, dist: 215 },
  { id: 'v4', label: 'Pizza', src: '/images/rangrezza-pizza-real.jpg', angle: 14, dist: 215 },
  { id: 'v5', label: 'Kebab', src: '/images/rangrezza-kebab-real.jpg', angle: 42, dist: 200 },
  { id: 'v6', label: 'Mocktail', src: '/images/gal-mocktails.jpg', angle: 68, dist: 175 },
];

export default function CulinaryPocketShowcase() {
  const pocketRef = useRef(null);
  const vegRefs = useRef([]);
  const [burstCount, setBurstCount] = useState(0);
  const [spotIdx, setSpotIdx] = useState(0);
  const [cardWidth, setCardWidth] = useState(540);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const shouldPause = isPaused || isTabHidden || prefersReducedMotion;

  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const el = pocketRef.current;
    if (!el) return;

    const updateSize = () => {
      if (pocketRef.current) {
        setCardWidth(pocketRef.current.clientWidth);
      }
    };

    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateSize);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (shouldPause) return undefined;
    const timer = setInterval(() => {
      setSpotIdx((i) => (i + 1) % SPOTLIGHT_DISHES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [shouldPause]);

  const spot = SPOTLIGHT_DISHES[spotIdx];

  useEffect(() => {
    const isCompact = cardWidth < 460;
    const spreadScale = isCompact ? 0.84 : 1;
    const radiusScale = isCompact ? Math.max(0.62, Math.min(0.8, (cardWidth - 86) / 315)) : 1;
    const maxX = Math.max(84, cardWidth / 2 - (isCompact ? 38 : 54));
    const maxY = isCompact ? 156 : 215;

    const ctx = gsap.context(() => {
      vegRefs.current.forEach((el, idx) => {
        if (!el) return;
        const item = POCKET_VEG[idx];
        const rad = (item.angle * spreadScale * Math.PI) / 180;
        const dist = item.dist * radiusScale;
        const tx = Math.max(-maxX, Math.min(maxX, Math.sin(rad) * dist));
        const ty = -Math.min(maxY, Math.cos(rad) * dist);
        const rot = idx % 2 === 0 ? 8 : -8;

        if (prefersReducedMotion) {
          gsap.set(el, { x: tx, y: ty, scale: 1, opacity: 1, rotation: rot });
          return;
        }

        gsap.fromTo(
          el,
          { x: 0, y: 14, scale: 0.75, opacity: 0, rotation: 0 },
          {
            x: tx,
            y: ty,
            scale: 1,
            opacity: 1,
            rotation: rot,
            duration: 0.65,
            delay: idx * 0.05,
            ease: 'power3.out',
          }
        );
      });
    }, pocketRef);

    return () => {
      vegRefs.current.forEach((el) => {
        if (el) gsap.killTweensOf(el);
      });
      ctx.revert();
    };
  }, [burstCount, cardWidth, prefersReducedMotion]);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      className="relative overflow-hidden bg-gradient-to-br from-[#0F2B23] via-[#13362C] to-[#0A1E18] text-[#FFF8EE] py-12 md:py-16"
    >
      <RestaurantVibeBackground variant="seva" dark />
      <FallingVegetablesCanvas count={14} />

      <div className="relative z-20 max-w-[1360px] mx-auto px-6 md:px-14">
        {/* Emerald Luxury Spotlight Stage (Reference Style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-16 mb-16 border-b border-white/15">
          {/* Left Editorial Serif */}
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#E5A93B] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              {spot.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.02]">
              {spot.title} <br />
              <span className="italic font-normal text-[#E5A93B]">{spot.highlight}</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#D8E5DF] leading-relaxed max-w-sm">
              {spot.desc}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-mono tracking-widest text-[#E5A93B]">{spot.num}</span>
              <button
                type="button"
                aria-label="Previous dish"
                onClick={() => setSpotIdx((i) => (i - 1 + SPOTLIGHT_DISHES.length) % SPOTLIGHT_DISHES.length)}
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-[#E5A93B] hover:text-[#0F2B23] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next dish"
                onClick={() => setSpotIdx((i) => (i + 1) % SPOTLIGHT_DISHES.length)}
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-[#E5A93B] hover:text-[#0F2B23] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Spotlighted Dish */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[290px] sm:max-w-[352px] rounded-[32px] p-2.5 bg-white/10 backdrop-blur-md border border-[#E5A93B]/45 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#1E1510]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={spot.image}
                    src={spot.image}
                    alt={`${spot.title} ${spot.highlight}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover img-vibrant"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Minimalist Price & Tag */}
          <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-start lg:items-end justify-between gap-4">
            <div className="lg:text-right">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#E5A93B] font-bold">
                Crafted Fresh
              </span>
              <p className="font-display text-3xl font-bold text-white mt-1">{spot.tag}</p>
            </div>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs uppercase tracking-[0.2em] text-[#EEDCC8]">
              {spot.tag}
            </span>
          </div>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-12">
          <h3 className="font-display text-3xl sm:text-4xl font-semibold">
            From <span className="text-[#E5A93B]">Chef’s Pocket</span> to Your Plate
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Vegetables Arcing & Bursting Out of a Velvet Pocket */}
          <div
            ref={pocketRef}
            onClick={() => setBurstCount((c) => c + 1)}
            className="relative h-[390px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/15 bg-[#190B0E] flex flex-col items-center justify-end pb-8 sm:pb-10 cursor-pointer shadow-2xl"
          >
            {/* Warm Spotlight Cone */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 w-[260px] sm:w-[320px] h-[250px] sm:h-[280px] bg-gradient-to-t from-[#E5A93B]/35 via-[#E5A93B]/10 to-transparent blur-xl"
              style={{ clipPath: 'polygon(25% 100%, 75% 100%, 100% 0%, 0% 0%)' }}
            />

            {/* Arcing Vegetables */}
            <div className="relative z-20 flex items-center justify-center mb-2">
              {POCKET_VEG.map((v, idx) => (
                <div
                  key={v.id}
                  ref={(el) => {
                    vegRefs.current[idx] = el;
                  }}
                  className="absolute w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white p-1 shadow-xl border-2 border-[#E5A93B]/60 overflow-hidden"
                >
                  <img
                    src={v.src}
                    alt={v.label}
                    className="w-full h-full object-cover rounded-lg sm:rounded-xl img-vibrant"
                  />
                </div>
              ))}
            </div>

            {/* Velvet Culinary Pocket */}
            <div className="relative z-30 w-44 h-28 sm:w-52 sm:h-32 rounded-b-3xl rounded-t-lg bg-gradient-to-b from-[#9E1F14] to-[#6B100A] border-2 border-[#E5A93B]/60 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center px-3 text-center">
              <div className="w-full h-3 bg-[#E5A93B]/25 border-b border-[#E5A93B]/40 absolute top-0 left-0" />
              <span className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#FFF8EE]">
                RANGREZZA
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#E5A93B] mt-1">
                Click to Burst Freshness
              </span>
            </div>
          </div>

          {/* Card 2: Spotlight Dish with Falling Vegetables Above */}
          <div className="relative h-[390px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/15 bg-[#160E0A] flex items-center justify-center px-4 shadow-2xl">
            <FallingVegetablesCanvas count={12} />

            {/* Radial Spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,169,59,0.22)_0%,transparent_65%)]"
            />

            <div className="relative z-20 w-full max-w-[260px] sm:max-w-[288px] bg-white/10 backdrop-blur-md p-2.5 rounded-3xl border border-[#E5A93B]/40 shadow-2xl">
              <img
                src="/images/dish-biryani.jpg"
                alt="Rangrezza Special Dum Biryani"
                className="w-full aspect-[4/3] object-cover rounded-2xl img-vibrant"
              />
              <div className="pt-2.5 pb-1 px-2 flex items-center justify-between">
                <span className="font-display text-base font-semibold text-white">
                  Dum Biryani
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold">
                  Freshly Garnished
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
