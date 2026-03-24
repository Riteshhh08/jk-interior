'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { stagger } from '@/lib/animations';
import type { Stat } from '@/types';
import { useCountUp } from '@/lib/useCountUp';

import styles from './StatsBar.module.scss';

const stats: Stat[] = [
  { value: 200, suffix: '+', label: 'Projects Completed' },
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '+', label: 'Happy Families' },
  { value: 4, suffix: '+', label: 'Core Interior Zones' },
];

function Item({ stat, showDivider }: { stat: Stat; showDivider: boolean }) {
  const { ref, count } = useCountUp(stat.value);

  return (
    <div className={styles.item}>
      <div className={styles.number}>
        <span ref={ref}>{count}</span>
        <span>{stat.suffix}</span>
      </div>
      <p>{stat.label}</p>
      {showDivider ? <span className={styles.divider} /> : null}
    </div>
  );
}

export default function StatsBar() {
  const reduceMotion = useReducedMotion();

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.grid}
          variants={reduceMotion ? undefined : stagger}
          initial={reduceMotion ? undefined : 'hidden'}
          whileInView={reduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
        >
          {stats.map((stat, index) => (
            <motion.div key={stat.label}>
              <Item stat={stat} showDivider={index < stats.length - 1} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
