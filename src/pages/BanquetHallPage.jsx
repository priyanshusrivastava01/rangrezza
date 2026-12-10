import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import PageMeta from '../components/PageMeta';
import { BanquetHero } from '../components/banquet/BanquetIntroAndVenue';
import {
  BanquetBookingAndEnquirySection,
  BanquetCelebrationsSection,
  BanquetDecorGallerySection,
  BanquetSpacesOverviewSection,
} from '../components/banquet/BanquetStorySections';

export default function BanquetHallPage() {
  const [selectedEventType, setSelectedEventType] = useState('Marriage & Wedding');

  const scrollToEnquiry = (eventTitle) => {
    if (eventTitle) {
      setSelectedEventType(eventTitle);
    }
    document.getElementById('banquet-enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#120A07] text-[#FAF5EB] overflow-x-clip">
        <PageMeta
          title="Banquet Hall — Rangrezza Heritage & Banquet | Civil Lines, Gorakhpur"
          description="Host weddings, engagements, receptions, and milestone celebrations at Rangrezza Heritage & Banquet, Above Tata Westside, Civil Lines, Gorakhpur."
          canonicalPath="/banquet-hall"
        />
        <BanquetHero onPlanClick={() => scrollToEnquiry('Marriage & Wedding')} />
        <BanquetSpacesOverviewSection />
        <BanquetCelebrationsSection onPlanEvent={scrollToEnquiry} />
        <BanquetDecorGallerySection />
        <BanquetBookingAndEnquirySection preselectedEvent={selectedEventType} />
      </div>
    </MotionConfig>
  );
}
