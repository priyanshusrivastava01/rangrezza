import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import { EASE_PREMIUM, MOTION_SLOW, VIEWPORT_ONCE } from '../data/motionConfig';

const STORY_SCENES = [
  {
    number: '01',
    eyebrow: 'Architecture & Ambience',
    title: 'Sculpted Timber Pods',
    description:
      'Step inside curved bamboo dining pods and backlit travertine niches crafted for unhurried conversations and celebratory dinners at Arbit 30.',
    src: '/images/rangrezza-story-inset.jpg',
    alt: 'Rangrezza 3.0 curved bamboo dining pods in Gorakhpur',
    revealInitial: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 },
    reverse: false,
  },
  {
    number: '02',
    eyebrow: 'Kitchen & Fire',
    title: 'Copper-Handi Awadhi Craft',
    description:
      'Slow-sealed dum biryanis, live-fire charcoal kebabs, and saffron-kissed reductions prepared fresh for every table since 2018.',
    src: '/images/rangrezza-story-main.jpg',
    alt: 'Rangrezza signature Indian main course and copper handi dishes',
    revealInitial: { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.05 },
    reverse: true,
  },
  {
    number: '03',
    eyebrow: 'Gatherings & Heritage',
    title: 'Sunlit & Banquet Celebrations',
    description:
      'From intimate family lunches in our sunlit sanctuary to grand weddings and milestone receptions, warmth anchors every table.',
    src: '/images/rangrezza-banquet-real.jpg',
    alt: 'Rangrezza dining hall with tables prepared for guests',
    revealInitial: { clipPath: 'inset(12% 10% 12% 10%)', scale: 1.04 },
    reverse: false,
  },
];

function StorySceneRow({ scene, prefersReducedMotion, isDesktop }) {
  const rowRef = useRef(null);
  const inView = useInView(rowRef, { once: true, amount: 0.08 });
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });
  const enableDepth = isDesktop && !prefersReducedMotion;
  const imgY = useTransform(scrollYProgress, [0, 1], enableDepth ? [-18, 18] : [0, 0]);

  return (
    <article
      ref={rowRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Large Editorial Photograph with Distinct Reveal Mask */}
      <div
        className={`lg:col-span-7 ${scene.reverse ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <div className="bg-[#FFFDF9] p-2.5 sm:p-3 rounded-[28px] border border-[#DFD1BE] shadow-md overflow-hidden">
          <motion.div
            initial={prefersReducedMotion ? false : scene.revealInitial}
            animate={
              prefersReducedMotion || inView
                ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                : scene.revealInitial
            }
            transition={{ duration: MOTION_SLOW * 1.15, ease: EASE_PREMIUM }}
            className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#EFE4D4]"
          >
            <motion.img
              style={{ y: imgY }}
              src={scene.src}
              alt={scene.alt}
              loading="lazy"
              className="w-full h-[108%] -mt-[4%] object-cover img-vibrant will-change-transform"
            />
          </motion.div>
        </div>
      </div>

      {/* Editorial Copy & Chapter Marker */}
      <div
        className={`lg:col-span-5 ${scene.reverse ? 'lg:order-1' : 'lg:order-2'} space-y-4`}
      >
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl sm:text-3xl font-semibold text-[#B84A24]">
            {scene.number}
          </span>
          <span className="h-px w-10 bg-[#D4C3AE]" aria-hidden="true" />
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#1F5F4A] font-semibold">
            {scene.eyebrow}
          </span>
        </div>

        <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#1E1510] leading-tight">
          {scene.title}
        </h3>

        <p className="text-base leading-[1.75] text-[#4E3D31] max-w-md">
          {scene.description}
        </p>
      </div>
    </article>
  );
}

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F6EFE4] text-[#1E1510] py-14 md:py-20 border-b border-[#E3D5C3]"
    >
      <RestaurantVibeBackground variant="heritage" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        {/* Editorial Chapter Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DFCCB4]"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] uppercase tracking-[0.3em] text-[#B84A24] font-semibold">
              Chapter I · Since 2018
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.04] text-[#1E1510]">
              Born in Gorakhpur,{' '}
              <span className="italic font-normal text-[#1F5F4A]">Crafted for Celebration</span>
            </h2>
            <p className="mt-4 text-base md:text-lg leading-[1.75] text-[#4E3D31]">
              Opened in 2018 by Founder Supriya Dwivedi, Rangrezza evolved into Rangrezza 3.0 —
              uniting sculptural timber dining pods, copper-handi dum biryanis, live-fire
              tandoors, and a sunlit open-air terrace.
            </p>
          </div>

          <div className="inline-flex items-center gap-3.5 bg-[#FFFDF9] px-5 py-3 rounded-full border border-[#DFD1BE] shadow-sm self-start lg:self-end shrink-0">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[#B84A24] shrink-0 bg-[#FFFDF9]">
              <img
                src="/images/E.png"
                alt="Supriya Dwivedi — Founder of Rangrezza"
                className="w-full h-full object-cover origin-[50%_47%] scale-[1.2] img-vibrant"
              />
            </div>
            <div className="text-left">
              <p className="font-display text-base font-bold text-[#1E1510] leading-none">
                Supriya Dwivedi
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#B84A24] font-semibold mt-1">
                Founder · @supriya_rangrezza
              </p>
            </div>
          </div>
        </motion.div>

        {/* 3-Scene Alternating Editorial Story Sequence */}
        <div className="mt-12 space-y-14 md:space-y-20">
          {STORY_SCENES.map((scene) => (
            <StorySceneRow
              key={scene.number}
              scene={scene}
              prefersReducedMotion={prefersReducedMotion}
              isDesktop={isDesktop}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
