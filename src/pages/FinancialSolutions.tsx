import { Bike, Car, CarTaxiFront, Handshake, MapPin, Truck } from 'lucide-react';
import ApproachSection from '@/components/sections/ApproachSection';
import ContactCTA from '@/components/sections/ContactCTA';
import PageHero from '@/components/sections/PageHero';
import ServiceSection from '@/components/sections/ServiceSection';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { company } from '@/config/company';
import { usePageMeta } from '@/hooks/usePageMeta';

const segments = [
  {
    icon: Truck,
    title: 'Commercial vehicles',
    text: 'Finance for transport and infrastructure operators.',
  },
  { icon: Car, title: 'Cars', text: 'New and used cars.' },
  { icon: Bike, title: 'Two-wheelers', text: 'New and used two-wheelers.' },
  { icon: CarTaxiFront, title: 'Three-wheelers', text: 'New and used three-wheelers.' },
];

export default function FinancialSolutions() {
  usePageMeta(
    'Financial Solutions',
    'Asset finance for new and used automobiles, hire purchase, lease, loans, investments and wealth management from Sukhchain Hire Purchase.',
  );
  const cities = company.operatingLocations.join(', ');
  const reach = [
    {
      icon: MapPin,
      title: 'Where we operate',
      text: `We operate in ${cities} and their surrounding locations.`,
    },
    {
      icon: Handshake,
      title: 'Co-lending and BC partnership',
      text: 'We are also involved in a co-lending or BC business model with Shriram Finance Limited.',
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="Financial Solutions"
        title="Vehicle and asset finance,"
        accent="done responsibly"
        description="We finance new and used automobiles, supporting the growth of the transport and infrastructure sector with ethical and transparent dealings."
        actions={
          <>
            <ButtonLink to="/contact-us" arrow>
              Talk to Us
            </ButtonLink>
            <ButtonLink to="/why-choose-us" variant="text" arrow>
              Why Choose Us
            </ButtonLink>
          </>
        }
        glanceTitle="At a glance"
        glance={[
          { label: 'We finance', value: 'New and used automobiles' },
          { label: 'Facilities', value: 'Hire purchase, lease and loans' },
          { label: 'Operating in', value: cities },
        ]}
        nextId="solutions"
        nextLabel="Our solutions"
      />
      <ServiceSection showLearnMore={false} />
      <Section labelledBy="segments-title">
        <SectionHeading
          id="segments-title"
          eyebrow="What We Finance"
          title="Vehicles for every need"
          description="Asset finance across the automobile sector, for new and used vehicles."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {segments.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.07} className="h-full">
                <article className="h-full rounded-3xl border border-black/10 p-6">
                  <span className="mb-4 inline-flex size-14 items-center justify-center rounded-full bg-navy text-white">
                    <s.icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-navy">{s.title}</h3>
                  <p className="mt-1.5 text-muted">{s.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="surface" labelledBy="reach-title">
        <SectionHeading
          id="reach-title"
          eyebrow="Our Reach"
          title="Serving customers where they are"
          description="Our solutions are available through our operations in the region, and through our partnership with Shriram Finance Limited."
        />
        <ul className="grid gap-6 md:grid-cols-2">
          {reach.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <article className="flex h-full gap-5 rounded-3xl border border-black/5 bg-white p-7">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <c.icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-navy">{c.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
      <ApproachSection />
      <ContactCTA />
    </>
  );
}
