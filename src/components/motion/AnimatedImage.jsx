import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const VARIANTS = {
  curtain: {
    initial: { opacity: 0.9, scale: 1.03 },
    animate: { opacity: 1, scale: 1 },
  },
  circle: {
    initial: { opacity: 0.9, scale: 0.98 },
    animate: { opacity: 1, scale: 1 },
  },
  'clip-left': {
    initial: { opacity: 0.9, scale: 1.02 },
    animate: { opacity: 1, scale: 1 },
  },
  'clip-up': {
    initial: { opacity: 0.9, scale: 1.02 },
    animate: { opacity: 1, scale: 1 },
  },
  'zoom-out': {
    initial: { opacity: 0.9, scale: 1.04 },
    animate: { opacity: 1, scale: 1 },
  },
  'perspective-3d': {
    initial: { opacity: 0.9, scale: 0.98 },
    animate: { opacity: 1, scale: 1 },
  },
};

export default function AnimatedImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  containerClass = '',
  imgClass = 'object-center',
  reveal = 'curtain',
  delay = 0,
  priority = false,
  fallbackSrc = '/images/rangrezza-pods-2.jpg',
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const preset = VARIANTS[reveal] || VARIANTS.curtain;

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden bg-[#F3E7D8] ${aspectClass} ${containerClass}`}
    >
      <motion.img
        src={currentSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onError={() => {
          if (currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          }
        }}
        initial={preset.initial}
        whileInView={preset.animate}
        viewport={{ once: true, amount: 0.08 }}
        transition={{
          duration: 0.55,
          delay: Math.min(delay, 0.2),
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`w-full h-full object-cover img-vibrant ${imgClass}`}
      />
    </div>
  );
}
