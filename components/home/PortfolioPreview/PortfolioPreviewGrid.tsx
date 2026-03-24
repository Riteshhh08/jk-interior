'use client';

import { useState } from 'react';

import type { PortfolioItem } from '@/types';
import Lightbox from '@/components/portfolio/Lightbox/Lightbox';
import PortfolioCard from '@/components/portfolio/PortfolioCard/PortfolioCard';

import styles from './PortfolioPreview.module.scss';

export default function PortfolioPreviewGrid({ items }: { items: PortfolioItem[] }) {
  const [active, setActive] = useState<PortfolioItem | null>(null);

  return (
    <>
      <div className={styles.grid}>
        {items.map((item, index) => (
          <div key={item.id} className={`${styles.cell} ${index === 0 ? styles.featured : ''}`}>
            <PortfolioCard item={item} onClick={setActive} />
          </div>
        ))}
      </div>

      <Lightbox item={active} items={items} onClose={() => setActive(null)} />
    </>
  );
}
