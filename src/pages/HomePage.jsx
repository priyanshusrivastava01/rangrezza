import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import usePageAnimations from '../hooks/usePageAnimations';
import HeroSection from '../components/HeroSection';
import EditorialTicker from '../components/EditorialTicker';
import AboutSection from '../components/AboutSection';
import SignatureDishesSection from '../components/SignatureDishesSection';
import CulinaryPocketShowcase from '../components/motion/CulinaryPocketShowcase';
import CinematicImageSlider from '../components/motion/CinematicImageSlider';
import ExperienceSection from '../components/ExperienceSection';
import FounderSection from '../components/FounderSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ReservationSection from '../components/ReservationSection';

export default function HomePage() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  usePageAnimations(pageRef);

  return (
    <div ref={pageRef}>
      <PageMeta
        title="RANGREZZA 3.0 — Sunlit Fine Dining, Rooftop & Banquet Hall in Gorakhpur"
        description="Rangrezza 3.0 in Gorakhpur — Redefining dining since 2018. Discover sunlit dining pods at Arbit 30, Ruhani Rooftop, Neurons RestroBar, Janta Fridge, and grand celebrations."
        canonicalPath="/"
      />
      <HeroSection onOpenReservation={(space) => navigate('/contact#reservation', space ? { state: { preselectedSpace: space } } : undefined)} />
      <EditorialTicker />
      <AboutSection />
      <CinematicImageSlider
        effect="slide-left"
        slides={[
          { eyebrow: 'Rangrezza 3.0', title: 'Sculptural Timber Dining Pods', subtitle: 'Intimate curved architecture at Arbit 30, Gorakhpur.', image: '/images/bright-hero.jpg' },
          { eyebrow: 'World Kitchen', title: 'Copper-Handi Awadhi Dum Biryani', subtitle: 'Slow-sealed saffron basmati & charcoal-kissed kebabs.', image: '/images/dish-biryani.jpg' },
          { eyebrow: 'Ruhani Rooftop', title: 'Open-Air Twilight Terrace', subtitle: 'Brass pendant lanterns beneath Gorakhpur’s evening sky.', image: '/images/ambience-rooftop.jpg' },
        ]}
      />
      <SignatureDishesSection />
      <CulinaryPocketShowcase />
      <ExperienceSection onOpenReservation={(space) => navigate('/contact#reservation', space ? { state: { preselectedSpace: space } } : undefined)} />
      <FounderSection />
      <TestimonialsSection />
      <ReservationSection />
    </div>
  );
}
