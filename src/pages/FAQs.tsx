import ContactCTA from '@/components/sections/ContactCTA';
import FAQAccordion from '@/components/sections/FAQAccordion';
import PageHero from '@/components/sections/PageHero';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { faqs } from '@/data/content';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function FAQs() {
  usePageMeta('FAQs', 'Frequently asked questions about Sukhchain Hire Purchase Private Limited.');
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Questions,"
        accent="answered"
        description="Straightforward answers to common questions about who we are, what we offer and how to reach us."
        actions={
          <>
            <ButtonLink to="/contact-us" arrow>
              Contact Us
            </ButtonLink>
            <ButtonLink to="/policies" variant="text" arrow>
              Policies &amp; Disclosures
            </ButtonLink>
          </>
        }
        glanceTitle="Popular topics"
        glance={[
          { label: 'About us', value: 'NBFC basics and company history' },
          { label: 'Our services', value: 'Financing and where we operate' },
          { label: 'Rates and grievances', value: 'Charges and how to raise a complaint' },
        ]}
        nextId="faq-list"
        nextLabel="Read the answers"
      />
      <Container id="faq-list" className="max-w-4xl py-14 lg:py-20">
        <FAQAccordion items={faqs} />
      </Container>
      <ContactCTA />
    </>
  );
}
