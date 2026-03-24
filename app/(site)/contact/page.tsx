import type { Metadata } from 'next';

import ContactForm from '@/components/contact/ContactForm/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo/ContactInfo';
import PageHero from '@/components/ui/PageHero/PageHero';

import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact JK Interior in Kharghar Sector 12, Navi Mumbai for luxury residential interior design enquiries.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Get In Touch"
        title="Contact Us"
        subtitle="Share your requirement and we will reply on email."
      />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
    </>
  );
}
