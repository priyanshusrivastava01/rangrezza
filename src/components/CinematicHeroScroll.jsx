import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { BRAND_INFO, SIGNATURE_DISHES } from '../data/restaurantData';
import { EASE_PREMIUM } from '../data/motionConfig';

const dish = SIGNATURE_DISHES[0];
const scenes = [
  {
    n: '01',
    label: 'THE PLACE',
    a: 'Gorakhpur,',
    b: 'gathers here.',
    copy: 'Redefining dining in Gorakhpur since 2018.',
    img: '/images/rangrezza-pods-2.jpg',
    alt: 'Sculptural wooden dining pods inside Rangrezza 3.0 in Gorakhpur',
  },
  {
    n: '02',
    label: 'THE KITCHEN',
    a: 'Copper handi.',
    b: 'Dum biryani.',
    copy: dish.description,
    img: dish.image,
    alt: `${dish.name} served in a copper handi`,
  },
  {
    n: '03',
    label: 'THE OCCASION',
    a: 'Make room',
    b: 'for a story.',
    copy: 'From intimate dining to grand celebrations, bring your next gathering to Rangrezza.',
    img: '/images/rangrezza-banquet-real.jpg',
    alt: 'Rangrezza dining hall with tables prepared for a celebration',
  },
];

function SceneCopy({ scene, onReserve, showActions = false }) {
  return (
    <div className="max-w-[1500px]">
      <p className="mb-4 sm:mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#F4C95D] sm:text-xs">
        <span>RANGREZZA 3.0</span>
        <span className="h-px w-10 bg-[#F4C95D]/70" />
        <span>
          {scene.n} / 03 · {scene.label}
        </span>
      </p>
      <h1 className="max-w-[14ch] font-display text-[clamp(2.85rem,10.5vw,9.5rem)] font-semibold uppercase leading-[0.86] tracking-[-0.05em]">
        <span className="block">{scene.a}</span>
        <span className="mt-1 block italic font-normal text-[#F4C95D]">{scene.b}</span>
      </h1>
      <p className="mt-4 sm:mt-6 max-w-2xl text-sm leading-6 text-white/90 sm:text-base sm:leading-7 md:text-lg">
        {scene.copy}
      </p>
      {showActions && (
        <div className="mt-6 sm:mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onReserve}
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#E5A93B] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-[#1B100B] transition-colors hover:bg-[#F4C95D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
          >
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Reserve a table
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
          <Link
            to="/menu"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/55 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93B]"
          >
            Explore menu <ArrowRight className="h-4 w-4 text-[#F4C95D]" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}

function MobileScrollScene({ scene, index, onReserve }) {
  const articleRef = useRef(null);
  const inView = useInView(articleRef, { once: true, amount: 0.05 });
  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ['start end', 'end start'],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.0, 1.1]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const copyY = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -18]);
  const barScale = useTransform(scrollYProgress, [0.1, 0.85], [0.08, 1]);

  return (
    <article
      ref={articleRef}
      className="relative isolate flex min-h-[82svh] items-end overflow-hidden px-5 pb-12 pt-28 border-b border-white/10"
    >
      <motion.div
        style={{ scale: imgScale, y: imgY }}
        initial={index === 0 ? false : { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.7 }}
        animate={
          index === 0 || inView
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            : { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.7 }
        }
        transition={{ duration: 0.7, ease: EASE_PREMIUM }}
        className="absolute inset-[-6%] -z-20 will-change-transform"
      >
        <img
          src={scene.img}
          alt={scene.alt}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#170A07]/95 via-[#170A07]/45 to-[#170A07]/25"
      />

      <motion.div style={{ y: copyY }} className="w-full will-change-transform">
        <SceneCopy scene={scene} showActions={index === 0} onReserve={onReserve} />

        {index === 0 && (
          <div className="mt-6 border-t border-white/20 pt-3.5">
            <a
              href={BRAND_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] text-white/85 hover:text-white"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F4C95D]" aria-hidden="true" />
              <span>{BRAND_INFO.locations[0].address}</span>
            </a>
          </div>
        )}
      </motion.div>

      {/* Scroll-linked chapter progress bar */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
        <motion.div style={{ scaleX: barScale }} className="h-full origin-left bg-[#F4C95D]" />
      </div>
    </article>
  );
}

export default function CinematicHeroScroll({ onOpenReservation }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = v < 0.34 ? 0 : v < 0.68 ? 1 : 2;
    setActive((old) => (old === next ? old : next));
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.23]);
  const imageY = useTransform(scrollYProgress, [0, 1], [16, -60]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const goTo = (index) => {
    const node = ref.current;
    if (!node) return;
    const travel = node.offsetHeight - window.innerHeight;
    const top = node.getBoundingClientRect().top + window.scrollY + (travel * index) / 2;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  // Reduced motion: static readable vertical sequence
  if (reduced) {
    return (
      <section id="hero" className="bg-[#1B100B] text-white">
        {scenes.map((scene, i) => (
          <article
            key={scene.n}
            className="relative isolate flex min-h-[85svh] items-end overflow-hidden px-5 pb-12 pt-28 sm:px-10 md:px-16"
          >
            <img
              src={scene.img}
              alt={scene.alt}
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-[#170A07]/95 via-[#170A07]/45 to-[#170A07]/25"
            />
            <SceneCopy scene={scene} showActions={i === 0} onReserve={() => onOpenReservation?.()} />
          </article>
        ))}
      </section>
    );
  }

  // Mobile (< 768px): normal browser scrolling with noticeable scroll-triggered motion per chapter
  if (!isDesktop) {
    return (
      <section id="hero" className="bg-[#170A07] text-white">
        {scenes.map((scene, i) => (
          <MobileScrollScene
            key={scene.n}
            scene={scene}
            index={i}
            onReserve={() => onOpenReservation?.()}
          />
        ))}
      </section>
    );
  }

  // Desktop (>= 768px): sticky scroll-linked 3-chapter story
  return (
    <section ref={ref} id="hero" className="relative h-[300svh] bg-[#170A07] text-white">
      <div className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden">
        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="absolute inset-[-5%] will-change-transform"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={scenes[active].img}
              src={scenes[active].img}
              alt={scenes[active].alt}
              fetchPriority={active === 0 ? 'high' : 'auto'}
              decoding="async"
              initial={{ clipPath: 'inset(0% 0% 0% 100%)', scale: 1.08, opacity: 0.6 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
              exit={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 }}
              transition={{ duration: 0.85, ease: EASE_PREMIUM }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </AnimatePresence>
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#170A07]/95 via-[#170A07]/35 to-[#170A07]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#170A07]/50 via-transparent to-[#170A07]/10"
        />

        <motion.div
          style={{ y: copyY }}
          className="absolute inset-x-0 bottom-0 z-10 mx-auto px-5 pb-10 pt-28 sm:px-10 sm:pb-12 md:px-16 lg:px-20"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={scenes[active].n}
              initial={{ clipPath: 'inset(100% 0% 0% 0%)', y: 38, opacity: 0.25 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1 }}
              exit={{ clipPath: 'inset(0% 0% 100% 0%)', y: -28, opacity: 0 }}
              transition={{ duration: 0.62, ease: EASE_PREMIUM }}
            >
              <SceneCopy scene={scenes[active]} showActions onReserve={() => onOpenReservation?.()} />
            </motion.div>
          </AnimatePresence>
          <div className="mt-7 flex flex-col gap-3 border-t border-white/25 pt-4 sm:mt-9 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={BRAND_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] text-white/80 hover:text-white sm:text-xs"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#F4C95D]" aria-hidden="true" />
              {BRAND_INFO.locations[0].address}
            </a>
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-white/65 sm:inline">
              Scroll to move through the story
            </span>
          </div>
        </motion.div>

        <nav
          aria-label="Homepage story chapters"
          className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-4 sm:flex md:right-8"
        >
          {scenes.map((scene, i) => (
            <button
              key={scene.n}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${scene.label}`}
              aria-current={active === i ? 'step' : undefined}
              className="group flex items-center gap-2 text-white/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93B] cursor-pointer"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  active === i ? 'w-9 bg-[#F4C95D]' : 'w-2 bg-white/55 group-hover:bg-white'
                }`}
              />
              <span className="sr-only">
                {scene.n} {scene.label}
              </span>
            </button>
          ))}
        </nav>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-30 h-1 bg-white/15">
          <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-[#F4C95D]" />
        </div>
        {active === 0 && (
          <div
            aria-hidden="true"
            className="absolute bottom-16 right-6 z-20 hidden items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white/70 md:flex"
          >
            Scroll <ArrowDown className="h-3.5 w-3.5 text-[#F4C95D]" />
          </div>
        )}
      </div>
    </section>
  );
}

