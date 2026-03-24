import type { Metadata } from 'next';

import '@/styles/_variables.scss';
import '@/styles/_typography.scss';
import '@/styles/_animations.scss';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jkinterior.work'),
  title: {
    default: 'JK Interior | Luxury Interior Design in Kharghar, Navi Mumbai',
    template: '%s | JK Interior',
  },
  description:
    'Luxury residential interior design in Kharghar, Navi Mumbai. JK Interior creates bespoke living rooms, bedrooms, kitchens and full-home interiors.',
  keywords: [
    'JK Interior',
    'interior designer Kharghar',
    'interior designer Navi Mumbai',
    'luxury interiors Kharghar',
    'modular kitchen Navi Mumbai',
    'bedroom interiors Kharghar',
  ],
  openGraph: {
    title: 'JK Interior',
    description:
      'Where Every Space Tells Your Story. Premium interior design studio in Kharghar, Navi Mumbai.',
    type: 'website',
    url: 'https://jkinterior.work',
    images: [
      {
        url: '/images/hero-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'JK Interior featured project',
      },
    ],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico' },
    ],
    shortcut: '/favicon-96x96.png',
    apple: '/apple-touch-icon.png',
    other: [
      {
        rel: 'icon',
        url: '/favicon-96x96.png',
        type: 'image/png',
        sizes: '96x96',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
