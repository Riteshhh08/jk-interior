'use client';

import { useState } from 'react';

import { portfolioItems } from '@/data/portfolio';
import type { PortfolioItem } from '@/types';

import Lightbox from '../Lightbox/Lightbox';
import PortfolioGrid from '../PortfolioGrid/PortfolioGrid';
import styles from './PortfolioExperience.module.scss';

export default function PortfolioExperience() {
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <PortfolioGrid items={portfolioItems} onCardClick={setActiveItem} />
      </div>
      <Lightbox item={activeItem} items={portfolioItems} onClose={() => setActiveItem(null)} />
    </section>
  );
}
