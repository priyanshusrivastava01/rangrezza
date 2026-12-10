import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  {
    year: '2018',
    title: 'The First Flame',
    location: 'Civil Lines, Gorakhpur',
    caption: 'A warm neighborhood dining room born from a passion for honest Indian flavors.',
    image: '/images/rangrezza-story-main.jpg',
  },
  {
    year: '2020',
    title: 'Craft & Community',
    location: 'Janta Fridge & Heritage Kitchen',
    caption: 'Expanding our culinary craft while nourishing the community with dignity.',
    image: '/images/bright-feast.jpg',
  },
  {
    year: '2022',
    title: 'Architectural Dining',
    location: 'Backlit Travertine & Bamboo',
    caption: 'Reimagining Indian hospitality with sculptural spaces and unhurried elegance.',
    image: '/images/rangrezza-dining-real.jpg',
  },
  {
    year: '2024',
    title: 'Rangrezza 3.0',
    location: 'Medical College Road',
    caption: 'Private Dining Pods, Ruhani Rooftop, and Neurons Restrobar under one roof.',
    image: '/images/rangrezza-pods-2.jpg',
  },
  {
    year: 'Present',
    title: 'A Living Legacy',
    location: 'Signature Fine Dining',
    caption: 'Celebrating 400+ guest banquets, artisanal menus, and timeless memories.',
    image: '/images/rangrezza-dining-real.jpg',
  },
];

export default function AboutJourney() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'center center',
              scrub: 0.8,
            },
          }
        );
      }

      gsap.utils.toArray('.journey-float-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: i % 2 === 0 ? 40 : -40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = MILESTONES[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="relative py-12 md:py-16 bg-[#FAF5EC] text-[#1B120E] overflow-hidden"
    >
      {/* Subtle Traditional Indian Lattice + Paper Grain */}
      <div className="absolute inset-0 bg-jaipur-lattice opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-grain-light pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Top-to-Bottom Header Reveal */}
        <motion.div
          initial={{ opacity: 0, y: -32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#C95B2B] font-semibold">
              Section 01 · Our Journey
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl mt-3 leading-[1.05]">
              Seven Years of{' '}
              <span className="italic text-[#163A2E] font-normal">Culinary Evolution</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-[#1B120E]/70 leading-relaxed">
            Select a chapter to trace how a single dining room blossomed into Gorakhpur’s signature
            luxury destination.
          </p>
        </motion.div>

        {/* Interactive Timeline Bar with GSAP Connecting Line */}
        <div className="relative mb-14">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[1px] bg-[#1B120E]/15 -translate-y-1/2" />
          <div
            ref={lineRef}
            className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C95B2B] via-[#E5A93B] to-[#163A2E] -translate-y-1/2 origin-left"
          />

          <div className="relative z-10 flex flex-wrap md:flex-nowrap items-center justify-between gap-3">
            {MILESTONES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.year}
                  onClick={() => setActiveIdx(idx)}
                  className={`group relative px-5 py-3 rounded-full transition-all duration-300 cursor-pointer flex items-center gap-2.5 ${
                    isActive
                      ? 'bg-[#163A2E] text-[#FAF5EC] shadow-xl scale-105'
                      : 'bg-[#FAF5EC] text-[#1B120E]/75 border border-[#1B120E]/15 hover:border-[#C95B2B]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full transition-colors ${
                      isActive ? 'bg-[#E5A93B]' : 'bg-[#C95B2B]/40 group-hover:bg-[#C95B2B]'
                    }`}
                  />
                  <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
                    {item.year}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage: Floating Photograph + Minimal Storytelling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 journey-float-card">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-[#1B120E]/10 bg-[#1B120E]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#FAF5EC]">
                <span className="text-xs uppercase tracking-[0.25em] text-[#E5A93B]">
                  {current.location}
                </span>
                <span className="font-display text-3xl sm:text-4xl opacity-90">{current.year}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 journey-float-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.year}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="p-8 sm:p-10 rounded-3xl bg-white/75 backdrop-blur-md border border-[#1B120E]/10 shadow-lg"
              >
                <span className="inline-block text-xs uppercase tracking-[0.28em] text-[#C95B2B] font-semibold mb-3">
                  Chapter · {current.year}
                </span>
                <h3 className="font-display text-3xl sm:text-4xl text-[#1B120E] mb-4">
                  {current.title}
                </h3>
                <p className="text-[#1B120E]/75 text-base sm:text-lg leading-relaxed mb-6">
                  {current.caption}
                </p>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#163A2E] font-semibold">
                  <span className="w-8 h-[1px] bg-[#163A2E]" />
                  <span>{current.location}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
