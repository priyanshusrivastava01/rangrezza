import React from 'react';
import { motion } from 'framer-motion';

/**
 * Calm editorial text reveal (replaces character-by-character typewriter effect
 * so body copy is immediately readable without blinking cursors or timer churn).
 */
export default function SequentialText({
  text = '',
  as: Tag = 'p',
  className = '',
  immediate = false,
  delay = 0.06,
}) {
  if (immediate) {
    return <Tag className={className}>{text}</Tag>;
  }

  const MotionTag = motion[Tag] || motion.p;

  return (
    <MotionTag
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.48,
        delay: Math.min(delay, 0.18),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {text}
    </MotionTag>
  );
}
