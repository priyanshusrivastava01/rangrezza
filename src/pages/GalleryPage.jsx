import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, X } from 'lucide-react';
import AmbienceSection from '../components/AmbienceSection';
import NeuronNetworkCanvas from '../components/motion/NeuronNetworkCanvas';
import SequentialText from '../components/motion/SequentialText';
import PageMeta from '../components/PageMeta';

const ROW_ONE = [
  { src: '/images/rangrezza-pods-real.jpg', title: 'Curved Bamboo Pods', tag: 'Rangrezza 3.0' },
  { src: '/images/rangrezza-lounge-1.jpg', title: 'Warm Backlit Dining Lounge', tag: 'Rangrezza 3.0' },
  { src: '/images/rangrezza-banquet-real.jpg', title: 'Rangrezza Banquet Dining Hall', tag: 'Rangrezza 3.0' },
  { src: '/images/rangrezza-dining-real.jpg', title: 'Main Dining Sanctuary', tag: 'Arbit 30' },
  { src: '/images/rangrezza-pods-2.jpg', title: 'Sunlit Timber Lounge', tag: 'Medical College Rd' },
];

const ROW_TWO = [
  { src: '/images/rangrezza-platter-real.jpg', title: 'Royal Tandoor Platter', tag: 'World Kitchen' },
  { src: '/images/bright-rooftop.jpg', title: 'Bougainvillea Terrace', tag: 'Ruhani Rooftop' },
  { src: '/images/dish-biryani.jpg', title: 'Copper-Handi Dum Biryani', tag: 'Awadhi Craft' },
  { src: '/images/rangrezza-niches-real.jpg', title: 'Sculpted Travertine Walls', tag: 'Interior Detail' },
  { src: '/images/gal-mocktails.jpg', title: 'Botanical Craft Elixirs', tag: 'Signature Bar' },
];

const ROW_THREE = [
  { src: '/images/dish-jalebi.jpg', title: 'Kesari Jalebi & Rabri', tag: 'Royal Dessert' },
  { src: '/images/rangrezza-lounge-1.jpg', title: 'Velvet Booth Seating', tag: 'Evening Wing' },
  { src: '/images/dish-tandoor.jpg', title: 'Live Charcoal Kebabs', tag: 'Clay Tandoor' },
  { src: '/images/rangrezza-pods-2.jpg', title: 'Intimate Bamboo Alcoves', tag: '3.0 Pods' },
  { src: '/images/dish-butter-chicken.jpg', title: 'Velvet Murgh Makhani', tag: 'House Classic' },
];

export default function GalleryPage() {
  const [lightboxItem, setLightboxItem] = useState(null);

  const scrollToGallery = () => {
    document.getElementById('ambience')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FFFDF9] text-[#1E1510] overflow-x-clip">
      <PageMeta
        title="Gallery — Interiors & Culinary Moments | Rangrezza 3.0 Gorakhpur"
        description="Browse photographs of Rangrezza 3.0's curved bamboo dining pods, Ruhani Rooftop, Grand Banquet Hall, and signature culinary creations."
        canonicalPath="/gallery"
      />
      {/* FULL-PAGE 100vh GALLERY HERO WITH FULL-WIDTH ANIMATED PHOTO WALL & ARCHITECTURAL MOTION */}
      <section className="relative h-screen min-h-[680px] w-full flex items-center justify-center overflow-hidden bg-[#1B120E] text-[#FFF8EE] pt-20">
        {/* Background Layer 1: Full-Bleed 3-Row Counter-Gliding Photography Wall */}
        <div className="absolute inset-0 flex flex-col justify-between gap-3 py-3 opacity-55">
          {/* Row 1: Smooth Leftward Glide */}
          <div className="overflow-hidden flex-1 flex items-center">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
              className="flex gap-3 w-max h-full"
            >
              {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((item, idx) => (
                <button
                  key={item.title + idx}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative h-[28vh] min-h-[160px] aspect-[16/10] rounded-xl overflow-hidden border border-[#E5A93B]/25 shrink-0 cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Smooth Rightward Glide */}
          <div className="overflow-hidden flex-1 flex items-center">
            <motion.div
              animate={{ x: ['-50%', '0%'] }}
              transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
              className="flex gap-3 w-max h-full"
            >
              {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((item, idx) => (
                <button
                  key={item.title + idx}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative h-[28vh] min-h-[160px] aspect-[16/10] rounded-xl overflow-hidden border border-[#C95B2B]/30 shrink-0 cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              ))}
            </motion.div>
          </div>

          {/* Row 3: Smooth Leftward Glide */}
          <div className="overflow-hidden flex-1 flex items-center">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="flex gap-3 w-max h-full"
            >
              {[...ROW_THREE, ...ROW_THREE, ...ROW_THREE].map((item, idx) => (
                <button
                  key={item.title + idx}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative h-[28vh] min-h-[160px] aspect-[16/10] rounded-xl overflow-hidden border border-[#E5A93B]/25 shrink-0 cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Background Layer 2: Warm Architectural Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(27,18,14,0.82)_0%,rgba(27,18,14,0.45)_55%,rgba(27,18,14,0.85)_100%)]"
        />

        {/* Animated Architectural Corner Hairlines */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-30%', '130%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-24 left-0 w-1/2 h-px bg-gradient-to-r from-transparent via-[#E5A93B]/65 to-transparent"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: ['130%', '-30%'] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-12 left-0 w-1/2 h-px bg-gradient-to-r from-transparent via-[#C95B2B]/65 to-transparent"
        />

        {/* Centered Editorial Title Plaque Over Full-Bleed Animated Wall */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-2xl mx-4 sm:mx-auto px-7 py-9 sm:px-12 sm:py-12 rounded-3xl bg-[#1B120E]/78 backdrop-blur-md border border-[#E5A93B]/35 text-center shadow-2xl"
        >
          <div className="flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-semibold mb-4">
            <span className="w-6 h-px bg-[#E5A93B]" />
            <span>Visual Tour · Spaces &amp; Plates</span>
            <span className="w-6 h-px bg-[#E5A93B]" />
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.02] text-[#FFF8EE]">
            Rangrezza <span className="italic font-normal text-[#E5A93B]">Gallery</span>
          </h1>

          <SequentialText
            as="p"
            immediate
            delay={0.25}
            text="Bamboo dining pods, twilight terrace lanterns, travertine walls, and plated copper-handi artistry across Gorakhpur."
            className="mt-4 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed max-w-lg mx-auto"
          />

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={scrollToGallery}
              className="inline-flex items-center gap-2.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
            >
              <span>Explore Full Gallery</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#E5A93B]/85">
          <span className="text-[9px] uppercase tracking-[0.32em] font-semibold">
            Tap any background frame to preview
          </span>
        </div>
      </section>

      {/* Lightbox for Background Exhibition Photos */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          >
            <div onClick={(e) => e.stopPropagation()} className="relative max-w-4xl w-full">
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxItem(null)}
                className="absolute top-3 right-3 sm:-top-5 sm:-right-5 w-10 h-10 rounded-full bg-[#C95B2B] text-white flex items-center justify-center shadow-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#15100C]">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="w-full max-h-[80vh] object-contain"
                />
              </div>
              <div className="mt-4 text-white">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-semibold">
                  {lightboxItem.tag}
                </span>
                <p className="font-display text-2xl font-medium mt-0.5">{lightboxItem.title}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AmbienceSection />
    </div>
  );
}
