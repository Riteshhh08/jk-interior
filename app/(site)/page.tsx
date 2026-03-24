import ContactCTA from '@/components/home/ContactCTA/ContactCTA';
import Hero from '@/components/home/Hero/Hero';
import FounderPreview from '@/components/home/FounderPreview/FounderPreview';
import PortfolioPreview from '@/components/home/PortfolioPreview/PortfolioPreview';

export default function HomePage() {
  return (
    <>
      <Hero />
      <PortfolioPreview />
      <FounderPreview />
      <ContactCTA />
    </>
  );
}
