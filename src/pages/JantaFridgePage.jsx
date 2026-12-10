import React, { useState } from 'react';
import PageMeta from '../components/PageMeta';
import { JantaIntroHero } from '../components/janta/JantaSectionsIntro';
import {
  FoundersVisionSection,
  ImpactAndCommunitySection,
  JantaInActionSection,
  WhatIsJantaFridgeSection,
  WhyWeStartedSection,
} from '../components/janta/JantaStorySections';

export default function JantaFridgePage() {
  const [selectedInterest, setSelectedInterest] = useState('Contribute Vegetarian Food Items');

  const scrollToParticipate = (interest) => {
    if (interest) {
      setSelectedInterest(interest);
    }
    document.getElementById('janta-participate')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#FFFDF9] text-[#1E1510] overflow-x-clip">
      <PageMeta
        title="Janta Fridge — Community Food Initiative | Rangrezza Gorakhpur"
        description="Janta Fridge by Rangrezza Hospitality in Gorakhpur — a community food sharing initiative bridging surplus meals with those in need."
        canonicalPath="/janta-fridge"
      />
      <JantaIntroHero onJumpParticipate={() => scrollToParticipate('General Janta Fridge Enquiry')} />
      <WhatIsJantaFridgeSection />
      <FoundersVisionSection />
      <WhyWeStartedSection />
      <JantaInActionSection />
      <ImpactAndCommunitySection
        selectedInterest={selectedInterest}
        onSelectInterest={setSelectedInterest}
      />
    </div>
  );
}
