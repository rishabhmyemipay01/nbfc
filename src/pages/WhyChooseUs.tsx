import ApproachSection from '@/components/sections/ApproachSection';
import ContactCTA from '@/components/sections/ContactCTA';
import FeatureSection from '@/components/sections/FeatureSection';
import PageHero from '@/components/sections/PageHero';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { company } from '@/config/company';
import { strengths, whyChooseUs } from '@/data/content';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function WhyChooseUs() {
  usePageMeta(
    'Why Choose Us',
    'Experience since 1995, an experienced board, qualified staff and transparent dealings.',
  );
  return (
    <>
      <PageHero
        eyebrow="Why Choose Us"
        title="Known not only by our volumes, but by"
        accent="our value"
        description="Our principles are a commitment to excellence and adherence to ethical and transparent dealings."
        actions={
          <>
            <ButtonLink to="/financial-solutions" arrow>
              Our Solutions
            </ButtonLink>
            <ButtonLink to="/about-us" variant="text" arrow>
              About Us
            </ButtonLink>
          </>
        }
        glanceTitle="At a glance"
        glance={[
          { label: 'Established', value: String(company.foundedYear) },
          { label: 'Operating in', value: company.operatingLocations.join(', ') },
          { label: 'Partnership', value: 'Shriram Finance Limited (co-lending / BC)' },
        ]}
        nextId="principles"
        nextLabel="Our principles"
      />
      <FeatureSection
        id="principles-title"
        sectionId="principles"
        eyebrow="Our Principles"
        title="What you can expect from us"
        points={whyChooseUs}
      />
      <FeatureSection
        id="strengths-title"
        eyebrow="Our Strengths"
        title="Experience you can rely on"
        description="The people, practices and partnerships behind our service."
        points={strengths}
        tone="surface"
      />
      <ApproachSection />
      <ContactCTA />
    </>
  );
}
