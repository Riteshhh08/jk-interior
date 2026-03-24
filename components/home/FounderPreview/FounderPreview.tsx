'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

import SectionHeader from '@/components/ui/SectionHeader/SectionHeader';
import { cardReveal, stagger } from '@/lib/animations';

import styles from './FounderPreview.module.scss';

export default function FounderPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Leadership"
          title="Meet the"
          titleGold="Founder"
          subtitle="The vision behind JK Interior is led by a hands-on founder who brings practical site experience and finish-focused design judgment to every home."
        />

        <motion.div
          className={styles.showcase}
          variants={reduceMotion ? undefined : stagger}
          initial={reduceMotion ? undefined : 'hidden'}
          whileInView={reduceMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.div
            className={styles.mediaPanel}
            variants={reduceMotion ? undefined : cardReveal}
          >
            <div className={styles.photoBadge} aria-hidden="true">
              <span className={styles.photoRing}>
                <span className={styles.photo}>
                  <Image
                    src="/images/founder-krishna-vishwakarma.png"
                    alt="Mr. Krishna Vishwakarma, Founder of JK Interior"
                    fill
                    sizes="(max-width: 900px) 75vw, 28vw"
                    priority={false}
                  />
                </span>
              </span>
            </div>
          </motion.div>

          <motion.div className={styles.content} variants={reduceMotion ? undefined : cardReveal}>
            <p className={styles.name}>Mr. Krishna Vishwakarma</p>
            <p className={styles.role}>Founder & CEO</p>
            <p className={styles.text}>
              JK Interior is built on clear execution, premium detailing and a belief that homes
              should feel beautiful as well as deeply usable. That balance defines our work across
              entrance spaces, living rooms, kitchens and bedrooms.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
