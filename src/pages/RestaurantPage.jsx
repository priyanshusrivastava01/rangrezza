import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, Download, Search, UtensilsCrossed } from 'lucide-react';
import usePageAnimations from '../hooks/usePageAnimations';
import KineticPageHero from '../components/motion/KineticPageHero';
import SignatureDishesSection from '../components/SignatureDishesSection';
import ChefSpecialSection from '../components/ChefSpecialSection';
import CulinaryPocketShowcase from '../components/motion/CulinaryPocketShowcase';
import CinematicImageSlider from '../components/motion/CinematicImageSlider';
import RestaurantVibeBackground from '../components/RestaurantVibeBackground';
import PageMeta from '../components/PageMeta';
import { BRAND_INFO, FULL_MENU_CATEGORIES, MENU_PDF_URL } from '../data/restaurantData';

const MENU_GROUPS = ['All', 'Drinks & Shakes', 'Quick Bites & World', 'Tandoor & Kebabs', 'Chinese', 'Indian Mains', 'Breads, Biryani & Sweets'];

export default function RestaurantPage() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  usePageAnimations(pageRef);
  const [group, setGroup] = useState('All');
  const [query, setQuery] = useState('');

  const visibleCats = FULL_MENU_CATEGORIES.filter((c) => {
    const matchesGroup = group === 'All' || c.group === group;
    const q = query.trim().toLowerCase();
    if (!q) return matchesGroup;
    const matchesTitle = c.title.toLowerCase().includes(q) || c.group.toLowerCase().includes(q);
    const matchesItem = c.items.some((i) => i.name.toLowerCase().includes(q));
    return matchesGroup && (matchesTitle || matchesItem);
  });

  return (
    <div ref={pageRef} className="relative overflow-x-clip">
      <PageMeta
        title="Signature Menu — Rangrezza 3.0 | Gorakhpur"
        description="Explore Rangrezza 3.0's signature menu: copper-handi dum biryanis, charcoal tandoor kebabs, world kitchen plates, smoked saffron elixirs, and royal desserts."
        canonicalPath="/menu"
      />
      <KineticPageHero
        layout="floating-triptych"
        variant="culinary"
        frameShape="pill-top"
        bgBase="#26130C"
        scrimGradient="linear-gradient(to bottom, rgba(38,19,12,0.74), rgba(56,28,16,0.40), rgba(26,13,8,0.90))"
        accentColor="#F6AA28"
        secondaryAccent="#C95B2B"
        canvasProps={{
          palette: ['#F6AA28', '#C95B2B', '#FDE68A'],
          density: 0.000085,
          maxNodes: 68,
        }}
        pillIcon={UtensilsCrossed}
        pillText="Fine Dining & World Kitchen"
        titleLeading="Rangrezza"
        titleHighlight="Menu"
        subtitle="From Mocktails, Shakes, Soups, Pizzas & Sizzlers to Clay-Oven Tandoor, Chinese Platters, Royal Curries, Biryanis & Desserts."
        primaryCta={{
          label: 'Download Menu (PDF)',
          icon: Download,
          href: MENU_PDF_URL,
          external: true,
          textColor: '#26130C',
        }}
        secondaryCta={{
          label: 'Explore Categories',
          icon: ArrowDown,
          onClick: () => document.getElementById('menu-categories')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        metaItems={[
          { strong: '150+', label: 'Signature Dishes' },
          { strong: 'Copper-Handi', label: 'Awadhi Craft' },
          { strong: BRAND_INFO.hours.dining, label: '' },
        ]}
        frames={[
          { src: '/images/rangrezza-platter-real.jpg', label: 'Grand Tandoor Platter', meta: 'Live Charcoal Clay Oven' },
          { src: '/images/dish-biryani.jpg', label: 'Copper-Handi Dum Biryani', meta: 'Slow-Sealed Saffron' },
          { src: '/images/rangrezza-sizzler-real.jpg', label: 'World Kitchen Sizzlers', meta: 'Wok & Global Plates' },
        ]}
        reelImages={[
          '/images/rangrezza-platter-real.jpg',
          '/images/dish-biryani.jpg',
          '/images/rangrezza-tandoor-real.jpg',
          '/images/rangrezza-sizzler-real.jpg',
          '/images/dish-jalebi.jpg',
          '/images/dish-butter-chicken.jpg',
        ]}
        marqueeTags={[
          'Mocktails & Artisanal Shakes',
          'Live Clay Tandoor',
          'Copper-Handi Biryanis',
          'Wok & World Sizzlers',
          'Kesari Jalebi & Rabri',
          'Full Dine-In World Kitchen',
        ]}
      />

      <SignatureDishesSection />
      <CinematicImageSlider
        effect="slide-right"
        slides={[
          { eyebrow: 'Live Charcoal', title: 'Tandoori Kebabs & Grand Platters', subtitle: 'Freshly blistered in our live clay tandoor.', image: '/images/rangrezza-tandoor-real.jpg' },
          { eyebrow: 'Sizzling Hot', title: 'World Kitchen Sizzlers & Wok', subtitle: 'Served tableside with aromatic sauces.', image: '/images/rangrezza-sizzler-real.jpg' },
          { eyebrow: 'Royal Sweets', title: 'Kesari Jalebi & Saffron Rabri', subtitle: 'Crisp golden spirals over cardamom rabri.', image: '/images/dish-jalebi.jpg' },
        ]}
      />

      {/* Compact Tabbed Full Menu & Celebrations Strip */}
      <section id="menu-categories" className="relative overflow-hidden bg-[#FFF9EE] text-[#231812] py-8 md:py-12 border-t border-[#EFE0C4]">
        <RestaurantVibeBackground variant="culinary" />
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-5 border-b border-[#E7D4B0]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C95B2B] font-semibold">
                Complete Restaurant Menu
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold">
                Explore Every Category
              </h2>
            </div>

            <a
              href={MENU_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold shadow-md transition-colors self-start"
            >
              <Download className="w-4 h-4" />
              <span>Download Restaurant Menu (PDF)</span>
            </a>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter menu categories">
              {MENU_GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={group === g}
                  onClick={() => setGroup(g)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    group === g
                      ? 'bg-[#1F5F4A] text-white shadow-sm'
                      : 'bg-white text-[#3B2C22] border border-[#E7D4B0] hover:bg-[#FFF1D0]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="w-4 h-4 text-[#7A5E4B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <label htmlFor="menu-category-search" className="sr-only">
                Search menu dishes or categories
              </label>
              <input
                id="menu-category-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes or category..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E7D4B0] text-xs text-[#231812] placeholder:text-[#7A5E4B] focus:outline-none focus:border-[#C95B2B]"
              />
            </div>
          </div>

          {visibleCats.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#EFE0C4] bg-white p-8 text-center">
              <p className="font-display text-2xl text-[#231812]">No matching dishes found</p>
              <p className="mt-2 text-sm text-[#5C4636]">
                Try clearing your search or selecting &ldquo;All&rdquo; categories.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleCats.map((cat) => (
                <article
                  key={cat.title}
                  className="group overflow-hidden rounded-2xl border border-[#EFE0C4] bg-white shadow-sm flex flex-col"
                >
                  <div className="p-2">
                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#FAF5EB]">
                      <img
                        src={cat.image}
                        alt={`${cat.title} — Rangrezza 3.0 menu category`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="px-5 pt-2 pb-5 flex-1 flex flex-col">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#C95B2B] font-bold">
                      {cat.group}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#1F5F4A]">
                      {cat.title}
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs text-[#3B2C22] leading-relaxed">
                      {cat.items.map((item) => (
                        <li
                          key={item.name}
                          className="border-b border-[#F3E5CE] pb-1.5 last:border-0 flex items-baseline justify-between gap-2"
                        >
                          <span>{item.name}</span>
                          {item.price && (
                            <span className="font-semibold text-[#1E1510] shrink-0">{item.price}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CulinaryPocketShowcase />
      <ChefSpecialSection onOpenReservation={() => navigate('/contact#reservation', { state: { preselectedSpace: '04 Guests · Table' } })} />
    </div>
  );
}
