import { Star } from 'lucide-react';

import { testimonials } from '@/data/testimonials';
import SectionHeader from '@/components/ui/SectionHeader/SectionHeader';

import styles from './Testimonials.module.scss';

const items = [...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Client Words"
          title="Homes that"
          titleGold="feel right"
          subtitle="A few reactions from homeowners who wanted premium interiors with practical execution."
        />

        <div className={styles.viewport}>
          <div className={styles.track}>
            {items.map((item, index) => (
              <article className={styles.card} key={`${item.id}-${index}`}>
                <div className={styles.stars}>
                  {Array.from({ length: item.rating }).map((_, starIndex) => (
                    <Star key={starIndex} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className={styles.quote}>{item.text}</p>
                <strong>{item.name}</strong>
                <span>
                  {item.location} · {item.project}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
