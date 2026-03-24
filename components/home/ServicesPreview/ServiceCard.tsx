import Link from 'next/link';
import {
  BedDouble,
  ChefHat,
  DoorOpen,
  House,
  Layers3,
  Tv2,
  type LucideIcon,
} from 'lucide-react';

import type { Service } from '@/types';

import styles from './ServicesPreview.module.scss';

const icons: Record<string, LucideIcon> = {
  House,
  Tv2,
  BedDouble,
  ChefHat,
  Layers3,
  DoorOpen,
};

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon] ?? House;

  return (
    <article className={styles.card}>
      <span className={styles.number}>{service.number}</span>
      <Icon className={styles.icon} />
      <h3>{service.title}</h3>
      <p>{service.shortDesc}</p>
      <Link href="/services" className={styles.learnMore}>
        Learn more →
      </Link>
    </article>
  );
}
