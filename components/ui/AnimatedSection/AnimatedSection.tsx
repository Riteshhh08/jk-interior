'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { fadeIn, fadeUp, slideLeft, slideRight } from '@/lib/animations';

interface AnimatedSectionProps {
  children: React.ReactNode;
  variant?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight';
  delay?: number;
  className?: string;
}

const variantMap = {
  fadeUp,
  fadeIn,
  slideLeft,
  slideRight,
};

export default function AnimatedSection({
  children,
  variant = 'fadeUp',
  delay = 0,
  className,
}: AnimatedSectionProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={variantMap[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
