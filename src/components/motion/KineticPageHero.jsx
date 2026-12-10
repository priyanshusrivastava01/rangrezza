import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import NeuronNetworkCanvas from './NeuronNetworkCanvas';
import MagneticButton from './MagneticButton';
import SequentialText from './SequentialText';

/**
 * Per-variant kinetic motion geometry so each page renders distinct
 * animated architecture alongside shared parallax, canvas particles,
 * counter-gliding filmstrips, and interactive showcase.
 */
function VariantGeometry() {
  return null;
}

function LegacyVariantGeometry({ variant, accentColor, secondaryAccent }) {
  if (variant === 'chandelier') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
        <motion.div
          animate={{ scale: [0.96, 1.05, 0.96], opacity: [0.22, 0.38, 0.22] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ borderColor: accentColor }}
          className="absolute -top-36 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full border border-dashed"
        />
        <motion.div
          animate={{ scale: [1.04, 0.96, 1.04], opacity: [0.16, 0.3, 0.16] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          style={{ borderColor: accentColor }}
          className="absolute -top-48 left-1/2 -translate-x-1/2 w-[780px] h-[780px] rounded-full border"
        />
        {[14, 30, 70, 86].map((leftPct, i) => (
          <motion.div
            key={leftPct}
            animate={{ rotate: i % 2 === 0 ? [-1.4, 1.4, -1.4] : [1.4, -1.4, 1.4] }}
            transition={{ duration: 7 + i * 1.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              left: `${leftPct}%`,
              transformOrigin: 'top center',
              background: `linear-gradient(to bottom, ${accentColor}55, transparent)`,
            }}
            className="hidden sm:block absolute top-0 w-px h-[62%]"
          />
        ))}
      </div>
    );
  }

  if (variant === 'culinary') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          style={{ borderColor: `${accentColor}30` }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] border rounded-[48px]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 115, repeat: Infinity, ease: 'linear' }}
          style={{ borderColor: `${secondaryAccent}28` }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] border rotate-45 rounded-[36px]"
        />
        <motion.svg
          viewBox="0 0 1440 320"
          fill="none"
          animate={{ y: ['2%', '-3%', '2%'], x: ['-2%', '2%', '-2%'] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-8 -left-[5%] w-[110%] h-56 opacity-35"
        >
          <path
            d="M0 240 Q 240 130, 480 220 T 960 200 T 1440 230"
            stroke={accentColor}
            strokeWidth="1.25"
            strokeDasharray="8 6"
          />
          <path
            d="M0 270 Q 320 170, 640 250 T 1280 210 T 1600 260"
            stroke={secondaryAccent}
            strokeWidth="0.9"
          />
        </motion.svg>
      </div>
    );
  }

  if (variant === 'twilight') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
        <motion.svg
          viewBox="0 0 1440 360"
          fill="none"
          animate={{ x: ['-4%', '4%', '-4%'], y: ['0%', '-2%', '0%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -left-[5%] w-[110%] h-64 opacity-35"
        >
          <path
            d="M-40 160 C 310 60, 580 250, 920 140 C 1180 60, 1340 170, 1520 120"
            stroke={secondaryAccent}
            strokeWidth="1.15"
          />
          <path
            d="M-60 230 C 260 150, 620 310, 980 200 C 1220 130, 1380 240, 1540 190"
            stroke={accentColor}
            strokeWidth="0.95"
            strokeDasharray="10 8"
          />
        </motion.svg>
        <motion.div
          animate={{ y: [-12, 12, -12], opacity: [0.16, 0.28, 0.16] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{ background: `radial-gradient(circle, ${secondaryAccent}44, transparent 70%)` }}
          className="absolute top-24 left-[12%] w-72 h-72 rounded-full blur-2xl"
        />
      </div>
    );
  }

  if (variant === 'heritage') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          style={{ borderColor: `${accentColor}30` }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[660px] h-[660px] rounded-full border border-dashed"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
          style={{ borderColor: `${secondaryAccent}28` }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border"
        />
        <div
          style={{ backgroundColor: `${accentColor}26` }}
          className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px"
        />
      </div>
    );
  }

  if (variant === 'community') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
        {[0, 1].map((idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0.75, opacity: 0.35 }}
            animate={{ scale: [0.75, 1.35], opacity: [0.32, 0] }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              delay: idx * 3.7,
              ease: 'easeOut',
            }}
            style={{ borderColor: idx === 0 ? accentColor : secondaryAccent }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border"
          />
        ))}
        <motion.svg
          viewBox="0 0 1440 280"
          fill="none"
          animate={{ x: ['-2%', '2%', '-2%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-6 -left-[4%] w-[108%] h-52 opacity-30"
        >
          <path
            d="M-20 220 C 320 110, 620 260, 960 150 C 1220 80, 1380 180, 1480 140"
            stroke={secondaryAccent}
            strokeWidth="1.2"
          />
        </motion.svg>
      </div>
    );
  }

  if (variant === 'concierge') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
        <div
          style={{ borderColor: `${secondaryAccent}22` }}
          className="absolute inset-x-12 inset-y-24 border border-dashed rounded-3xl"
        />
        <motion.div
          animate={{ y: ['-10%', '110%'] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: `linear-gradient(90deg, transparent, ${secondaryAccent}44, ${accentColor}55, transparent)`,
          }}
          className="absolute inset-x-0 h-px"
        />
        <motion.div
          animate={{ x: ['-10%', '110%'] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: `linear-gradient(180deg, transparent, ${accentColor}44, transparent)`,
          }}
          className="hidden md:block absolute inset-y-0 w-px"
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
      <motion.div
        animate={{ rotate: 360, scale: [0.97, 1.03, 0.97] }}
        transition={{
          rotate: { duration: 100, repeat: Infinity, ease: 'linear' },
          scale: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ borderColor: `${accentColor}30` }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rotate-45 border"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 85, repeat: Infinity, ease: 'linear' }}
        style={{ borderColor: `${secondaryAccent}28` }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-dashed"
      />
    </div>
  );
}

function ActionButtonPair({ primaryCta, secondaryCta, accentColor, bgBase, align = 'center' }) {
  if (!primaryCta && !secondaryCta) return null;
  const justifyClass = align === 'left' ? 'justify-start' : 'justify-center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.4 }}
      className={`mt-7 flex flex-wrap items-center ${justifyClass} gap-3.5`}
    >
      {primaryCta &&
        (primaryCta.href ? (
          <a
            href={primaryCta.href}
            target={primaryCta.external ? '_blank' : undefined}
            rel={primaryCta.external ? 'noreferrer' : undefined}
            style={{ backgroundColor: accentColor, color: primaryCta.textColor || bgBase }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-bold shadow-xl transition-opacity hover:opacity-90"
          >
            {primaryCta.icon && <primaryCta.icon className="w-4 h-4" />}
            <span>{primaryCta.label}</span>
          </a>
        ) : (
          <MagneticButton
            onClick={primaryCta.onClick}
            style={{ backgroundColor: accentColor, color: primaryCta.textColor || bgBase }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-bold shadow-xl transition-opacity hover:opacity-90 cursor-pointer"
          >
            {primaryCta.icon && <primaryCta.icon className="w-4 h-4" />}
            <span>{primaryCta.label}</span>
          </MagneticButton>
        ))}

      {secondaryCta &&
        (secondaryCta.href ? (
          <a
            href={secondaryCta.href}
            target={secondaryCta.external ? '_blank' : undefined}
            rel={secondaryCta.external ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-bold transition-colors"
          >
            {secondaryCta.icon && (
              <secondaryCta.icon style={{ color: accentColor }} className="w-4 h-4" />
            )}
            <span>{secondaryCta.label}</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={secondaryCta.onClick}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-bold transition-colors cursor-pointer"
          >
            <span>{secondaryCta.label}</span>
            {secondaryCta.icon && (
              <secondaryCta.icon style={{ color: accentColor }} className="w-4 h-4" />
            )}
          </button>
        ))}
    </motion.div>
  );
}

function EditorialMetaRow({ metaItems, accentColor, align = 'center' }) {
  if (!metaItems.length) return null;
  const justifyClass = align === 'left' ? 'justify-start' : 'justify-center';

  return (
    <div
      className={`mt-6 flex flex-wrap items-center ${justifyClass} gap-x-5 gap-y-2 text-xs uppercase tracking-[0.2em] text-[#EEDCC8]/85`}
    >
      {metaItems.map((item, idx) => (
        <React.Fragment key={item.label || idx}>
          {idx > 0 && <span>·</span>}
          {item.href ? (
            <a
              href={item.href}
              style={{ color: accentColor }}
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              {item.icon && <item.icon className="w-3.5 h-3.5" />}
              {item.value || item.label}
            </a>
          ) : (
            <span>
              {item.strong && (
                <strong style={{ color: accentColor }} className="font-bold mr-1">
                  {item.strong}
                </strong>
              )}
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function InteractiveFrameCard({
  item,
  idx,
  isActive,
  isPaused,
  onSelect,
  accentColor,
  radiusClass,
  aspectClass = 'aspect-[16/9]',
  extraClass = '',
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(idx)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: isActive ? -4 : 0 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.55, delay: 0.3 + idx * 0.08 }}
      style={{
        borderColor: isActive ? accentColor : `${accentColor}55`,
        boxShadow: isActive ? '0 18px 40px -12px rgba(0,0,0,0.65)' : undefined,
      }}
      className={`relative ${aspectClass} ${radiusClass} overflow-hidden border shadow-2xl group text-left cursor-pointer w-full ${extraClass}`}
    >
      <img
        src={item.src}
        alt={item.label}
        className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${
          idx % 2 === 0 ? 'rotate-180-lr' : ''
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent" />
      <div className="absolute bottom-3 left-4 right-4">
        {item.meta && (
          <span className="block text-[9px] uppercase tracking-[0.2em] text-[#EEDCC8]/85 font-medium mb-0.5">
            {item.meta}
          </span>
        )}
        <span
          style={{ color: accentColor }}
          className="block text-[11px] uppercase tracking-[0.2em] font-bold"
        >
          {item.label}
        </span>
      </div>

      {isActive && (
        <motion.span
          key={`progress-${idx}-${isPaused ? 'paused' : 'live'}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isPaused ? 0.35 : 1 }}
          transition={{ duration: isPaused ? 0.3 : 5.2, ease: 'linear' }}
          style={{ transformOrigin: 'left', backgroundColor: accentColor }}
          className="absolute inset-x-0 bottom-0 h-[3px]"
        />
      )}
    </motion.button>
  );
}

function EditorialHeadingBlock({
  pillIcon: PillIcon,
  pillText,
  titleLeading,
  titleHighlight,
  titleTrailing,
  subtitle,
  primaryCta,
  secondaryCta,
  metaItems,
  accentColor,
  bgBase,
  align = 'center',
  compactTitle = false,
  extraSlot = null,
}) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto';

  return (
    <div className={alignClass}>
      {pillText && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          style={{ borderColor: `${accentColor}66` }}
          className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border px-4 py-1.5 rounded-full shadow-lg"
        >
          {PillIcon && <PillIcon style={{ color: accentColor }} className="w-3.5 h-3.5" />}
          <span
            style={{ color: accentColor }}
            className="text-[11px] uppercase tracking-[0.26em] font-bold"
          >
            {pillText}
          </span>
        </motion.div>
      )}

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.14 }}
        className={`mt-5 font-display font-semibold leading-[0.98] text-white ${
          compactTitle
            ? 'text-4xl sm:text-6xl xl:text-[68px]'
            : 'text-5xl sm:text-7xl md:text-8xl'
        }`}
      >
        {titleLeading}{' '}
        <span style={{ color: accentColor }} className="italic font-normal">
          {titleHighlight}
        </span>
        {titleTrailing ? ` ${titleTrailing}` : ''}
      </motion.h1>

      {subtitle && (
        <SequentialText
          as="p"
          immediate
          delay={0.25}
          text={subtitle}
          className={`mt-4 text-sm sm:text-base md:text-lg leading-relaxed text-[#EEDCC8]/95 ${
            align === 'left' ? 'max-w-xl' : 'max-w-2xl mx-auto'
          }`}
        />
      )}

      <ActionButtonPair
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
        accentColor={accentColor}
        bgBase={bgBase}
        align={align}
      />

      <EditorialMetaRow metaItems={metaItems} accentColor={accentColor} align={align} />

      {extraSlot}
    </div>
  );
}

/**
 * Full-bleed 100vh kinetic hero supporting distinct structural layout compositions
 * (`center-strip`, `split-arched`, `floating-triptych`, `chronicle-stage`,
 *  `community-split`, `rooftop-vista`, `concierge-split`) so pages feel visibly unique
 * while sharing the same warm atmospheric craft and interactive showcase.
 */
export default function KineticPageHero({
  layout = 'center-strip',
  variant = 'synapse',
  bgBase = '#1B080B',
  scrimGradient = 'linear-gradient(to bottom, rgba(27,8,11,0.78), rgba(36,11,16,0.42), rgba(20,13,9,0.92))',
  accentColor = '#E5A93B',
  secondaryAccent = '#C95B2B',
  canvasProps = {},
  pillIcon,
  pillText,
  titleLeading,
  titleHighlight,
  titleTrailing = '',
  subtitle,
  primaryCta,
  secondaryCta,
  metaItems = [],
  frames = [],
  reelImages = [],
  marqueeTags = [],
  frameShape = 'rounded',
  extraCenterSlot = null,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 55, damping: 20 });
  const parallaxY = useSpring(mouseY, { stiffness: 55, damping: 20 });

  const activeFrame = frames[activeIdx] || frames[0];

  useEffect(() => {
    if (isPaused || frames.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % frames.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused, frames.length]);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set((e.clientX / innerWidth - 0.5) * -20);
    mouseY.set((e.clientY / innerHeight - 0.5) * -14);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const frameRadiusClass =
    frameShape === 'arched'
      ? 'rounded-t-[44px] rounded-b-2xl'
      : frameShape === 'pill-top'
        ? 'rounded-[28px]'
        : 'rounded-2xl';

  const reelItemShapeClass =
    frameShape === 'arched' ? 'rounded-t-full rounded-b-xl' : 'rounded-2xl';

  const headingProps = {
    pillIcon,
    pillText,
    titleLeading,
    titleHighlight,
    titleTrailing,
    subtitle,
    primaryCta,
    secondaryCta,
    metaItems,
    accentColor,
    bgBase,
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleMouseLeave}
      style={{ backgroundColor: bgBase }}
      className="relative min-h-screen overflow-hidden text-white pt-24 pb-0 flex flex-col justify-between"
    >
      {/* Layer 1: Mouse-Reactive Ken-Burns Full-Bleed Scene */}
      {activeFrame && (
        <motion.div
          style={{ x: parallaxX, y: parallaxY }}
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-4"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeFrame.bgSrc || activeFrame.src}
              src={activeFrame.bgSrc || activeFrame.src}
              alt={activeFrame.alt || activeFrame.label}
              initial={{ scale: 1.08, opacity: 0.45 }}
              animate={{ scale: 1, opacity: 0.82 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover img-vibrant"
            />
          </AnimatePresence>
        </motion.div>
      )}

      {/* Layer 2: Atmosphere Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: scrimGradient }}
      />

      {/* Layer 3: Counter-Gliding Translucent Photo Filmstrips */}
      {reelImages.length > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col gap-5 opacity-[0.08] select-none overflow-hidden"
        >
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            className="flex gap-5 w-max"
          >
            {[...reelImages, ...reelImages].map((src, i) => (
              <div
                key={`top-reel-${i}`}
                style={{ borderColor: `${accentColor}44` }}
                className={`w-56 sm:w-64 h-36 ${reelItemShapeClass} overflow-hidden border shrink-0`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </motion.div>

          <motion.div
            animate={{ x: ['-50%', '0%'] }}
            transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
            className="flex gap-5 w-max"
          >
            {[...reelImages, ...reelImages].map((src, i) => (
              <div
                key={`bot-reel-${i}`}
                style={{ borderColor: `${secondaryAccent}38` }}
                className={`w-52 sm:w-60 h-32 ${reelItemShapeClass} overflow-hidden border shrink-0`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </motion.div>
        </div>
      )}

      {/* Layer 4: Living Particle Synapse Network */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-85">
        <NeuronNetworkCanvas
          density={0.00009}
          maxNodes={70}
          linkDistance={155}
          palette={[accentColor, secondaryAccent, '#F6C56A']}
          nodeOpacity={0.82}
          linkOpacity={0.24}
          {...canvasProps}
        />
      </div>

      {/* Layer 5: Page-Specific Kinetic SVG & Geometric Overlay */}
      <VariantGeometry
        variant={variant}
        accentColor={accentColor}
        secondaryAccent={secondaryAccent}
      />

      {/* Layer 6: Sweeping Light Beam */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-100%', '220%'] }}
        transition={{ duration: 5.2, repeat: Infinity, repeatDelay: 2.6, ease: 'easeInOut' }}
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}2E, transparent)`,
        }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 z-[2]"
      />

      {/* MAIN CONTENT ZONE PER LAYOUT VARIANT */}
      {layout === 'split-arched' && (
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-14 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <EditorialHeadingBlock {...headingProps} align="left" compactTitle extraSlot={extraCenterSlot} />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4 items-center lg:items-end">
            {activeFrame && (
              <div
                style={{ borderColor: `${accentColor}66` }}
                className="relative w-full max-w-md aspect-[4/3.6] rounded-t-[180px] rounded-b-2xl overflow-hidden border-2 shadow-2xl bg-black/30"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`split-${activeFrame.src}`}
                    src={activeFrame.src}
                    alt={activeFrame.label}
                    initial={{ opacity: 0.35, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover img-vibrant"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#EEDCC8]/85">
                      {activeFrame.meta}
                    </span>
                    <p style={{ color: accentColor }} className="font-display text-xl font-medium">
                      {activeFrame.label}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="w-full max-w-md grid grid-cols-3 gap-2.5">
              {frames.map((item, idx) => (
                <InteractiveFrameCard
                  key={item.label}
                  item={item}
                  idx={idx}
                  isActive={activeIdx === idx}
                  isPaused={isPaused}
                  onSelect={setActiveIdx}
                  accentColor={accentColor}
                  radiusClass="rounded-xl"
                  aspectClass="aspect-[16/11]"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {layout === 'floating-triptych' && (
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-14 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <EditorialHeadingBlock {...headingProps} align="left" compactTitle extraSlot={extraCenterSlot} />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            {frames.map((item, idx) => (
              <InteractiveFrameCard
                key={item.label}
                item={item}
                idx={idx}
                isActive={activeIdx === idx}
                isPaused={isPaused}
                onSelect={setActiveIdx}
                accentColor={accentColor}
                radiusClass={frameRadiusClass}
                aspectClass="aspect-[3/4.2]"
                extraClass={idx === 1 ? 'sm:-translate-y-6' : idx === 2 ? 'sm:translate-y-4' : ''}
              />
            ))}
          </div>
        </div>
      )}

      {layout === 'chronicle-stage' && (
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-14 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <EditorialHeadingBlock {...headingProps} align="left" compactTitle extraSlot={extraCenterSlot} />
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
            {activeFrame && (
              <div
                style={{ borderColor: `${accentColor}55` }}
                className="sm:col-span-8 relative min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden border shadow-2xl"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`chron-${activeFrame.src}`}
                    src={activeFrame.src}
                    alt={activeFrame.label}
                    initial={{ opacity: 0.35, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover img-vibrant"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#EEDCC8]/85">
                    {activeFrame.meta}
                  </span>
                  <p style={{ color: accentColor }} className="font-display text-xl font-medium">
                    {activeFrame.label}
                  </p>
                </div>
              </div>
            )}

            <div className="sm:col-span-4 flex flex-col gap-3 justify-between">
              {frames.map((item, idx) => (
                <InteractiveFrameCard
                  key={item.label}
                  item={item}
                  idx={idx}
                  isActive={activeIdx === idx}
                  isPaused={isPaused}
                  onSelect={setActiveIdx}
                  accentColor={accentColor}
                  radiusClass="rounded-xl"
                  aspectClass="aspect-[16/10]"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {layout === 'community-split' && (
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-14 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div
              style={{ borderColor: `${accentColor}55` }}
              className="relative aspect-[16/10] rounded-3xl overflow-hidden border shadow-2xl"
            >
              {activeFrame && (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`comm-${activeFrame.src}`}
                    src={activeFrame.src}
                    alt={activeFrame.label}
                    initial={{ opacity: 0.35, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover img-vibrant"
                  />
                </AnimatePresence>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-transparent to-transparent" />
              {activeFrame && (
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#EEDCC8]/85">
                    {activeFrame.meta}
                  </span>
                  <p style={{ color: accentColor }} className="font-display text-xl font-medium">
                    {activeFrame.label}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-3">
              {frames.map((item, idx) => (
                <InteractiveFrameCard
                  key={item.label}
                  item={item}
                  idx={idx}
                  isActive={activeIdx === idx}
                  isPaused={isPaused}
                  onSelect={setActiveIdx}
                  accentColor={accentColor}
                  radiusClass="rounded-xl"
                  aspectClass="aspect-[16/9]"
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <EditorialHeadingBlock {...headingProps} align="left" compactTitle extraSlot={extraCenterSlot} />
          </div>
        </div>
      )}

      {layout === 'rooftop-vista' && (
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-14 mt-auto pt-16 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <EditorialHeadingBlock {...headingProps} align="left" compactTitle extraSlot={extraCenterSlot} />
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {frames.map((item, idx) => (
              <InteractiveFrameCard
                key={item.label}
                item={item}
                idx={idx}
                isActive={activeIdx === idx}
                isPaused={isPaused}
                onSelect={setActiveIdx}
                accentColor={accentColor}
                radiusClass="rounded-2xl"
                aspectClass="aspect-[4/4.2]"
              />
            ))}
          </div>
        </div>
      )}

      {layout === 'concierge-split' && (
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-14 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <EditorialHeadingBlock {...headingProps} align="left" compactTitle extraSlot={extraCenterSlot} />

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {frames.map((item, idx) => (
                <InteractiveFrameCard
                  key={item.label}
                  item={item}
                  idx={idx}
                  isActive={activeIdx === idx}
                  isPaused={isPaused}
                  onSelect={setActiveIdx}
                  accentColor={accentColor}
                  radiusClass="rounded-xl"
                  aspectClass="aspect-[16/10]"
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            {activeFrame && (
              <div
                style={{ borderColor: `${accentColor}55` }}
                className="relative aspect-[4/4.6] rounded-3xl overflow-hidden border-2 shadow-2xl bg-black/30"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`conc-${activeFrame.src}`}
                    src={activeFrame.src}
                    alt={activeFrame.label}
                    initial={{ opacity: 0.35, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover img-vibrant"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#EEDCC8]/85">
                    {activeFrame.meta}
                  </span>
                  <p style={{ color: accentColor }} className="font-display text-2xl font-medium">
                    {activeFrame.label}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {layout === 'center-strip' && (
        <>
          <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-14 text-center pt-4 my-auto">
            <EditorialHeadingBlock {...headingProps} align="center" extraSlot={extraCenterSlot} />
          </div>

          {frames.length > 0 && (
            <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 md:px-14 mt-6 mb-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {frames.map((item, idx) => (
                <InteractiveFrameCard
                  key={item.label}
                  item={item}
                  idx={idx}
                  isActive={activeIdx === idx}
                  isPaused={isPaused}
                  onSelect={setActiveIdx}
                  accentColor={accentColor}
                  radiusClass={frameRadiusClass}
                  aspectClass="aspect-[16/9]"
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Continuous Bottom Horizontal Marquee */}
      {marqueeTags.length > 0 && (
        <div
          style={{ borderColor: `${accentColor}35` }}
          className="relative z-10 w-full border-t bg-black/35 backdrop-blur-sm py-3 overflow-hidden"
        >
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-8 w-max text-[11px] uppercase tracking-[0.26em] text-[#EEDCC8]/85 font-semibold"
          >
            {[...marqueeTags, ...marqueeTags, ...marqueeTags].map((tag, idx) => (
              <React.Fragment key={`${tag}-${idx}`}>
                <span>{tag}</span>
                <span style={{ color: accentColor }}>◆</span>
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}
