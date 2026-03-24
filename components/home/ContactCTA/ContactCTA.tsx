'use client';

import { useEffect } from 'react';

import GoldButton from '@/components/ui/GoldButton/GoldButton';
import { initAllGSAP } from '@/lib/gsap';

import styles from './ContactCTA.module.scss';

export default function ContactCTA() {
  useEffect(() => {
    initAllGSAP();
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <span className={styles.label}>Start Your Project</span>
        <span className={styles.line} data-gold-line />
        <h2 data-char-reveal>Ready to Transform Your Home?</h2>
        <p>Tell us about your space. We will take care of the rest.</p>
        <div className={styles.actions}>
          <GoldButton href="/contact">Get In Touch</GoldButton>
          <GoldButton href="mailto:riteshvishwakarma.work@gmail.com" variant="outline">
            Email Us
          </GoldButton>
        </div>
      </div>
    </section>
  );
}
