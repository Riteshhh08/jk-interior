'use client';

import { useEffect } from 'react';

import { initAllGSAP } from '@/lib/gsap';

import styles from './PageHero.module.scss';

interface PageHeroProps {
  label: string;
  title: string;
  subtitle: string;
}

export default function PageHero({ label, title, subtitle }: PageHeroProps) {
  useEffect(() => {
    initAllGSAP();
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <span className={styles.label}>{label}</span>
        <span className={styles.line} data-gold-line />
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}
