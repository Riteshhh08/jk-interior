'use client';

import { useEffect } from 'react';
import clsx from 'clsx';

import { initAllGSAP } from '@/lib/gsap';

import styles from './SectionHeader.module.scss';

interface SectionHeaderProps {
  label: string;
  title: string;
  titleGold?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({
  label,
  title,
  titleGold,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  useEffect(() => {
    initAllGSAP();
  }, []);

  return (
    <div className={clsx(styles.header, styles[align])}>
      <span className={styles.label}>{label}</span>
      <span className={styles.line} data-gold-line />
      <h2 className={styles.title}>
        {title} {titleGold ? <em>{titleGold}</em> : null}
      </h2>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </div>
  );
}
