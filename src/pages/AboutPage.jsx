import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, BadgeCheck, Briefcase, Flame, History, Instagram, MapPin, Sparkles, Utensils } from 'lucide-react';
import KineticPageHero from '../components/motion/KineticPageHero';
import SequentialText from '../components/motion/SequentialText';
import RestaurantVibeBackground from '../components/RestaurantVibeBackground';
import { BRAND_INFO } from '../data/restaurantData';
import PageMeta from '../components/PageMeta';

function WordReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.045,
  as: Tag = 'h2',
  immediate = false,
}) {
  if (Tag === 'p') {
    return (
      <SequentialText
        as="p"
        text={text}
        className={className}
        delay={delay}
        immediate={immediate}
      />
    );
  }

  const words = text.split(' ');
  const MotionTag = motion[Tag] || motion.h2;
  const viewProps = immediate
    ? { animate: 'visible' }
    : { whileInView: 'visible', viewport: { once: true, amount: 0.05 } };

  return (
    <MotionTag
      initial="hidden"
      {...viewProps}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </MotionTag>
  );
}

function TiltFrame3D({ children, className = '' }) {
  const frameRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 8,
      ry: (x - 0.5) * 10,
      gx: x * 100,
      gy: y * 100,
    });
  };

  return (
    <motion.div
      ref={frameRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 180, damping: 20 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1200 }}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(229,169,59,0.2), transparent 58%)`,
        }}
      />
    </motion.div>
  );
}

const TIMELINE_CHAPTERS = [
  {
    year: '2018',
    era: 'The Beginning',
    title: 'Rangrezza Opens in Civil Lines',
    location: 'Above Tata Westside · Civil Lines',
    summary:
      'Born from a vision to gift Gorakhpur unhurried dining rooted in authentic copper-handi recipes and heartfelt warmth.',
    highlight: 'First Heritage Dining Room & Family Table Sanctuary',
    image: '/images/rangrezza-story-main.jpg',
    inset: '/images/rangrezza-dining-real.jpg',
  },
  {
    year: '2020',
    era: 'Humanity First',
    title: 'Launching Janta Fridge',
    location: 'Community Movement · @jantafridge',
    summary:
      'Beyond fine dining, Rangrezza established a zero-barrier daily food initiative sharing freshly prepared meals and essentials.',
    highlight: 'Volunteer-Powered Meal Packets Served With Dignity',
    image: '/images/janta-distribution.jpg',
    inset: '/images/janta-packets.jpg',
  },
  {
    year: '2022',
    era: 'Nightlife Evolution',
    title: 'Neurons RestroBar Arrives',
    location: 'At Arbit 2 · Park Road, Gorakhpur',
    summary:
      'Introducing moody burgundy acoustics, craft mocktails, wood-fired plates, and vibrant evening energy under the Rangrezza house.',
    highlight: 'Adding Elements to Gorakhpur RestroBar Culture',
    image: '/images/neurons-burgundy.jpg',
    inset: '/images/experience-cocktail.jpg',
  },
  {
    year: '2024',
    era: 'Architectural Leap',
    title: 'Unveiling Rangrezza 3.0',
    location: '2nd Floor, Arbit 30 · Medical College Road',
    summary:
      'Sculptural bamboo dining pods, sunlit travertine walls, the open-air Ruhani Rooftop, and a spacious luxury banquet hall.',
    highlight: 'Pods, Sunset Terrace & Pillarless Gala Hall Under One Roof',
    image: '/images/rangrezza-pods-2.jpg',
    inset: '/images/bright-rooftop.jpg',
  },
];

const DESTINATIONS = [
  {
    tag: '01 · Flagship Dining & Events',
    name: 'Rangrezza 3.0 & Banquet',
    address: '2nd Floor, Arbit 30, Medical College Road',
    detail: 'Bamboo Dining Pods · Ruhani Rooftop · Grand Celebration Hall',
    image: '/images/rangrezza-pods-2.jpg',
    to: '/dining-pods',
    cta: 'Explore Pods',
  },
  {
    tag: '02 · Heritage Lounge',
    name: 'Rangrezza Civil Lines',
    address: 'Above Tata Westside, Civil Lines, Gorakhpur',
    detail: 'The Original Family Dining Sanctuary & Classic Awadhi Kitchen',
    image: '/images/rangrezza-dining-real.jpg',
    to: '/banquet-hall',
    cta: 'View Heritage',
  },
  {
    tag: '03 · RestroBar & Music',
    name: 'Neurons RestroBar',
    address: 'At Arbit 2, Park Road · @neuronsrestrobar',
    detail: 'Burgundy Booths · Craft Elixirs · Live Evening Atmosphere',
    image: '/images/neurons-burgundy.jpg',
    to: '/neurons',
    cta: 'Visit Neurons',
  },
];

const CRAFT_PILLARS = [
  {
    icon: Flame,
    tag: '01 · Live Fire & Copper',
    title: 'Awadhi Dum & Charcoal Tandoor',
    desc: 'Pampore saffron, hand-pounded masalas, and slow-sealed copper handis tended by master khansamas.',
    image: '/images/dish-biryani.jpg',
  },
  {
    icon: Sparkles,
    tag: '02 · Sculpted Ambience',
    title: 'Timber Pods & Travertine Light',
    desc: 'Curved bamboo canopies, warm backlit niches, and intimate alcove acoustics crafted for unhurried conversation.',
    image: '/images/rangrezza-pods-2.jpg',
  },
  {
    icon: Utensils,
    tag: '03 · Abundant Hospitality',
    title: 'Feasts For Intimate Tables & Grand Galas',
    desc: 'Equally attentive whether plating a single saffron rabri jalebi or hosting a full wedding reception.',
    image: '/images/rangrezza-platter-real.jpg',
  },
];

const CRAFT_TRACK_1 = [
  '/images/dish-biryani.jpg',
  '/images/rangrezza-pods-2.jpg',
  '/images/dish-tandoor.jpg',
  '/images/bright-rooftop.jpg',
];

const CRAFT_TRACK_2 = [
  '/images/rangrezza-platter-real.jpg',
  '/images/dish-butter-chicken.jpg',
  '/images/dish-jalebi.jpg',
  '/images/rangrezza-lounge-1.jpg',
];

export default function AboutPage() {
  const navigate = useNavigate();
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeDestination, setActiveDestination] = useState(0);
  const craftRef = useRef(null);

  const { scrollYProgress: craftScroll } = useScroll({
    target: craftRef,
    offset: ['start end', 'end start'],
  });
  const track1X = useTransform(craftScroll, [0, 1], [-24, 24]);
  const track2X = useTransform(craftScroll, [0, 1], [24, -24]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveChapter((prev) => (prev + 1) % TIMELINE_CHAPTERS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const chapter = TIMELINE_CHAPTERS[activeChapter];

  return (
    <div className="bg-[#FFFDF9] text-[#231812] overflow-x-clip">
      <PageMeta
        title="About Rangrezza 3.0 — Our Story & Hospitality Group | Gorakhpur"
        description="Founded in 2018 in Gorakhpur, Rangrezza Hospitality unites Rangrezza 3.0, Rangrezza Heritage & Banquet, Neurons RestroBar, and Janta Fridge."
        canonicalPath="/about"
      />
      {/* 1. HERITAGE CHRONICLE HERO (Split Stage + Compass Architecture + Moving Archival Reel) */}
      <KineticPageHero
        layout="chronicle-stage"
        variant="heritage"
        bgBase="#261812"
        scrimGradient="linear-gradient(to bottom, rgba(38,24,18,0.74), rgba(51,32,23,0.40), rgba(28,18,13,0.90))"
        accentColor="#E5A93B"
        secondaryAccent="#C95B2B"
        canvasProps={{
          palette: ['#E5A93B', '#C95B2B', '#F3E4D2'],
          density: 0.00008,
          maxNodes: 64,
        }}
        pillIcon={History}
        pillText={`Established ${BRAND_INFO.established} · ${BRAND_INFO.city}`}
        titleLeading="Story of"
        titleHighlight="Rangrezza"
        subtitle="Seven years of culinary craft, sculptural bamboo & travertine hospitality spaces, and heartfelt community service across Gorakhpur."
        primaryCta={{
          label: 'Explore Seven-Year Chronicle',
          icon: ArrowDown,
          onClick: () => document.getElementById('our-chronicle')?.scrollIntoView({ behavior: 'smooth' }),
          textColor: '#261812',
        }}
        secondaryCta={{
          label: 'Reserve a Table',
          icon: ArrowRight,
          onClick: () => navigate('/contact#reservation'),
        }}
        metaItems={[
          { strong: '2018', label: 'Civil Lines Roots' },
          { strong: '3 Icons', label: 'Across Gorakhpur' },
          { strong: 'Daily', label: 'Janta Fridge Seva' },
        ]}
        extraCenterSlot={
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-7 max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-white/10 backdrop-blur-md border border-[#E5A93B]/30 rounded-2xl p-3 text-center"
          >
            {[
              { value: '2018', label: 'Founded in Civil Lines' },
              { value: '3 Icons', label: 'Across Gorakhpur' },
              { value: 'Banquet', label: 'Grand Celebration Hall' },
              { value: 'Daily', label: 'Janta Fridge Seva' },
            ].map((stat) => (
              <div key={stat.label} className="px-2">
                <p className="font-display text-lg sm:text-xl font-bold text-[#E5A93B]">{stat.value}</p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#FBE8D3]/85 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        }
        frames={[
          { src: '/images/rangrezza-dining-real.jpg', label: 'Seven Years of Craft', meta: 'Born in Civil Lines · 2018' },
          { src: '/images/rangrezza-dining-real.jpg', label: 'Sculptural Dining Halls', meta: 'Hospitality With Warmth' },
          { src: '/images/rangrezza-pods-2.jpg', label: 'Rangrezza 3.0 Sanctuary', meta: 'Medical College Road Flagship' },
        ]}
        reelImages={[
          '/images/rangrezza-story-main.jpg',
          '/images/rangrezza-dining-real.jpg',
          '/images/rangrezza-pods-2.jpg',
          '/images/rangrezza-lounge-1.jpg',
          '/images/neurons-burgundy.jpg',
          '/images/janta-distribution.jpg',
        ]}
        marqueeTags={[
          '2018 · Civil Lines Heritage',
          '2020 · Janta Fridge Drive',
          '2022 · Neurons RestroBar',
          '2024 · Rangrezza 3.0 & Rooftop',
          'Grand Banquet Celebrations',
          'Serving Gorakhpur With Pride',
        ]}
      />

      {/* 2. FOUNDER & PHILOSOPHY – WARM EDITORIAL PORTRAIT */}
      <section className="relative py-12 md:py-16 bg-[#FFF9F0] text-[#231812] overflow-hidden border-b border-[#E7D4BC]">
        <RestaurantVibeBackground variant="founder" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.75 }}
              className="flex flex-col items-center w-full"
            >
              <div className="relative w-72 sm:w-80 aspect-square rounded-full p-2.5 bg-gradient-to-br from-[#C95B2B]/35 via-[#E5A93B]/35 to-[#DFD1BE] shadow-xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#FAF6EE]">
                  <img
                    src="/images/E.png"
                    alt="Supriya Dwivedi - Founder of Rangrezza"
                    className="w-full h-full object-cover origin-[50%_47.4%] scale-[1.16] img-vibrant"
                  />
                </div>
                <span className="absolute bottom-5 right-5 w-10 h-10 rounded-full bg-[#1F5F4A] text-white flex items-center justify-center border-2 border-[#FFF9F0] shadow-lg">
                  <BadgeCheck className="w-5 h-5" />
                </span>
              </div>

              <div className="mt-[-18px] relative z-10 w-full max-w-xs bg-[#1B120E] border border-[#E5A93B]/35 rounded-2xl px-5 py-4 text-center shadow-2xl text-white">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold block">
                  Founder &amp; Restaurateur
                </span>
                <p className="font-display text-2xl font-semibold mt-0.5">Supriya Dwivedi</p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-bold">
              Chapter 01 · Founder’s Philosophy
            </span>
            <WordReveal
              as="blockquote"
              text="“Hospitality is measured by the warmth we leave in every heart — at our tables and across our city.”"
              className="font-display text-3xl sm:text-4xl italic text-[#1E1510] leading-snug"
            />
            <SequentialText
              as="p"
              text="Every space under Rangrezza — from intimate family dinners at Civil Lines and sculpted bamboo pods at Arbit 30 to Neurons RestroBar and Janta Fridge — is guided by a commitment to genuine Indian warmth."
              cursorClassName="bg-[#1F5F4A]"
              className="text-base text-[#5E4A3E] leading-relaxed"
            />
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://www.instagram.com/supriya_rangrezza/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors shadow-md"
              >
                <Instagram className="w-4 h-4" />
                <span>@supriya_rangrezza</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF5EB] text-[#231812] border border-[#E7D4BC] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors"
              >
                <span>Reserve Your Table</span>
                <ArrowRight className="w-4 h-4 text-[#C95B2B]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LEADERSHIP & VISION – ASHWANI (FOUNDER & MD) */}
      <section className="relative py-14 md:py-20 bg-[#1B120E] text-[#FAF5EC] overflow-hidden">
        <RestaurantVibeBackground variant="concierge" dark />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#E5A93B]/10 blur-3xl"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Leadership Profile & Details */}
          <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              <Briefcase className="w-3.5 h-3.5" />
              Chapter 02 · Founder &amp; Managing Director
            </span>

            <div>
              <WordReveal
                as="h2"
                text="Ashwani"
                className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight"
              />
              <p className="mt-1.5 text-sm sm:text-base uppercase tracking-[0.2em] text-[#E5A93B] font-semibold">
                Owner · Rangrezza Restaurant &nbsp;|&nbsp; Founder &amp; MD
              </p>
            </div>

            <SequentialText
              as="p"
              text="Serving as Owner of Rangrezza Restaurant and Founder & Managing Director across Gorakhpur’s signature hospitality and community spaces, Ashwani brings executive discipline from his tenure as Ex-Sr. Branch Manager at HDFC Bank into every dining room and social initiative."
              cursorClassName="bg-[#E5A93B]"
              className="text-base text-[#EEDCC8]/90 leading-relaxed"
            />

            {/* Key Credentials Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              {[
                { label: 'Leadership Role', value: 'Founder & MD' },
                { label: 'Past Background', value: 'Ex-Sr. BM @ HDFC Bank' },
                { label: 'Social Community', value: '@ashwani_rangrezza' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-2xl bg-white/[0.05] border border-[#E5A93B]/25 min-w-0"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold block">
                    {item.label}
                  </span>
                  <p className="font-display text-base sm:text-[15px] xl:text-base font-medium text-white mt-1 break-words">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Ventures Led */}
            <div className="pt-1">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#EEDCC8]/70 font-bold block mb-2.5">
                Hospitality &amp; Community Brands Led
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { handle: '@rangrezzarestaurant', url: 'https://www.instagram.com/rangrezzarestaurant/' },
                  { handle: '@rangrezza3.0', url: 'https://www.instagram.com/rangrezza3.0/' },
                  { handle: '@neuronsrestrobar', url: 'https://www.instagram.com/neuronsrestrobar/' },
                  { handle: '@jantafridge', url: 'https://www.instagram.com/jantafridge/' },
                ].map((brand) => (
                  <a
                    key={brand.handle}
                    href={brand.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-[#E5A93B] hover:text-[#1B120E] border border-white/15 text-xs text-[#FAF5EC] font-medium transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#E5A93B] group-hover:text-[#1B120E]" />
                    <span>{brand.handle}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://www.instagram.com/ashwani_rangrezza/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#E5A93B] hover:bg-[#F5B94E] text-[#1B120E] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors shadow-lg"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow @ashwani_rangrezza</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white/[0.06] hover:bg-white/15 text-white border border-white/20 px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors"
              >
                <span>Connect With Our Team</span>
                <ArrowRight className="w-4 h-4 text-[#E5A93B]" />
              </Link>
            </div>
          </div>

          {/* Executive Portrait Medallion (A.png) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.75 }}
              className="flex flex-col items-center w-full"
            >
              <div className="relative w-72 sm:w-80 aspect-square rounded-full p-2.5 bg-gradient-to-br from-[#E5A93B]/65 via-[#FAF5EC]/20 to-[#E5A93B]/35 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#120D0A]">
                  <img
                    src="/images/A.png"
                    alt="Ashwani — Owner of Rangrezza Restaurant, Founder & MD"
                    loading="lazy"
                    className="w-full h-full object-cover origin-[50%_47.6%] scale-[1.12] img-vibrant"
                  />
                </div>
                <span className="absolute bottom-5 right-5 w-10 h-10 rounded-full bg-[#1F5F4A] text-white flex items-center justify-center border-2 border-[#FAF5EC] shadow-lg">
                  <BadgeCheck className="w-5 h-5" />
                </span>
              </div>

              <div className="mt-[-18px] relative z-10 w-full max-w-xs bg-[#261A14] border border-[#E5A93B]/35 rounded-2xl px-5 py-4 text-center shadow-2xl">
                <p className="font-display text-2xl font-semibold text-white leading-tight">
                  Ashwani
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5A93B] font-semibold mt-1">
                  Founder &amp; MD · Rangrezza
                </p>
                <div className="mt-3 pt-2.5 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <span className="block text-sm font-bold text-white">197</span>
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-[#EEDCC8]/70">
                      Posts
                    </span>
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-white">3,226</span>
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-[#EEDCC8]/70">
                      Followers
                    </span>
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-white">1,094</span>
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-[#EEDCC8]/70">
                      Following
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE EVOLUTION TIMELINE (SUNLIT CREAM PALETTE) */}
      <section id="our-chronicle" className="py-12 md:py-16 bg-[#FFF9F0] text-[#231812] border-b border-[#E7D4BC]">
        <RestaurantVibeBackground variant="heritage" />
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#C95B2B] font-bold">
                Chapter 01 · Seven-Year Chronicle
              </span>
              <WordReveal
                as="h2"
                text="From One Dining Room to a Landmark"
                className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#1E1510]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {TIMELINE_CHAPTERS.map((item, idx) => (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-bold transition-all cursor-pointer border ${activeChapter === idx
                    ? 'bg-[#C95B2B] border-[#C95B2B] text-white shadow-md shadow-[#C95B2B]/25'
                    : 'bg-white border-[#E7D4BC] text-[#5E4A3E] hover:border-[#C95B2B] hover:text-[#C95B2B]'
                    }`}
                >
                  {item.year}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <TiltFrame3D className="rounded-[2rem] border border-[#E2D2B8] shadow-2xl aspect-[16/10] bg-[#1B120E]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={chapter.image}
                    src={chapter.image}
                    alt={chapter.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover img-vibrant"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
                      {chapter.era}
                    </span>
                    <p className="font-display text-2xl sm:text-3xl text-white font-semibold mt-0.5">
                      {chapter.location}
                    </p>
                  </div>
                  <span className="font-display text-4xl sm:text-5xl font-bold text-[#E5A93B]/90">
                    {chapter.year}
                  </span>
                </div>
              </TiltFrame3D>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={chapter.year}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-[2rem] p-7 sm:p-8 border border-[#E7D4BC] shadow-lg space-y-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#FAF5EB] border border-[#E7D4BC] text-[11px] uppercase tracking-[0.2em] text-[#1F5F4A] font-bold">
                      Milestone · {chapter.year}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#231812] leading-tight">
                    {chapter.title}
                  </h3>

                  <p className="text-base text-[#5E4A3E] leading-relaxed">
                    {chapter.summary}
                  </p>

                  <div className="pt-4 border-t border-[#F0E3D1] flex items-center gap-4">
                    <img
                      src={chapter.inset}
                      alt={chapter.highlight}
                      className="w-20 h-16 rounded-xl object-cover shrink-0 border border-[#E7D4BC] img-vibrant"
                    />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#C95B2B] font-bold block">
                        Signature Milestone
                      </span>
                      <p className="text-sm font-semibold text-[#231812] mt-0.5">
                        {chapter.highlight}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE GORAKHPUR DESTINATIONS – INTERACTIVE EXPANDING DECK */}
      <section className="py-12 md:py-16 bg-[#F6EFE4] text-[#231812]">
        <RestaurantVibeBackground variant="botanical" />
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-bold">
              Chapter 02 · Our Sanctuaries
            </span>
            <WordReveal
              as="h2"
              text="Three Icons Across Gorakhpur"
              className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#1E1510]"
            />
            <SequentialText
              as="p"
              text="Every Rangrezza address carries its own architectural mood — hover or select any space to preview."
              cursorClassName="bg-[#1F5F4A]"
              className="mt-2.5 text-sm sm:text-base text-[#5E4A3E]"
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-4 lg:h-[420px]">
            {DESTINATIONS.map((place, idx) => {
              const isOpen = activeDestination === idx;
              return (
                <motion.div
                  key={place.name}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveDestination(idx)}
                  onClick={() => setActiveDestination(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveDestination(idx);
                    }
                  }}
                  layout
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative rounded-[2rem] overflow-hidden cursor-pointer border border-[#E7D4BC] shadow-xl transition-all duration-500 ${isOpen ? 'lg:flex-[2.4] h-[320px] lg:h-full' : 'lg:flex-[1] h-[110px] lg:h-full'
                    }`}
                >
                  <img
                    src={place.image}
                    alt={place.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover img-vibrant"
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-400 ${isOpen
                      ? 'bg-gradient-to-t from-[#1B120E]/92 via-[#1B120E]/40 to-transparent'
                      : 'bg-[#1B120E]/65'
                      }`}
                  />

                  <div className="absolute inset-x-6 bottom-6 z-10 flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold">
                      {place.tag}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {place.name}
                    </h3>

                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-3 pt-1"
                      >
                        <p className="flex items-center gap-1.5 text-xs sm:text-sm text-[#FBE8D3]">
                          <MapPin className="w-3.5 h-3.5 text-[#E5A93B] shrink-0" />
                          <span>{place.address}</span>
                        </p>
                        <p className="text-xs sm:text-sm text-white/80">{place.detail}</p>
                        <Link
                          to={place.to}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors"
                        >
                          <span>{place.cta}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CULINARY CRAFT & ARCHITECTURE – KINETIC PARALLAX STRIP */}
      <section ref={craftRef} className="py-12 md:py-16 bg-[#FAF5EB] text-[#231812] overflow-hidden border-y border-[#E7D4BC]">
        <RestaurantVibeBackground variant="culinary" />
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C95B2B] font-bold">
              Chapter 03 · Culinary Atelier
            </span>
            <WordReveal
              as="h2"
              text="Crafted Over Flame & Heritage"
              className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#1E1510]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {CRAFT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="bg-white rounded-3xl overflow-hidden border border-[#E7D4BC] shadow-lg flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      loading="lazy"
                      className={`w-full h-full object-cover img-vibrant hover:scale-105 transition-transform duration-700 ${idx % 2 === 0 ? 'rotate-180-lr' : 'rotate-180-ud'
                        }`}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#1F5F4A] font-bold">
                      <Icon className="w-3.5 h-3.5 text-[#C95B2B]" />
                      {pillar.tag}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#231812]">{pillar.title}</h3>
                    <p className="text-sm text-[#5E4A3E] leading-relaxed">{pillar.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Counter-Gliding Photo Reels */}
        <motion.div style={{ x: track1X }} className="flex gap-4 px-4 mb-4 justify-center">
          {CRAFT_TRACK_1.map((src, idx) => (
            <div
              key={src}
              className="w-[240px] sm:w-[320px] shrink-0 aspect-[16/10] rounded-2xl overflow-hidden border border-[#E7D4BC] shadow-md"
            >
              <img src={src} alt="Rangrezza Craft" loading="lazy" className="w-full h-full object-cover img-vibrant" />
            </div>
          ))}
        </motion.div>
        <motion.div style={{ x: track2X }} className="flex gap-4 px-4 justify-center">
          {CRAFT_TRACK_2.map((src, idx) => (
            <div
              key={src}
              className="w-[240px] sm:w-[320px] shrink-0 aspect-[16/10] rounded-2xl overflow-hidden border border-[#E7D4BC] shadow-md"
            >
              <img src={src} alt="Rangrezza Hospitality" loading="lazy" className="w-full h-full object-cover img-vibrant" />
            </div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
