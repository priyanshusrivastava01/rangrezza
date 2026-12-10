import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, Globe, Instagram } from 'lucide-react';
import SequentialText from './motion/SequentialText';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import { EASE_PREMIUM, MOTION_SLOW, VIEWPORT_ONCE } from '../data/motionConfig';

const VENTURES = [
  { label: '@rangrezza3.0', to: '/dining-pods' },
  { label: '@rangrezzarestaurant', to: '/menu' },
  { label: '@neuronsrestrobar', to: '/neurons' },
  { label: '@jantafridge', to: '/janta-fridge' },
  { label: '@padma_padmanabham_cafe', to: '/about' },
];

export default function FounderSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="founder"
      className="relative overflow-hidden bg-[#FFF9F0] text-[#1E1510] py-12 md:py-16 border-t border-[#E3D5C3]"
    >
      <RestaurantVibeBackground variant="founder" />
      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14">
        <div className="relative overflow-hidden isolate bg-[#FFFDF9]/88 backdrop-blur-xs rounded-3xl border border-[#DFD1BE] p-7 sm:p-10 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-jaipur-lattice opacity-45 -z-[1]" />
          {/* Left: Museum-Framed Portrait */}
          <div className="lg:col-span-4 flex flex-col items-center text-center">
            <div className="relative w-64 sm:w-72 aspect-square rounded-full p-2 border border-[#E5A93B]/35 shadow-md bg-[#FAF6EE]">
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 w-full h-full -rotate-90"
              >
                <motion.circle
                  cx="50"
                  cy="50"
                  r="49"
                  fill="none"
                  stroke="#E5A93B"
                  strokeWidth="0.9"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: MOTION_SLOW * 1.25, ease: EASE_PREMIUM }}
                />
              </svg>
              <div className="w-full h-full rounded-full overflow-hidden">
                <img
                  src="/images/E.png"
                  alt="Supriya Dwivedi — Restaurateur & Founder of Rangrezza"
                  className="w-full h-full object-cover origin-[50%_47%] scale-[1.18] img-vibrant"
                />
              </div>
              <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#1F5F4A] text-white flex items-center justify-center shadow-md border border-white">
                <BadgeCheck className="w-4 h-4" />
              </span>
            </div>

            <p className="mt-4 font-display text-2xl font-medium text-[#1E1510]">
              Supriya Dwivedi
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B84A24] font-semibold mt-1">
              @supriya_rangrezza
            </p>
          </div>

          {/* Right: Entrepreneur Story, Stats & Ventures */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#B84A24] font-semibold block">
              Founder · Restaurateur · Consultant
            </span>

            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium leading-[1.05] text-[#1E1510]">
              The Visionary Behind{' '}
              <span className="italic font-normal text-[#1F5F4A]">Rangrezza Hospitality</span>
            </h2>

            <SequentialText
              as="p"
              text="Entrepreneur, restaurateur, and restaurant business consultant Supriya Dwivedi leads Gorakhpur’s most celebrated culinary and community brands — uniting fine dining, restrobar culture, and social impact under one hospitality group."
              cursorClassName="bg-[#1F5F4A]"
              className="mt-4 text-base md:text-[17px] leading-[1.75] text-[#4E3D31] max-w-2xl"
            />

            <div className="mt-7 grid grid-cols-3 gap-4 bg-[#FAF6EE] rounded-2xl p-4 border border-[#E3D5C3] max-w-xl">
              <div>
                <p className="font-display text-3xl font-semibold text-[#B84A24]">748</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#5E4A3E]">Posts</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#1F5F4A]">35.5K</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#5E4A3E]">Followers</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#1E1510]">05</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#5E4A3E]">Ventures</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {VENTURES.map((v) => (
                <Link
                  key={v.label}
                  to={v.to}
                  className="px-4 py-1.5 rounded-full bg-[#FAF6EE] hover:bg-[#1F5F4A] hover:text-white border border-[#DFD1BE] text-xs font-medium text-[#3B2C22] transition-colors"
                >
                  {v.label}
                </Link>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="https://www.instagram.com/supriya_rangrezza/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#1E1510] hover:bg-[#B84A24] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow @supriya_rangrezza</span>
              </a>

              <a
                href="https://supriyarangrezza.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-transparent hover:bg-[#FAF6EE] text-[#1E1510] border border-[#D4C3AE] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                <Globe className="w-4 h-4 text-[#1F5F4A]" />
                <span>supriyarangrezza.com</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
