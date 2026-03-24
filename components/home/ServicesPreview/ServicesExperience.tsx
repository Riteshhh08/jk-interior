'use client';

import { Check, type LucideIcon, BedDouble, ChefHat, DoorOpen, House, Layers3, Tv2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

import { services } from '@/data/services';
import GoldButton from '@/components/ui/GoldButton/GoldButton';

import styles from './ServicesExperience.module.scss';

const iconMap: Record<string, LucideIcon> = {
  House,
  Tv2,
  BedDouble,
  ChefHat,
  Layers3,
  DoorOpen,
};

export default function ServicesExperience() {
  const [open, setOpen] = useState(services[0].id);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? House;
            const isOpen = open === service.id;

            return (
              <button
                type="button"
                key={service.id}
                className={`${styles.card} ${isOpen ? styles.open : ''}`}
                onClick={() => setOpen(service.id)}
              >
                <span className={styles.number}>{service.number}</span>
                <Icon className={styles.icon} />
                <h2>{service.title}</h2>
                <p>{service.shortDesc}</p>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className={styles.panel}
                    >
                      <p className={styles.full}>{service.fullDesc}</p>
                      <ul>
                        {service.features.map((feature) => (
                          <li key={feature}>
                            <Check size={14} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        <div className={styles.banner}>
          <h3>Ready to start your home interior project?</h3>
          <GoldButton href="/contact">Contact Us to Get Started</GoldButton>
        </div>
      </div>
    </section>
  );
}
