import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import usePageAnimations from '../hooks/usePageAnimations';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SignatureDishesSection from '../components/SignatureDishesSection';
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
      <HeroSection
        onOpenReservation={(space) =>
          navigate('/contact#reservation', space ? { state: { preselectedSpace: space } } : undefined)
        }
      />
      <AboutSection />
      <SignatureDishesSection />
      <ExperienceSection
        onOpenReservation={(space) =>
          navigate('/contact#reservation', space ? { state: { preselectedSpace: space } } : undefined)
        }
      />
      <FounderSection />
      <TestimonialsSection />
      <ReservationSection />
    </div>
  );
}
