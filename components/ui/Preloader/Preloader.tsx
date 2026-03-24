'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

import styles from './Preloader.module.scss';

export default function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (sessionStorage.getItem('jk_loaded')) {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 2400);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('jk_loaded', '1');
        }
      }}
    >
      {visible ? (
        <motion.div
          className={styles.preloader}
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
        >
          <div className={styles.centerWrap}>
            <motion.div
              className={styles.brand}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className={styles.logoWrap}
                initial={{ scale: 0.88, rotate: -8 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className={styles.logoGlow} />
                <Image src="/logo.png" alt="JK Interior logo" width={88} height={88} priority />
              </motion.div>
              <div className={styles.wordmark}>
                <span className={styles.text}>JK Interior</span>
                <span className={styles.caption}>Luxury Interiors</span>
              </div>
            </motion.div>
            <div className={styles.loader}>
              <span className={styles.track} />
              <motion.span
                className={styles.fill}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
