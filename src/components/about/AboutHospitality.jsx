import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SPACES = [
  {
    num: '01',
    title: 'Sculpted Travertine Niches',
    note: 'Hand-carved backlit alcoves casting warm amber shadows.',
    image: '/images/rangrezza-dining-real.jpg',
  },
  {
    num: '02',
    title: 'Intimate Lounge',
    note: 'Plush velvet seating framed by curved bamboo canopies.',
    image: '/images/rangrezza-pods-2.jpg',
  },
  {
    num: '03',
    title: 'Ambient Evenings',
    note: 'Soft golden lighting tuned for unhurried conversation.',
    image: '/images/rangrezza-lounge-1.jpg',
  },
];

export default function AboutHospitality() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hosp-arch-img', {
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-12 md:py-16 bg-[#163A2E] text-[#FAF5EC] overflow-hidden"
    >
      {/* Subtle Architectural Radial Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(229,169,59,0.14),transparent_68%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-xs uppercase tracking-[0.32em] text-[#E5A93B] font-semibold">
            Section 03 · The Art of Hospitality
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl mt-3 leading-[1.05]">
            Spaces Crafted for{' '}
            <span className="italic text-[#E5A93B] font-normal">Unhurried Warmth</span>
          </h2>
        </motion.div>

        {/* Unique Sculptural Archway + Diagonal Floating Cascade */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Grand Architectural Archway Frame */}
          <motion.div
            initial={{ clipPath: 'inset(18% 0% 0% 0% round 999px 999px 24px 24px)', opacity: 0 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 999px 999px 24px 24px)', opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] rounded-t-full rounded-b-3xl overflow-hidden border-2 border-[#E5A93B]/35 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
              <img
                src="/images/rangrezza-dining-real.jpg"
                alt="Rangrezza Grand Dining Room"
                className="hosp-arch-img w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/85 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-8 right-8">
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B]">
                  The Grand Dining Room
                </span>
                <p className="font-display text-2xl sm:text-3xl text-[#FAF5EC] mt-1">
                  Warmth in Every Detail
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Diagonal Staggered Floating Frames */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            {SPACES.map((space, idx) => (
              <motion.div
                key={space.num}
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -30, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ marginLeft: idx === 1 ? '2rem' : idx === 2 ? '4rem' : '0px' }}
                className="group relative flex items-center gap-5 p-4 rounded-2xl bg-[#FAF5EC]/8 hover:bg-[#FAF5EC]/14 border border-[#E5A93B]/20 hover:border-[#E5A93B]/55 backdrop-blur-md transition-all duration-300 shadow-xl max-w-lg"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 border border-[#E5A93B]/25">
                  <img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#E5A93B] font-semibold">
                    {space.num} · Architecture
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl text-[#FAF5EC] mt-0.5 group-hover:text-[#E5A93B] transition-colors">
                    {space.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FAF5EC]/75 mt-1 leading-relaxed">
                    {space.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
