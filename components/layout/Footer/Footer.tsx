import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Mail, MapPin } from 'lucide-react';

import styles from './Footer.module.scss';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const serviceLinks = [
  'False Ceiling',
  'Modular Kitchen',
  'Bedroom Interior',
  'Living Room & Hall',
  'Complete Home Interior',
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div>
            <div className={styles.logo}>
              <Image src="/logo.png" alt="JK Interior logo" width={72} height={72} />
            </div>
            <p className={styles.tagline}>Where Every Space Tells Your Story.</p>
            <div className={styles.socials}>
              <a href="mailto:riteshvishwakarma.work@gmail.com" aria-label="Email JK Interior">
                <Mail size={18} />
              </a>
              <a href="https://www.instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
                <Instagram size={18} />
              </a>
              <a href="https://www.facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3>Navigation</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Our Services</h3>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Get In Touch</h3>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={16} />
                <span>Kharghar Sector 12, Navi Mumbai 410210</span>
              </li>
              <li>
                <Mail size={16} />
                <a href="mailto:riteshvishwakarma.work@gmail.com">riteshvishwakarma.work@gmail.com</a>
              </li>
            </ul>
            <Link href="/contact" className={styles.button}>
              Start Your Project
            </Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2026 JK Interior. All rights reserved.</span>
          <span>Designed with care in Navi Mumbai</span>
        </div>
      </div>
    </footer>
  );
}
