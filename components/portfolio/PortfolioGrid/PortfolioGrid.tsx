'use client';

import { AnimatePresence, motion } from 'framer-motion';

import { cardReveal } from '@/lib/animations';
import type { PortfolioItem } from '@/types';

import PortfolioCard from '../PortfolioCard/PortfolioCard';
import styles from './PortfolioGrid.module.scss';

interface PortfolioGridProps {
  items: PortfolioItem[];
  onCardClick: (item: PortfolioItem) => void;
}

export default function PortfolioGrid({ items, onCardClick }: PortfolioGridProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={items.map((item) => item.id).join('-')}
        className={styles.grid}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
      >
        {items.map((item) => (
          <motion.div key={item.id} layout variants={cardReveal} initial="hidden" animate="visible">
            <PortfolioCard item={item} onClick={onCardClick} />
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
