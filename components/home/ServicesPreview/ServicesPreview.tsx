import { services } from '@/data/services';
import GoldButton from '@/components/ui/GoldButton/GoldButton';
import SectionHeader from '@/components/ui/SectionHeader/SectionHeader';

import ServiceCard from './ServiceCard';
import styles from './ServicesPreview.module.scss';

export default function ServicesPreview() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Services"
          title="Design"
          titleGold="Capabilities"
          subtitle="Focused residential interior services shaped around the way real homes are used."
        />

        <div className={styles.grid}>
          {services.slice(0, 3).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className={styles.cta}>
          <GoldButton href="/services" variant="outline">
            Explore Services
          </GoldButton>
        </div>
      </div>
    </section>
  );
}
