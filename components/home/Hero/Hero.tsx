'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useEffect, useState } from 'react';

import GoldButton from '@/components/ui/GoldButton/GoldButton';
import { initAllGSAP } from '@/lib/gsap';

import styles from './Hero.module.scss';

const lineOne = 'Where Every Space';
const lineTwo = 'Tells Your Story.';

function WordLine({ text, gold = false, delay = 0 }: { text: string; gold?: boolean; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`${styles.wordLine} ${gold ? styles.gold : ''}`}>
      {text.split(' ').map((word, index) => (
        <span key={`${word}-${index}`} className={styles.wordWrap}>
          <motion.span
            initial={reduceMotion ? false : { y: 60, opacity: 0 }}
            animate={reduceMotion ? false : { y: 0, opacity: 1 }}
            transition={{
              delay: reduceMotion ? 0 : delay + index * 0.08,
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    initAllGSAP();
  }, []);

  const reduceMotion = useReducedMotion();

  return (
    <section className={styles.hero} data-nav-theme="transparent">
      <div className={styles.media}>
        <video
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-bg.jpg"
          data-parallax="40"
          onLoadedData={() => setVideoReady(true)}
        >
          <source src="/images/hero-video.mp4" type="video/mp4" />
        </video>
        <Image
          src="/images/hero-bg.jpg"
          alt="JK Interior luxury room project"
          fill
          priority
          className={`${styles.fallback} ${videoReady ? styles.fallbackHidden : ''}`}
          data-parallax="40"
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <motion.span
          className={styles.label}
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          PREMIUM RESIDENTIAL INTERIORS · KHARGHAR, NAVI MUMBAI
        </motion.span>

        <motion.span
          className={styles.line}
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={reduceMotion ? false : { scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        />

        <h1 className={styles.heading}>
          <WordLine text={lineOne} delay={0.55} />
          <WordLine text={lineTwo} delay={0.8} gold />
        </h1>

        <motion.p
          className={styles.subtitle}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={reduceMotion ? false : { opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Entrance, hall, kitchen and bedroom interiors designed for real homes with a clean premium finish.
        </motion.p>

        <motion.div
          className={styles.buttons}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <GoldButton href="/portfolio">Explore Our Work</GoldButton>
          <GoldButton href="/contact" variant="outline">
            Make an Enquiry
          </GoldButton>
        </motion.div>
      </div>

      <motion.div
        className={styles.scroll}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={reduceMotion ? false : { opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <span>SCROLL</span>
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
}
