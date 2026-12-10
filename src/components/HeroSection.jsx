import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarDays, Sparkles } from 'lucide-react';
import KineticPageHero from './motion/KineticPageHero';
import { BRAND_INFO } from '../data/restaurantData';

export default function HeroSection({ onOpenReservation }) {
  const navigate = useNavigate();

  return (
    <KineticPageHero
      layout="split-arched"
      variant="heritage"
      bgBase="#1E110B"
      scrimGradient="linear-gradient(to bottom, rgba(30,17,11,0.78), rgba(44,24,15,0.44), rgba(20,11,7,0.92))"
      accentColor="#E5A93B"
      secondaryAccent="#C95B2B"
      canvasProps={{
        palette: ['#E5A93B', '#C95B2B', '#FFF8EE'],
        density: 0.00008,
        maxNodes: 62,
      }}
      pillIcon={Sparkles}
      pillText={`${BRAND_INFO.city} · Est. ${BRAND_INFO.established}`}
      titleLeading="Where Indian Heritage"
      titleHighlight="Meets Fine Dining"
      subtitle="Sculpted wooden dining pods at Arbit 30, copper-handi Awadhi flavours, and open-air Ruhani Rooftop evenings in Gorakhpur."
      primaryCta={{
        label: 'Reserve a Table',
        icon: CalendarDays,
        onClick: () => onOpenReservation?.(),
        textColor: '#1E110B',
      }}
      secondaryCta={{
        label: 'Explore Menu',
        icon: ArrowRight,
        onClick: () => navigate('/menu'),
      }}
      metaItems={[
        { strong: 'Arbit 30', label: 'Medical College Rd' },
        { strong: BRAND_INFO.hours.dining, label: 'Dining Hours' },
        { strong: BRAND_INFO.hours.rooftop, label: 'Ruhani Rooftop' },
      ]}
      frames={[
        {
          src: '/images/rangrezza-pods-2.jpg',
          bgSrc: '/images/rangrezza-dining-real.jpg',
          label: 'Sculptural Dining Pods',
          meta: 'Rangrezza 3.0 · Arbit 30',
        },
        {
          src: '/images/dish-tandoor.jpg',
          bgSrc: '/images/rangrezza-pods-real.jpg',
          label: 'Tandoori Paneer ke Sholay',
          meta: 'Pure Veg · Charcoal Smoke',
        },
        {
          src: '/images/rangrezza-lounge-1.jpg',
          bgSrc: '/images/banquet-seating.jpg',
          label: 'Heritage Lounge & Dining',
          meta: 'Warm Backlit Sanctuary',
        },
      ]}
      reelImages={[
        '/images/rangrezza-pods-2.jpg',
        '/images/dish-tandoor.jpg',
        '/images/rangrezza-lounge-1.jpg',
        '/images/banquet-seating.jpg',
        '/images/dish-jalebi.jpg',
        '/images/rangrezza-dining-real.jpg',
      ]}
      marqueeTags={[
        'Rangrezza 3.0 · Gorakhpur',
        '2nd Floor, Arbit 30 · Medical College Road',
        'Sculptural Wooden Dining Pods',
        'Veg & Non-Veg Awadhi Kitchen',
        'Tandoori Paneer ke Sholay & Soya Chaap',
        `Open Daily ${BRAND_INFO.hours.dining}`,
      ]}
    />
  );
}
