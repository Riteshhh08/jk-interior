import type { Metadata } from 'next';

import Image from 'next/image';
import { Compass, DraftingCompass, Hammer } from 'lucide-react';

import ContactCTA from '@/components/home/ContactCTA/ContactCTA';
import FounderPreview from '@/components/home/FounderPreview/FounderPreview';
import AnimatedSection from '@/components/ui/AnimatedSection/AnimatedSection';
import PageHero from '@/components/ui/PageHero/PageHero';
import SectionHeader from '@/components/ui/SectionHeader/SectionHeader';

import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about JK Interior, the studio behind thoughtful, premium residential spaces in Navi Mumbai.',
};

const steps = [
  {
    number: '01',
    title: 'We Listen',
    description:
      'We begin with lifestyle, use patterns, site realities and the look you want your home to hold over time.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'We Design',
    description:
      'Materials, storage, lighting and room flow are shaped into a complete visual direction that fits your space.',
    icon: DraftingCompass,
  },
  {
    number: '03',
    title: 'We Deliver',
    description:
      'Execution stays tightly coordinated so the finish on site matches the intent of the approved design.',
    icon: Hammer,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Our Story"
        title="About JK Interior"
        subtitle="A founder-led interior studio focused on elegant, practical homes."
      />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <AnimatedSection variant="slideLeft">
              <SectionHeader
                label="Who We Are"
                title="Spaces with clarity,"
                titleGold=" warmth and intent"
                subtitle="JK Interior is built around one idea: interiors should look refined in photographs and still hold up beautifully in everyday life."
              />
              <div className={styles.copy}>
                <p>
                  Based in Kharghar, Navi Mumbai, JK Interior designs and executes residential
                  interiors for families who want clean premium spaces without visual clutter.
                </p>
                <p>
                  Our strength is in turning an entrance, hall, kitchen and bedrooms into one
                  complete home story through material balance, lighting, storage and accurate site
                  execution.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="slideRight" className={styles.frame}>
              <div className={styles.imageWrap}>
                <Image
                  src="/images/portfolio/hall-tv-unit-false-ceiling-overview.jpg"
                  alt="JK Interior living room project with TV unit and false ceiling"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeader
            label="Process"
            title="How We"
            titleGold="Work"
            align="center"
            subtitle="A clear process keeps the design strong and the execution controlled."
          />

          <div className={styles.timeline}>
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className={styles.step} key={step.number}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <Icon className={styles.stepIcon} />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index < steps.length - 1 ? <span className={styles.connector} data-gold-line /> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.quoteSection}>
        <div className={styles.container}>
          <blockquote data-char-reveal>
            We do not believe in interiors that only look good in photographs. We build spaces
            that hold up over years of daily life.
          </blockquote>
        </div>
      </section>

      <FounderPreview />
      <ContactCTA />
    </>
  );
}
