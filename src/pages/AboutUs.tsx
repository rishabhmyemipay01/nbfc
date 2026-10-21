import AboutHero from '@/components/sections/AboutHero';
import BoardSection from '@/components/sections/BoardSection';
import ContactCTA from '@/components/sections/ContactCTA';
import FeatureSection from '@/components/sections/FeatureSection';
import AboutStory from '@/components/sections/AboutStory';
import { company } from '@/config/company';
import { governancePoints } from '@/data/content';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function AboutUs() {
  usePageMeta('About Us', `Learn about ${company.name}, an Indian NBFC established in 1995.`);
  return (
    <>
      <AboutHero />
      <AboutStory />
      <BoardSection />
      <FeatureSection
        id="values-title"
        eyebrow="Our Values"
        title="How we conduct ourselves"
        points={governancePoints}
      />
      <ContactCTA />
    </>
  );
}
