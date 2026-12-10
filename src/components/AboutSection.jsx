import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import SequentialText from './motion/SequentialText';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import { DURATION_REVEAL, EASE_EDITORIAL, VIEWPORT_ONCE } from '../data/motionConfig';

const STORY_CARDS = [
  {
    src: '/images/rangrezza-story-main.jpg',
    alt: 'Rangrezza signature Indian main course',
    label: 'Culinary Artistry',
  },
  {
    src: '/images/rangrezza-story-inset.jpg',
    alt: 'Rangrezza 3.0 curved bamboo dining pods',
    label: '3.0 Dining Pods',
  },
  {
    src: '/images/rangrezza-art-dining.jpg',
    alt: 'Rangrezza sunlit dining room',
    label: 'Sunlit Sanctuary',
  },
  {
    src: '/images/rangrezza-banquet-real.jpg',
    alt: 'Rangrezza Grand Banquet Hall',
    label: 'Grand Celebrations',
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const enableParallax = isDesktop && !prefersReducedMotion;
  const yEven = useTransform(scrollYProgress, [0, 1], enableParallax ? [14, -14] : [0, 0]);
  const yOdd = useTransform(scrollYProgress, [0, 1], enableParallax ? [-10, 10] : [0, 0]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[#F6EFE4] text-[#1E1510] py-12 md:py-16 border-b border-[#E3D5C3]"
    >
      <RestaurantVibeBackground variant="heritage" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block text-[11px] uppercase tracking-[0.3em] text-[#B84A24] font-semibold">
            Chapter I · Since 2018
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.04] text-[#1E1510]">
            Born in Gorakhpur,{' '}
            <span className="italic font-normal text-[#1F5F4A]">Crafted for Celebration</span>
          </h2>
          <SequentialText
            as="p"
            text="Opened in 2018 by Founder Supriya Dwivedi, Rangrezza evolved into Rangrezza 3.0 — uniting sculptural timber dining pods, copper-handi dum biryanis, live-fire tandoors, and a sunlit open-air terrace."
            cursorClassName="bg-[#B84A24]"
            className="mt-5 text-base md:text-lg leading-[1.75] text-[#4E3D31]"
          />

          <div className="mt-6 inline-flex items-center gap-3.5 bg-[#FFFDF9] px-5 py-2.5 rounded-full border border-[#DFD1BE] shadow-sm">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[#B84A24] shrink-0 bg-[#FFFDF9]">
              <img
                src="/images/E.png"
                alt="Supriya Dwivedi - Founder of Rangrezza"
                className="w-full h-full object-cover origin-[50%_47%] scale-[1.2] img-vibrant"
              />
            </div>
            <div className="text-left">
              <p className="font-display text-base font-bold text-[#1E1510] leading-none">
                Supriya Dwivedi
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#B84A24] font-semibold mt-1">
                Founder &amp; Restaurateur · @supriya_rangrezza
              </p>
            </div>
          </div>
        </div>

        {/* Clean Framed 4-Column Architectural Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STORY_CARDS.map((card, idx) => (
            <motion.div
              key={card.label}
              style={{ y: idx % 2 === 0 ? yEven : yOdd }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION_REVEAL, delay: idx * 0.07, ease: EASE_EDITORIAL }}
              className="group relative bg-[#FFFDF9] p-2 rounded-2xl shadow-sm border border-[#DFD1BE]"
            >
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { clipPath: idx % 2 === 0 ? 'inset(14% 0% 0% 0%)' : 'inset(0% 0% 14% 0%)' }
                }
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: DURATION_REVEAL, delay: idx * 0.07, ease: EASE_EDITORIAL }}
                className="aspect-[3/4] overflow-hidden rounded-xl bg-[#EFE4D4]"
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className="w-full h-full object-cover img-vibrant transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </motion.div>
              <div className="pt-3 pb-1 px-2 text-center">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#1F5F4A] font-semibold">
                  {card.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-[#DFCCB4] grid grid-cols-3 gap-6 max-w-2xl mx-auto text-center">
          {[
            { val: '2018', label: 'Established', color: 'text-[#B84A24]' },
            { val: '04', label: 'Dining Worlds', color: 'text-[#1F5F4A]' },
            { val: '80+', label: 'Signature Dishes', color: 'text-[#1E1510]' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className={`font-display text-3xl sm:text-4xl font-semibold ${stat.color}`}>{stat.val}</p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C4636] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
