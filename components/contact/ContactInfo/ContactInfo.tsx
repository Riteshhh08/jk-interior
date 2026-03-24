import Image from 'next/image';
import { Clock3, Mail, MapPin } from 'lucide-react';

import GoldButton from '@/components/ui/GoldButton/GoldButton';

import styles from './ContactInfo.module.scss';

const items = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Kharghar Sector 12, Navi Mumbai, Maharashtra 410210',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'riteshvishwakarma.work@gmail.com',
    href: 'mailto:riteshvishwakarma.work@gmail.com',
  },
  {
    icon: Clock3,
    label: 'Response Time',
    value: 'Usually within 24 hours',
  },
];

export default function ContactInfo() {
  return (
    <aside className={styles.card}>
      <div className={styles.stack}>
        {items.map((item) => {
          const Icon = item.icon;
          const content = item.href ? <a href={item.href}>{item.value}</a> : <span>{item.value}</span>;

          return (
            <div className={styles.item} key={item.label}>
              <Icon size={18} />
              <div>
                <small>{item.label}</small>
                {content}
              </div>
            </div>
          );
        })}
      </div>

      <GoldButton href="mailto:riteshvishwakarma.work@gmail.com" className={styles.button}>
        Email JK Interior
      </GoldButton>

      <div className={styles.map}>
        <strong>Location Map</strong>
        <a
          href="https://maps.google.com/?q=JK%20Interior%20Designers%20in%20Mumbai%20%26%20Navi%20Mumbai"
          target="_blank"
          rel="noreferrer"
          className={styles.mapFrame}
          aria-label="Open JK Interior location in Google Maps"
        >
          <Image
            src="/images/contact/location-map.png"
            alt="JK Interior Designers in Mumbai and Navi Mumbai location map"
            fill
            sizes="(max-width: 979px) 100vw, 360px"
          />
          <span className={styles.mapBadge}>Open in Maps</span>
        </a>
      </div>
    </aside>
  );
}
