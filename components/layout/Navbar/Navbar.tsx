'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { drawerVariant } from '@/lib/animations';
import type { NavLink } from '@/types';

import styles from './Navbar.module.scss';

const links: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('[data-nav-theme="transparent"]');

    if (!hero) {
      setPastHero(true);
      return;
    }

    const updateNavbarState = () => {
      const rect = hero.getBoundingClientRect();
      setPastHero(rect.bottom <= 96);
    };

    updateNavbarState();
    window.addEventListener('scroll', updateNavbarState, { passive: true });
    window.addEventListener('resize', updateNavbarState);

    return () => {
      window.removeEventListener('scroll', updateNavbarState);
      window.removeEventListener('resize', updateNavbarState);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handleClick = (event: MouseEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);

    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <header
      className={clsx(
        styles.navbar,
        !pastHero && styles.transparent,
        pastHero && styles.solid,
        open && styles.scrolled,
      )}
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="JK Interior home">
          <span className={styles.wordmark}>
            <span className={styles.wordmarkMain}>JK Interior</span>
            <span className={styles.wordmarkSub}>Luxury Interiors</span>
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(styles.link, active && styles.active)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <button className={styles.search} aria-label="Search placeholder">
            <Search size={20} />
          </button>
          <Link href="/contact" className={styles.cta}>
            Get a Quote
          </Link>
          <button
            className={clsx(styles.burger, open && styles.burgerOpen)}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              ref={panelRef}
              className={styles.drawer}
              variants={reduceMotion ? undefined : drawerVariant}
              initial={reduceMotion ? undefined : 'hidden'}
              animate={reduceMotion ? undefined : 'visible'}
              exit={reduceMotion ? undefined : 'exit'}
            >
              <div className={styles.drawerTop}>
                <span className={styles.drawerLabel}>Navigation</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu">
                  <X size={22} />
                </button>
              </div>
              <nav className={styles.mobileNav}>
                {links.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
                    animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ delay: reduceMotion ? 0 : index * 0.08 }}
                  >
                    <Link
                      href={link.href}
                      className={clsx(styles.mobileLink, pathname === link.href && styles.active)}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className={styles.drawerContact}>
                <p>Kharghar Sector 12, Navi Mumbai 410210</p>
                <a href="mailto:riteshvishwakarma.work@gmail.com">riteshvishwakarma.work@gmail.com</a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
