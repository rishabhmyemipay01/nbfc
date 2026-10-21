import AboutStory from '@/components/sections/AboutStory';
import ApproachSection from '@/components/sections/ApproachSection';
import ContactCTA from '@/components/sections/ContactCTA';
import FAQSection from '@/components/sections/FAQSection';
import FeatureSection from '@/components/sections/FeatureSection';
import HeroSection from '@/components/sections/HeroSection';
import ServiceSection from '@/components/sections/ServiceSection';
import TrustSection from '@/components/sections/TrustSection';
import { company } from '@/config/company';
import { whyChooseUs } from '@/data/content';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function Home() {
  usePageMeta('Financial Solutions for a Stronger Tomorrow', company.description);
  return (
    <>
      <HeroSection />
      <AboutStory variant="home" />
      <ServiceSection />
      <FeatureSection
        id="why-title"
        sectionId="why-choose-us"
        eyebrow="Why Choose Us"
        title="Principles you can rely on"
        points={whyChooseUs}
      />
      <ApproachSection />
      <TrustSection />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
