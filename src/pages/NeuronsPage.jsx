import React, { useState } from 'react';
import PageMeta from '../components/PageMeta';
import {
  NeuronsHero,
  WhatCanYouDoSection,
  WhatIsNeuronsSection,
} from '../components/neurons/NeuronsHeroAndStory';
import {
  ExploreExperienceSection,
  FoodAndBeverageSections,
} from '../components/neurons/NeuronsJourneyAndMenu';
import {
  AtmosphereParallaxSection,
  CelebrationsSection,
  EditorialGallerySection,
  WhyChooseNeuronsSection,
} from '../components/neurons/NeuronsAtmosphereAndGallery';
import {
  LocationAndVisitSection,
  NeuronsEnquirySection,
} from '../components/neurons/NeuronsVisitAndEnquiry';

export default function NeuronsPage() {
  const [enquiryPurpose, setEnquiryPurpose] = useState('Casual Dining & Drinks');

  const handleSelectCelebration = (purpose) => {
    setEnquiryPurpose(purpose);
    document.getElementById('neurons-enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#120508] text-[#FAF5EB] overflow-x-clip">
      <PageMeta
        title="Neurons RestroBar Rangrezza — Park Road, Gorakhpur"
        description="Neurons RestroBar Rangrezza at Arbit 2, Park Road, Gorakhpur — craft mocktails, flavoursome dishes, and vibrant evening celebrations."
        canonicalPath="/neurons"
      />
      <NeuronsHero />
      <WhatIsNeuronsSection />
      <WhatCanYouDoSection />
      <ExploreExperienceSection />
      <FoodAndBeverageSections />
      <AtmosphereParallaxSection />
      <CelebrationsSection onSelectPurpose={handleSelectCelebration} />
      <EditorialGallerySection />
      <WhyChooseNeuronsSection />
      <LocationAndVisitSection />
      <NeuronsEnquirySection preselectedPurpose={enquiryPurpose} />
    </div>
  );
}
