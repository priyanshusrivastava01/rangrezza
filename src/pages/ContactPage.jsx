import React, { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowDown, MapPin, Phone } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import usePageAnimations from '../hooks/usePageAnimations';
import KineticPageHero from '../components/motion/KineticPageHero';
import CinematicImageSlider from '../components/motion/CinematicImageSlider';
import ReservationSection from '../components/ReservationSection';
import { BRAND_INFO } from '../data/restaurantData';

export default function ContactPage() {
  const pageRef = useRef(null);
  const location = useLocation();
  const preselectedSpace = location.state?.preselectedSpace || '';
  usePageAnimations(pageRef);

  return (
    <div ref={pageRef} className="relative overflow-x-clip">
      <PageMeta
        title="Contact & Reserve — Rangrezza 3.0 | Gorakhpur"
        description="Reserve a dining pod, rooftop table, or banquet enquiry at Rangrezza 3.0, 2nd Floor, Arbit 30, Medical College Road, Gorakhpur."
        canonicalPath="/contact"
      />
      <KineticPageHero
        layout="concierge-split"
        variant="concierge"
        bgBase="#0F211B"
        scrimGradient="linear-gradient(to bottom, rgba(15,33,27,0.74), rgba(24,51,41,0.38), rgba(11,23,19,0.90))"
        accentColor="#E5A93B"
        secondaryAccent="#6EE7B7"
        canvasProps={{
          palette: ['#E5A93B', '#6EE7B7', '#FFF8EE'],
          density: 0.00008,
          maxNodes: 60,
        }}
        pillIcon={MapPin}
        pillText="2nd Floor, Arbit 30 · Medical College Road"
        titleLeading="Visit &"
        titleHighlight="Reserve"
        subtitle="Book a sculptural bamboo dining pod, enquire about our grand celebration hall, or connect directly with our Gorakhpur concierge."
        primaryCta={{
          label: 'Reserve Your Table',
          icon: ArrowDown,
          onClick: () => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' }),
          textColor: '#0F211B',
        }}
        secondaryCta={{
          label: `Call ${BRAND_INFO.phone}`,
          icon: Phone,
          href: `tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`,
        }}
        metaItems={[
          { strong: BRAND_INFO.hours.dining, label: 'Dining Hours' },
          { strong: BRAND_INFO.hours.rooftop, label: 'Ruhani Rooftop' },
          { strong: '3 Venues', label: 'Across Gorakhpur' },
        ]}
        frames={[
          { src: '/images/rangrezza-dining-real.jpg', label: 'Arbit 30 Flagship Dining', meta: 'Medical College Road' },
          { src: '/images/bright-rooftop.jpg', label: 'Ruhani Evening Terrace', meta: 'Open-Air Rooftop Wing' },
          { src: '/images/neurons-burgundy.jpg', label: 'Neurons RestroBar', meta: 'At Arbit 2 · Park Road' },
        ]}
        reelImages={[
          '/images/rangrezza-dining-real.jpg',
          '/images/rangrezza-pods-2.jpg',
          '/images/bright-rooftop.jpg',
          '/images/rangrezza-dining-real.jpg',
          '/images/neurons-burgundy.jpg',
        ]}
        marqueeTags={[
          'Arbit 30 · Medical College Road',
          'Civil Lines Heritage Dining',
          'Park Road Neurons RestroBar',
          'Direct Table Concierge',
          BRAND_INFO.phone,
          'Open Daily 11:30 AM – 11:30 PM',
        ]}
      />
      <CinematicImageSlider
        effect="zoom-fade"
        heightClass="h-[340px] sm:h-[440px]"
        slides={[
          { eyebrow: 'Arbit 30 · Medical College Rd', title: 'Reserve Your Dining Pod', subtitle: 'Open daily 11:30 AM – 11:30 PM.', image: '/images/rangrezza-dining-real.jpg' },
          { eyebrow: 'Ruhani Rooftop', title: 'Evening Terrace Tables', subtitle: 'Open 5:00 PM – 12:00 AM beneath the stars.', image: '/images/bright-rooftop.jpg' },
        ]}
      />
      <ReservationSection preselectedSpace={preselectedSpace} />
    </div>
  );
}











