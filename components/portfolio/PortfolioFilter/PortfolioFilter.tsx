'use client';

import { motion } from 'framer-motion';

import styles from './PortfolioFilter.module.scss';

interface PortfolioFilterProps {
  active: string;
  onChange: (cat: string) => void;
}

const filters = [
  { key: 'all', label: 'All' },
  { key: 'entrance', label: 'Entrance & Foyer' },
  { key: 'hall', label: 'Living Room' },
  { key: 'bedroom', label: 'Bedroom' },
  { key: 'kitchen', label: 'Kitchen' },
];

export default function PortfolioFilter({ active, onChange }: PortfolioFilterProps) {
  return (
    <div className={styles.wrap}>
      {filters.map((filter) => {
        const isActive = active === filter.key;

        return (
          <button
            key={filter.key}
            type="button"
            className={`${styles.pill} ${isActive ? styles.active : ''}`}
            onClick={() => onChange(filter.key)}
            aria-pressed={isActive}
          >
            {isActive ? <motion.span layoutId="filter-active" className={styles.activeBg} /> : null}
            <span>{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}
