import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, Calendar, Sparkles } from 'lucide-react';
import KineticPageHero from '../components/motion/KineticPageHero';
import BanquetAndRooftopSection from '../components/BanquetAndRooftopSection';
import TestimonialsSection from '../components/TestimonialsSection';
import { BRAND_INFO } from '../data/restaurantData';
import PageMeta from '../components/PageMeta';

export default function RuhaniRooftopPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#FFFDF9] text-[#1E1510] overflow-x-clip">
      <PageMeta
        title="Ruhani Rooftop — Open-Air Terrace | Rangrezza 3.0 Gorakhpur"
        description="Ruhani Rooftop at Rangrezza 3.0, Arbit 30, Gorakhpur — open-sky pergola dining, brass pendant lanterns, and charcoal grill evenings."
        canonicalPath="/ruhani-rooftop"
      />
      <KineticPageHero
        layout="rooftop-vista"
        variant="twilight"
        bgBase="#0F1D1F"
        scrimGradient="linear-gradient(to bottom, rgba(15,29,31,0.72), rgba(23,44,46,0.38), rgba(11,20,21,0.90))"
        accentColor="#E5A93B"
        secondaryAccent="#34D399"
        canvasProps={{
          palette: ['#E5A93B', '#34D399', '#FEF08A'],
          density: 0.00008,
          maxNodes: 62,
          linkDistance: 165,
        }}
        pillIcon={Sparkles}
        pillText="Open-Air Bougainvillea Terrace"
        titleLeading="Ruhani"
        titleHighlight="Rooftop"
        subtitle="Brass pendant lanterns, open-sky pergola seating, and charcoal grill evenings from 5:00 PM to Midnight under the Gorakhpur sky."
        primaryCta={{
          label: 'Reserve Terrace Table',
          icon: Calendar,
          onClick: () => navigate('/contact#reservation', { state: { preselectedSpace: 'Ruhani Rooftop' } }),
          textColor: '#0F1D1F',
        }}
        secondaryCta={{
          label: 'Explore Rooftop',
          icon: ArrowDown,
          onClick: () => document.getElementById('rooftop-spaces')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        metaItems={[
          { strong: BRAND_INFO.hours.rooftop, label: 'Evening Hours' },
          { strong: 'Open-Sky', label: 'Acoustic Pergola' },
          { strong: 'Arbit 30', label: 'Medical College Rd' },
        ]}
        frames={[
          { src: '/images/rangrezza-lounge-1.jpg', label: 'Warm Evening Lounge', meta: 'Sunlit & Twilight Deck' },
          { src: '/images/rangrezza-dining-real.jpg', label: 'Backlit Sanctuary', meta: 'Warm Evening Glow' },
          { src: '/images/rangrezza-lounge-2.jpg', label: 'Twilight Charcoal Grill', meta: '05:00 PM – 12:00 AM' },
        ]}
        reelImages={[
          '/images/rangrezza-lounge-1.jpg',
          '/images/rangrezza-dining-real.jpg',
          '/images/rangrezza-lounge-2.jpg',
          '/images/experience-cocktail.jpg',
          '/images/rangrezza-platter-real.jpg',
        ]}
        marqueeTags={[
          'Ruhani Open-Air Terrace',
          'Bougainvillea Pergola',
          'Brass Lantern Evenings',
          'Live Charcoal Grills',
          '05:00 PM – 12:00 AM',
          'Arbit 30 Rooftop · Gorakhpur',
        ]}
      />

      <div id="rooftop-spaces">
        <BanquetAndRooftopSection onOpenReservation={(space) => navigate('/contact#reservation', { state: { preselectedSpace: space || 'Ruhani Rooftop' } })} />
      </div>
      <TestimonialsSection />
    </div>
  );
}
