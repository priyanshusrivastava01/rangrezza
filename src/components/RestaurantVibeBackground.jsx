import React from 'react';
import { motion } from 'framer-motion';

const PALETTES = {
  light: {
    rule: '#C5AE91',
    brass: '#B88940',
    accent: '#9E4B2B',
    inkSoft: 'rgba(138, 102, 66, 0.11)',
    vignette: 'rgba(198, 174, 142, 0.14)',
  },
  dark: {
    rule: '#D4B06A',
    brass: '#E5A93B',
    accent: '#C97B4B',
    inkSoft: 'rgba(229, 169, 59, 0.12)',
    vignette: 'rgba(0, 0, 0, 0.28)',
  },
  lavender: {
    rule: '#B7A4D6',
    brass: '#B88940',
    accent: '#6D38E8',
    inkSoft: 'rgba(109, 56, 232, 0.08)',
    vignette: 'rgba(109, 56, 232, 0.08)',
  },
};

const VARIANT_LABELS = {
  heritage: 'RANGREZZA · EST. 2018',
  culinary: 'WORLD KITCHEN · TANDOOR & HANDI',
  botanical: 'SCULPTED TIMBER PODS',
  founder: 'HOUSE OF RANGREZZA',
  chronicles: 'GUEST CHRONICLES · GORAKHPUR',
  concierge: 'TABLE CONCIERGE · ARBIT 30',
  royal: 'GRAND CELEBRATION HALL',
  lavender: 'CELEBRATIONS & TERRACE',
  burgundy: 'NEURONS RESTROBAR · PARK ROAD',
  seva: 'JANTA FRIDGE · HUMANITY FIRST',
  emerald: 'HUMANITY FIRST · SEVA',
  warm: 'CHEF’S SIGNATURE TABLE',
};

function BrassCornerBracket({ className, stroke, brass }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={`pointer-events-none absolute w-14 h-14 sm:w-20 sm:h-20 ${className}`}
    >
      <path d="M4 72 V4 H72" stroke={stroke} strokeWidth="1.05" strokeOpacity="0.48" />
      <path d="M12 54 V12 H54" stroke={brass} strokeWidth="0.8" strokeOpacity="0.44" />
      <rect x="9" y="9" width="5" height="5" stroke={brass} strokeWidth="0.95" strokeOpacity="0.6" />
      <path d="M22 4 L26 8 L22 12 L18 8 Z" fill={brass} fillOpacity="0.32" />
    </svg>
  );
}

/**
 * Luxury editorial stationery backdrop for content sections:
 * Matte edge shading, fluted side pilasters, mitered brass corner brackets,
 * scroll-drawn classical arch keylines, and subtle breathing brass horizon shimmer.
 */
export default function RestaurantVibeBackground({ variant = 'heritage', dark = false }) {
  const pal = variant === 'lavender' ? PALETTES.lavender : dark ? PALETTES.dark : PALETTES.light;
  const caption = VARIANT_LABELS[variant] || VARIANT_LABELS.heritage;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden -z-[1]"
    >
      {/* Matte Architectural Top/Bottom Daylight Shading */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${pal.vignette} 0%, transparent 16%, transparent 84%, ${pal.vignette} 100%)`,
        }}
      />

      {/* Classic Editorial Inset Side Border Rails */}
      <div className="hidden md:flex absolute inset-y-6 left-5 gap-1.5">
        <span className="w-px h-full" style={{ backgroundColor: pal.rule, opacity: 0.38 }} />
        <span className="w-px h-full" style={{ backgroundColor: pal.brass, opacity: 0.2 }} />
      </div>
      <div className="hidden md:flex absolute inset-y-6 right-5 gap-1.5">
        <span className="w-px h-full" style={{ backgroundColor: pal.brass, opacity: 0.2 }} />
        <span className="w-px h-full" style={{ backgroundColor: pal.rule, opacity: 0.38 }} />
      </div>

      {/* Mitered Architectural Brass Corner Brackets */}
      <BrassCornerBracket className="top-3 left-3 sm:top-4 sm:left-4" stroke={pal.rule} brass={pal.brass} />
      <BrassCornerBracket className="top-3 right-3 sm:top-4 sm:right-4 -scale-x-100" stroke={pal.rule} brass={pal.brass} />
      <BrassCornerBracket className="bottom-3 left-3 sm:bottom-4 sm:left-4 -scale-y-100" stroke={pal.rule} brass={pal.brass} />
      <BrassCornerBracket className="bottom-3 right-3 sm:bottom-4 sm:right-4 -scale-x-100 -scale-y-100" stroke={pal.rule} brass={pal.brass} />

      {/* Scroll-Drawn Classical Arch Keyline Behind Upper Horizon */}
      <svg
        viewBox="0 0 1200 260"
        fill="none"
        className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-[90%] max-w-[1100px] h-auto"
      >
        <motion.path
          d="M120 260 V135 C120 68 330 22 600 22 C870 22 1080 68 1080 135 V260"
          stroke={pal.rule}
          strokeWidth="1.05"
          strokeOpacity="0.26"
          initial={{ pathLength: 0.15, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M160 260 V142 C160 84 352 42 600 42 C848 42 1040 84 1040 142 V260"
          stroke={pal.brass}
          strokeWidth="0.8"
          strokeOpacity="0.22"
          initial={{ pathLength: 0.1, opacity: 0.25 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Static Architectural Brass Horizon Rule */}
      <div
        className="hidden lg:block absolute inset-x-14 top-7 h-px opacity-45"
        style={{
          background: `linear-gradient(90deg, transparent, ${pal.rule}66 20%, ${pal.brass}88 50%, ${pal.rule}66 80%, transparent)`,
        }}
      />

      {/* Discreet Archival Typography Margin Stamp (Desktop Top-Right Rail) */}
      <span
        className="hidden xl:block absolute top-4 right-14 font-serif-editorial text-[10px] tracking-[0.34em] uppercase"
        style={{ color: pal.inkSoft }}
      >
        {caption}
      </span>
    </div>
  );
}
