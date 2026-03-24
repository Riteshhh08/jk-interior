import type { Metadata } from 'next';

import ServicesExperience from '@/components/home/ServicesPreview/ServicesExperience';
import PageHero from '@/components/ui/PageHero/PageHero';

export const metadata: Metadata = {
  title: 'Services',
  description: 'JK Interior services for full-home interiors, bedrooms, kitchens, living rooms and false ceilings.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="What We Do"
        title="Services"
        subtitle="End-to-end interior design and execution for homes in Kharghar and across Navi Mumbai."
      />
      <ServicesExperience />
    </>
  );
}
