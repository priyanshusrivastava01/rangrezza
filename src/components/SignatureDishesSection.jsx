import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  X,
} from 'lucide-react';
import {
  SIGNATURE_DISHES,
  FULL_MENU_CATEGORIES,
  MENU_PDF_URL,
} from '../data/restaurantData';
import {
  EASE_PREMIUM,
  MOTION_FAST,
  MOTION_NORMAL,
  VIEWPORT_ONCE,
} from '../data/motionConfig';
import RestaurantVibeBackground from './RestaurantVibeBackground';

const CATEGORIES = ['All', 'Veg', 'Tandoor', 'Mains', 'Biryani', 'Desserts', 'Elixirs'];

export default function SignatureDishesSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const filteredDishes =
    activeCategory === 'All'
      ? SIGNATURE_DISHES
      : activeCategory === 'Veg'
        ? SIGNATURE_DISHES.filter((d) => d.dietary === 'Veg')
        : SIGNATURE_DISHES.filter((d) => d.category === activeCategory);

  const safeIdx = activeIdx < filteredDishes.length ? activeIdx : 0;
  const activeDish = filteredDishes[safeIdx] || SIGNATURE_DISHES[0];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + filteredDishes.length) % filteredDishes.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % filteredDishes.length);
  };

  return (
    <section
      id="signature"
      className="relative overflow-hidden bg-[#FAF5EB] text-[#1E1510] py-12 md:py-16 border-t border-[#E3D5C3]"
    >
      <RestaurantVibeBackground variant="culinary" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        {/* Section Header + Category Filters */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: EASE_PREMIUM }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#DFD1BE]"
        >
          <div>
            <span className="inline-block text-[11px] uppercase tracking-[0.28em] text-[#B84A24] font-semibold">
              Signature Menu
            </span>
            <h2 className="mt-1.5 font-display text-3xl sm:text-5xl font-medium leading-[1.04]">
              Flavor <span className="italic font-normal text-[#B84A24]">in Every</span> Bite
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="flex flex-wrap gap-1.5 sm:gap-2"
              role="group"
              aria-label="Filter dishes by category"
            >
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setActiveCategory(cat);
                      setActiveIdx(0);
                    }}
                    className={`relative px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.15em] font-semibold transition-colors cursor-pointer border ${
                      isSelected
                        ? 'border-[#1E1510] text-white'
                        : 'bg-[#FFFDF9] border-[#DFD1BE] text-[#4E3D31] hover:border-[#B84A24] hover:text-[#B84A24]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="signature-cat-pill"
                        transition={{ duration: MOTION_FAST, ease: EASE_PREMIUM }}
                        className="absolute inset-0 rounded-full bg-[#1E1510]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-2 bg-[#B84A24] hover:bg-[#9C3B1A] text-white px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Full Menu</span>
            </button>
          </div>
        </motion.div>

        {/* Balanced Editorial Dish Showcase: Mobile = Photo -> 4x2 Grid -> Details; Desktop = Photo (left) | Details + 4x2 Grid (right) */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-x-10 lg:gap-y-6 items-start">
          {/* 1. Featured Dish Photograph (Full Left Column Vertically Centered on Desktop, Top on Mobile) */}
          <div className="lg:col-span-6 lg:row-span-2 lg:self-center">
            <div className="bg-[#FFFDF9] p-2.5 sm:p-3 rounded-[26px] border border-[#DFD1BE] shadow-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#1E1510]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activeDish.id}
                    src={activeDish.image}
                    alt={`${activeDish.name} — ${activeDish.tag}`}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { clipPath: 'inset(0% 0% 0% 100%)', scale: 1.05 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE_PREMIUM }}
                    className="w-full h-full object-cover object-center img-vibrant"
                  />
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1E1510]/92 via-[#1E1510]/45 to-transparent"
                />

                <span className="absolute top-3.5 left-3.5 inline-flex items-center px-3 py-1 rounded-full bg-[#1E1510]/85 backdrop-blur-sm border border-[#E5A93B]/35 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#E5A93B]">
                  {activeDish.tag}
                </span>

                {activeDish.dietary && (
                  <span
                    className={`absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold shadow-sm ${
                      activeDish.dietary === 'Veg'
                        ? 'bg-[#FFFDF9]/95 text-[#1F5F4A]'
                        : 'bg-[#FFFDF9]/95 text-[#B84A24]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full ${
                        activeDish.dietary === 'Veg' ? 'bg-[#1F9D55]' : 'bg-[#C95B2B]'
                      }`}
                    />
                    {activeDish.dietary}
                  </span>
                )}

                <div className="absolute bottom-3.5 inset-x-4 text-left">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                    {activeDish.category}
                  </span>
                  <p className="font-display text-lg sm:text-2xl font-semibold text-[#FFF8EE] leading-snug">
                    {activeDish.name}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. 4x2 Thumbnail Grid (Directly Below Photo on Mobile, Bottom-Right on Desktop) */}
          <div
            className="lg:col-span-6 lg:col-start-7 lg:row-start-2 grid grid-cols-4 gap-2"
            role="group"
            aria-label="Select a signature dish"
          >
            {filteredDishes.map((dish, idx) => {
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={dish.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`group text-left rounded-xl p-1 border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E1510] border-[#1E1510] text-white shadow-sm'
                      : 'bg-[#FFFDF9] border-[#E5D6C3] text-[#3B2C22] hover:border-[#B84A24]'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#EFE4D4]">
                    <img
                      src={dish.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-1 px-0.5 text-[10px] font-semibold leading-tight truncate">
                    {dish.name}
                  </p>
                </button>
              );
            })}
          </div>

          {/* 3. Synchronized Dish Details (Top-Right on Desktop, Below Grid on Mobile) */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 flex flex-col justify-center space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs tracking-[0.2em] text-[#B84A24] font-bold">
                  {String(safeIdx + 1).padStart(2, '0')} / {String(filteredDishes.length).padStart(2, '0')}
                </span>
                <span className="h-3.5 w-px bg-[#DFD1BE]" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#1F5F4A] font-bold">
                  {activeDish.category}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous dish"
                  className="w-9 h-9 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] text-[#1E1510] hover:bg-[#1E1510] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next dish"
                  className="w-9 h-9 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] text-[#1E1510] hover:bg-[#1E1510] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeDish.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: MOTION_NORMAL * 0.85, ease: EASE_PREMIUM }}
                className="space-y-4"
              >
                <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1510] leading-tight">
                  {activeDish.name}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#4E3D31] max-w-lg">
                  {activeDish.description}
                </p>

                <div className="pt-1">
                  <Link
                    to="/contact#reservation"
                    className="inline-flex items-center gap-2 bg-[#1F5F4A] hover:bg-[#174938] text-white px-6 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
                  >
                    <CalendarDays className="w-4 h-4" aria-hidden="true" />
                    <span>Reserve a Table</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Complete Menu Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-[130] bg-[#231812]/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-8"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="full-menu-title"
                  initial={{ scale: 0.96, opacity: 0, y: 14 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.96, opacity: 0, y: 14 }}
                  transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl max-h-[88dvh] overflow-y-auto bg-[#FFFDF9] rounded-3xl border border-[#E7D4B0] p-5 sm:p-6 md:p-12 text-[#231812] shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close Full Menu"
                    className="sticky top-0 float-right p-2.5 rounded-full bg-[#FFF4DC] text-[#C95B2B] hover:bg-[#C95B2B] hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.3em] text-[#C95B2B] font-semibold">
                        Rangrezza 3.0 · Complete Menu
                      </span>
                      <h3 id="full-menu-title" className="mt-2 font-display text-4xl md:text-5xl font-semibold">
                        Culinary Archive
                      </h3>
                    </div>
                    <a
                      href={MENU_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#1F5F4A] hover:bg-[#174838] text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold shadow-sm transition-colors self-start"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download PDF Menu</span>
                    </a>
                  </div>

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FULL_MENU_CATEGORIES.map((cat) => (
                      <div key={cat.title} className="bg-[#FFF8EC] rounded-2xl p-5 border border-[#F0DEC0]">
                        <span className="text-[9px] uppercase tracking-[0.22em] text-[#C95B2B] font-bold">
                          {cat.group}
                        </span>
                        <h4 className="font-display text-xl font-semibold text-[#1F5F4A] mt-0.5 mb-3">
                          {cat.title}
                        </h4>
                        <ul className="space-y-2.5">
                          {cat.items.map((item) => (
                            <li
                              key={item.name}
                              className="border-b border-[#EBD8BA]/60 pb-2 last:border-0 text-xs font-medium text-[#231812] leading-relaxed"
                            >
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
