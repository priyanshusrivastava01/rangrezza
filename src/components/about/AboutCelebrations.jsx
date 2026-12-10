import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CELEBRATION_SPACES = [
  {
    id: 'pods',
    tag: 'Intimate Luxury · 2–8 Guests',
    title: 'Sculpted Dining Pods',
    desc: 'Private, cocooned bamboo-and-travertine pods designed for milestone dinners and quiet celebrations.',
    image: '/images/rangrezza-pods-2.jpg',
  },
  {
    id: 'banquet',
    tag: 'Bespoke Gatherings · 400+ Guests',
    title: 'The Royal Banquet',
    desc: 'Grand chandeliered halls with custom multi-cuisine menus and effortless hospitality.',
    image: '/images/rangrezza-dining-real.jpg',
  },
  {
    id: 'rooftop',
    tag: 'Under the Stars · Open Air',
    title: 'Ruhani Rooftop',
    desc: 'Warm lantern-lit evenings above the city skyline with curated mocktails and live grills.',
    image: '/images/bright-rooftop.jpg',
  },
];

export default function AboutCelebrations() {
  const [activeId, setActiveId] = useState('pods');

  return (
    <section className="relative py-12 md:py-16 bg-[#1B120E] text-[#FAF5EC] overflow-hidden">
      {/* Warm Burnt Orange & Saffron Ambient Glow */}
      <div className="absolute -top-32 right-1/4 w-[480px] h-[480px] rounded-full bg-[#C95B2B]/14 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-1/4 w-[480px] h-[480px] rounded-full bg-[#E5A93B]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-[#E5A93B] font-semibold">
              Section 05 · Designed for Celebrations
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl mt-3 leading-[1.05]">
              Private Pods &{' '}
              <span className="italic text-[#E5A93B] font-normal">Grand Banquets</span>
            </h2>
          </motion.div>

          {/* Rotating Circular Design Element */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="hidden sm:flex w-28 h-28 rounded-full border border-dashed border-[#E5A93B]/55 items-center justify-center shrink-0"
          >
            <div className="w-20 h-20 rounded-full border border-[#C95B2B]/45 flex items-center justify-center text-center">
              <span className="text-[9px] uppercase tracking-[0.22em] text-[#E5A93B] font-semibold leading-tight px-2">
                400+ Guests
              </span>
            </div>
          </motion.div>
        </div>

        {/* Interactive 3D Expanding Accordion Showcase */}
        <div
          style={{ perspective: '1400px' }}
          className="flex flex-col lg:flex-row gap-5 h-auto lg:h-[540px]"
        >
          {CELEBRATION_SPACES.map((space, idx) => {
            const isActive = activeId === space.id;
            const tiltAngle = isActive ? 0 : idx === 0 ? 6 : idx === 2 ? -6 : 3;
            return (
              <motion.div
                key={space.id}
                layout
                onClick={() => setActiveId(space.id)}
                onMouseEnter={() => setActiveId(space.id)}
                animate={{
                  rotateY: tiltAngle,
                  scale: isActive ? 1 : 0.97,
                }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className={`relative rounded-3xl overflow-hidden cursor-pointer border transition-shadow duration-500 ${
                  isActive
                    ? 'lg:flex-[2.8] min-h-[340px] border-[#E5A93B]/70 shadow-[0_30px_80px_rgba(0,0,0,0.7)]'
                    : 'lg:flex-[1] min-h-[200px] border-white/20 opacity-85 hover:opacity-100 shadow-xl'
                }`}
              >
                <img
                  src={space.image}
                  alt={space.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/95 via-[#1B120E]/30 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-semibold">
                    {space.tag}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#FAF5EC] mt-1">
                    {space.title}
                  </h3>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="text-xs sm:text-sm text-[#FAF5EC]/80 mt-2 max-w-md leading-relaxed"
                    >
                      {space.desc}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
