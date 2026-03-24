'use client';

import Link from 'next/link';
import { Fingerprint } from 'lucide-react';
import { useEffect, useState } from 'react';

import styles from './FloatingContact.module.scss';

export default function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');

    const onScroll = () => {
      setVisible(media.matches || window.scrollY > window.innerHeight * 0.7);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <Link href="/contact" className={styles.button} aria-label="Contact JK Interior">
      <Fingerprint size={23} strokeWidth={2.1} />
      <span className={styles.tooltip}>Contact Us</span>
    </Link>
  );
}
