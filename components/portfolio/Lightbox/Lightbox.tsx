'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { lightboxVariant } from '@/lib/animations';
import type { PortfolioItem } from '@/types';

import styles from './Lightbox.module.scss';

interface LightboxProps {
  item: PortfolioItem | null;
  items: PortfolioItem[];
  onClose: () => void;
}

export default function Lightbox({ item, items, onClose }: LightboxProps) {
  const initialIndex = useMemo(
    () => (item ? items.findIndex((entry) => entry.id === item.id) : -1),
    [item, items],
  );
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!item) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') setIndex((value) => (value + 1) % items.length);
      if (event.key === 'ArrowLeft') setIndex((value) => (value - 1 + items.length) % items.length);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [item, items.length, onClose]);

  const current = index >= 0 ? items[index] : null;

  return (
    <AnimatePresence>
      {current ? (
        <motion.div
          className={styles.backdrop}
          variants={lightboxVariant}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <div className={styles.shell} onClick={(event) => event.stopPropagation()}>
            <button className={styles.close} onClick={onClose} aria-label="Close lightbox">
              <X size={22} />
            </button>

            <div className={styles.imageSide}>
              <Image
                src={`/images/portfolio/${current.filename}`}
                alt={current.title}
                fill
                sizes="(max-width: 900px) 100vw, 60vw"
              />
            </div>

            <div className={styles.detailSide}>
              <span className={styles.category}>{current.category}</span>
              <h2>{current.title}</h2>
              <p>{current.description}</p>

              <div className={styles.tags}>
                {current.elements.map((element) => (
                  <span key={element}>{element}</span>
                ))}
              </div>

              <div className={styles.controls}>
                <button
                  type="button"
                  onClick={() => setIndex((value) => (value - 1 + items.length) % items.length)}
                  aria-label="Previous project"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((value) => (value + 1) % items.length)}
                  aria-label="Next project"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
