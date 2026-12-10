import React from 'react';

const ITEMS = [
  'Redefining Dining in Gorakhpur',
  '2nd Floor, Arbit 30 · Medical College Road',
  'Sculptural Timber Pods',
  'Copper-Handi Dum Biryani',
  'Grand Banquet Hall',
  'Janta Fridge Community Drive',
];

export default function EditorialTicker() {
  return (
    <div className="marquee-wrapper relative overflow-hidden bg-[#1F5F4A] text-[#FFF8EE] py-3.5 border-y border-[#E5A93B]/35">
      <div className="animate-marquee-left gap-8 items-center">
        {ITEMS.map((text) => (
          <div key={text} className="flex items-center gap-8 shrink-0">
            <span className="text-[11px] uppercase tracking-[0.32em] font-medium whitespace-nowrap">
              {text}
            </span>
            <span aria-hidden="true" className="w-2 h-2 rotate-45 bg-[#E5A93B] shrink-0" />
          </div>
        ))}
        {ITEMS.map((text) => (
          <div key={`${text}-dup`} aria-hidden="true" className="flex items-center gap-8 shrink-0">
            <span className="text-[11px] uppercase tracking-[0.32em] font-medium whitespace-nowrap">
              {text}
            </span>
            <span className="w-2 h-2 rotate-45 bg-[#E5A93B] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
