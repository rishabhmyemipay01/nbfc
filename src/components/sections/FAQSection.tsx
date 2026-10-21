import { ButtonLink } from '@/components/ui/ButtonLink';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { faqs } from '@/data/content';
import FAQAccordion from './FAQAccordion';

export default function FAQSection() {
  return (
    <Section
      id="faqs"
      labelledBy="faq-title"
      className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"
    >
      <div>
        <SectionHeading
          id="faq-title"
          eyebrow="FAQs"
          title="Questions, answered"
          description="Straightforward answers to common questions about us."
        />
        <ButtonLink to="/faqs" variant="text" arrow>
          View all FAQs
        </ButtonLink>
      </div>
      <FAQAccordion items={faqs.slice(0, 5)} />
    </Section>
  );
}
