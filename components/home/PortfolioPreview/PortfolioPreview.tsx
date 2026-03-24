import { portfolioItems } from '@/data/portfolio';
import SectionHeader from '@/components/ui/SectionHeader/SectionHeader';
import GoldButton from '@/components/ui/GoldButton/GoldButton';
import PortfolioPreviewGrid from './PortfolioPreviewGrid';

import styles from './PortfolioPreview.module.scss';

export default function PortfolioPreview() {
  const items = portfolioItems.filter((item) => item.featured).slice(0, 3);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Home Project"
          title="Key"
          titleGold="Spaces"
          align="center"
          subtitle="A focused look at the project areas you shared: entrance, hall, bedrooms and kitchen."
        />

        <PortfolioPreviewGrid items={items} />

        <div className={styles.cta}>
          <GoldButton href="/portfolio" variant="outline">
            View Full Project
          </GoldButton>
        </div>
      </div>
    </section>
  );
}
