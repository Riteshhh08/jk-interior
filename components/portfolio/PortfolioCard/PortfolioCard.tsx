'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import type { PortfolioItem } from '@/types';

import styles from './PortfolioCard.module.scss';

interface PortfolioCardProps {
  item: PortfolioItem;
  onClick: (item: PortfolioItem) => void;
}

export default function PortfolioCard({ item, onClick }: PortfolioCardProps) {
  return (
    <motion.article
      className={styles.card}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      data-cursor="view"
      onClick={() => onClick(item)}
    >
      <motion.div className={styles.imageWrap} whileHover={{ scale: 1.06 }}>
        <Image
          src={`/images/portfolio/${item.filename}`}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          data-img-reveal
        />
      </motion.div>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className={styles.category}>{item.category}</span>
        <h3>{item.title}</h3>
        <ArrowUpRight size={18} />
      </div>
    </motion.article>
  );
}
