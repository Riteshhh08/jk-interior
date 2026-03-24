import type { Metadata } from 'next';

import PortfolioExperience from '@/components/portfolio/PortfolioExperience/PortfolioExperience';
import PageHero from '@/components/ui/PageHero/PageHero';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Recent JK Interior residential projects across entrance, hall, bedroom and kitchen spaces.',
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        label="Our Work"
        title="Portfolio"
        subtitle="Real residential spaces shaped through material, light and clean execution."
      />
      <PortfolioExperience />
    </>
  );
}
