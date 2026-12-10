import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, CalendarDays, ChevronLeft, ChevronRight, Download, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { SIGNATURE_DISHES, MARQUEE_DISHES, FULL_MENU_CATEGORIES, MENU_PDF_URL } from '../data/restaurantData';
import { DURATION_FEEDBACK, DURATION_TRANSITION, EASE_EDITORIAL, VIEWPORT_ONCE } from '../data/motionConfig';
import SequentialText from './motion/SequentialText';
import RestaurantVibeBackground from './RestaurantVibeBackground';

const CATEGORIES = ['All', 'Biryani', 'Tandoor', 'Mains', 'Desserts', 'Elixirs'];

export default function SignatureDishesSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [cart, setCart] = useState({});
  const [bagOpen, setBagOpen] = useState(false);
  const trackRef = useRef(null);

  useEffect(() => {
    if (!bagOpen && !menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setBagOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bagOpen, menuOpen]);

  const parsePrice = (p) => Number(String(p || '').replace(/[^\d]/g, '')) || 0;

  const updateCart = (dish, delta) => {
    setCart((prev) => {
      const currentQty = prev[dish.id]?.qty || 0;
      const nextQty = currentQty + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[dish.id];
        return copy;
      }
      return { ...prev, [dish.id]: { dish, qty: nextQty } };
    });
  };

  const cartItems = Object.values(cart);
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + parsePrice(item.dish.price) * item.qty, 0);

  const buildWhatsAppOrderUrl = () => {
    const lines = cartItems.map(
      (item) => `• ${item.dish.name} x${item.qty} (${item.dish.price})`
    );
    const msg = `Hello Rangrezza 3.0! I would like to order:\n${lines.join('\n')}\nTotal: ₹${cartTotal}`;
    return `https://wa.me/916394752711?text=${encodeURIComponent(msg)}`;
  };

  const filteredDishes =
    activeCategory === 'All'
      ? SIGNATURE_DISHES
      : SIGNATURE_DISHES.filter((d) => d.category === activeCategory);

  const scrollTrack = (dir) => {
    if (!trackRef.current) return;
    const cardWidth = 340;
    trackRef.current.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
    setActiveSlide((prev) =>
      (prev + dir + filteredDishes.length) % filteredDishes.length
    );
  };

  return (
    <section
      id="signature"
      className="relative overflow-hidden bg-[#FAF5EB] text-[#1E1510] py-12 md:py-16 border-t border-[#E3D5C3]"
    >
      <RestaurantVibeBackground variant="culinary" />
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Sticky Editorial Column (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="lg:col-span-4"
          >
            <span className="inline-block text-[11px] uppercase tracking-[0.28em] text-[#B84A24] font-semibold">
              Signature Menu
            </span>

            <h2 className="mt-3 font-display text-5xl sm:text-6xl font-medium leading-[0.98] text-[#1E1510]">
              Flavor <br />
              <span className="italic font-normal text-[#B84A24]">in Every</span> Bite
            </h2>

            <SequentialText
              as="p"
              text="Copper-handi dum biryanis, live-charcoal kebabs, and saffron-kissed desserts crafted fresh for every table."
              cursorClassName="bg-[#B84A24]"
              className="mt-5 text-base leading-[1.7] text-[#4E3D31] max-w-sm"
            />

            {/* Category Filter Pills */}
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter dishes by category">
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setActiveCategory(cat);
                      setActiveSlide(0);
                    }}
                    className={`relative px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer border ${
                      isSelected
                        ? 'border-[#1E1510] text-white'
                        : 'bg-[#FFFDF9] border-[#DFD1BE] text-[#4E3D31] hover:border-[#B84A24] hover:text-[#B84A24]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="signature-cat-pill"
                        transition={{ duration: DURATION_FEEDBACK, ease: EASE_EDITORIAL }}
                        className="absolute inset-0 rounded-full bg-[#1E1510]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Action CTA + Carousel Controls */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="inline-flex items-center gap-2.5 bg-[#B84A24] hover:bg-[#9C3B1A] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Full Menu</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll dishes left"
                  className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] text-[#1E1510] hover:bg-[#1E1510] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll dishes right"
                  className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] text-[#1E1510] hover:bg-[#1E1510] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Indicator */}
            <div className="mt-6 flex items-center gap-2">
              {filteredDishes.map((d, i) => (
                <span
                  key={d.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === activeSlide ? 'w-7 bg-[#B84A24]' : 'w-2 bg-[#D4C3AE]'
                    }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Horizontal Architectural Dish Cards (8 cols) */}
          <div className="lg:col-span-8">
            <div
              ref={trackRef}
              className="flex flex-col gap-6 sm:flex-row sm:gap-5 sm:overflow-x-auto pb-4 pt-2 px-1 sm:snap-x sm:snap-mandatory scroll-smooth no-scrollbar"
              style={{ scrollbarWidth: 'none' }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredDishes.map((dish, idx) => (
                  <motion.article
                    key={dish.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: DURATION_TRANSITION,
                      delay: Math.min(idx * 0.04, 0.16),
                      ease: EASE_EDITORIAL,
                    }}
                    className="w-full sm:w-[300px] lg:w-[calc((100%-2.5rem)/3)] shrink-0 sm:snap-start bg-[#FFFDF9] rounded-2xl overflow-hidden shadow-md border border-[#DFD1BE] flex flex-col justify-between group"
                  >
                  <div className="relative p-2.5 bg-[#F4ECE0]/65">
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1F5F4A]">
                        {dish.tag}
                      </span>
                      {dish.price && (
                        <span className="text-xs font-bold text-[#1E1510]">
                          {dish.price}
                        </span>
                      )}
                    </div>

                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#1E1510]">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center img-vibrant transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  {/* Clean White Info Footer */}
                  <div className="p-5 bg-white">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#C95B2B] font-bold">
                      {dish.category}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#231812] leading-snug">
                      {dish.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C4636] line-clamp-2">
                      {dish.description}
                    </p>
                    {(dish.dietary || (dish.allergens && dish.allergens.length > 0)) && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {dish.dietary && (
                          <span className="px-2 py-0.5 rounded-full bg-[#F4ECE0] text-[10px] font-semibold text-[#1F5F4A]">
                            {dish.dietary}
                          </span>
                        )}
                        {dish.allergens?.map((allergen) => (
                          <span
                            key={allergen}
                            className="px-2 py-0.5 rounded-full bg-[#FFF0E6] text-[10px] font-semibold text-[#B84A24]"
                          >
                            Contains {allergen}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 pt-3 border-t border-[#F3E5CE] flex items-center justify-between gap-2">
                      {cart[dish.id] ? (
                        <div className="inline-flex items-center gap-2 bg-[#FFF1E6] border border-[#C95B2B]/30 rounded-full px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateCart(dish, -1)}
                            aria-label={`Remove one ${dish.name}`}
                            className="w-6 h-6 rounded-full bg-white text-[#C95B2B] flex items-center justify-center shadow-xs hover:bg-[#C95B2B] hover:text-white transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-[#231812] min-w-[16px] text-center">
                            {cart[dish.id].qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCart(dish, 1)}
                            aria-label={`Add one ${dish.name}`}
                            className="w-6 h-6 rounded-full bg-[#C95B2B] text-white flex items-center justify-center shadow-xs hover:bg-[#B0491E] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateCart(dish, 1)}
                          className="inline-flex items-center gap-1.5 bg-[#1F5F4A] hover:bg-[#174938] text-white px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.14em] font-bold transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Order</span>
                        </button>
                      )}

                      {cartCount > 0 ? (
                        <button
                          type="button"
                          onClick={() => setBagOpen(true)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#C95B2B] hover:underline cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Bag ({cartCount})</span>
                        </button>
                      ) : (
                        <Link
                          to="/contact#reservation"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B84A24] hover:underline"
                        >
                          <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reserve</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom World-Kitchen Architectural Strip */}
        <div className="mt-12 pt-8 border-t border-[#DFD1BE]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {MARQUEE_DISHES.map((dish, idx) => (
              <div
                key={dish.id}
                className="group relative overflow-hidden rounded-xl bg-[#FFFDF9] p-1.5 border border-[#DFD1BE] shadow-xs"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full object-cover img-vibrant transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1510]/80 via-transparent to-transparent" />
                  <p className="absolute bottom-2.5 left-2.5 right-2.5 font-display text-sm text-white font-medium leading-tight">
                    {dish.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Order Bag Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {bagOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[130] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setBagOpen(false)}
              >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="order-bag-title"
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FFFDF9] text-[#231812] rounded-3xl p-6 shadow-2xl border border-[#E7D4BC]"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#EFE0C4]">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#C95B2B]" aria-hidden="true" />
                  <h3 id="order-bag-title" className="font-display text-2xl font-semibold">Your Rangrezza Order</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close order bag"
                  className="w-8 h-8 rounded-full bg-[#F6EFE4] flex items-center justify-center text-[#231812] hover:bg-[#C95B2B] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {cartItems.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#5C4636]">
                  Your order bag is empty. Add signature dishes to begin.
                </p>
              ) : (
                <>
                  <ul className="my-4 space-y-3 max-h-64 overflow-y-auto pr-1">
                    {cartItems.map(({ dish, qty }) => (
                      <li key={dish.id} className="flex items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-[#EFE0C4]">
                        <div>
                          <p className="font-semibold text-sm text-[#231812]">{dish.name}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateCart(dish, -1)}
                            aria-label={`Remove one ${dish.name}`}
                            className="w-7 h-7 rounded-full bg-[#F6EFE4] flex items-center justify-center text-[#231812] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="text-xs font-bold min-w-[18px] text-center">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCart(dish, 1)}
                            aria-label={`Add one ${dish.name}`}
                            className="w-7 h-7 rounded-full bg-[#C95B2B] text-white flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-[#EFE0C4] flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#5C4636] font-bold">Items</span>
                    <span className="font-display text-2xl font-bold text-[#1F5F4A]">{cartCount}</span>
                  </div>

                  <a
                    href={buildWhatsAppOrderUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#1F9D55] hover:bg-[#178244] text-white py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-lg transition-colors"
                  >
                    <span>Place Order on WhatsApp</span>
                  </a>
                </>
              )}
            </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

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
                  initial={{ scale: 0.94, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.94, opacity: 0, y: 20 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
                        <li key={item.name} className="border-b border-[#EBD8BA]/60 pb-2 last:border-0 text-xs font-medium text-[#231812] leading-relaxed">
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
