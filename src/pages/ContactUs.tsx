import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Placeholder, ReviewNotice } from '@/components/common/Placeholder';
import ContactCTA from '@/components/sections/ContactCTA';
import PageHero from '@/components/sections/PageHero';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { company } from '@/config/company';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function ContactUs() {
  usePageMeta('Contact Us', `Contact details for ${company.name}.`);
  const { contact } = company;
  const cities = company.operatingLocations.join(', ');
  const rows = [
    { icon: MapPin, label: 'Registered office', value: contact.address },
    { icon: Phone, label: 'Phone', value: contact.phone },
    { icon: Mail, label: 'Email', value: contact.email },
    { icon: Clock, label: 'Office hours', value: contact.officeHours },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We would be glad"
        accent="to hear from you"
        description="Our team is happy to answer your questions and explain how we work."
        actions={
          <>
            <ButtonLink to="/faqs" arrow>
              Read FAQs
            </ButtonLink>
            <ButtonLink to="/grievance-redressal" variant="text" arrow>
              Grievance Redressal
            </ButtonLink>
          </>
        }
        glanceTitle="Reach us"
        glance={[
          { label: 'Phone', value: contact.phone ?? <Placeholder label="Phone" /> },
          { label: 'Email', value: contact.email ?? <Placeholder label="Email" /> },
          { label: 'Areas we serve', value: cities },
        ]}
        nextId="contact-details"
        nextLabel="Contact details"
      />
      <Section id="contact-details" labelledBy="contact-title">
        <SectionHeading
          id="contact-title"
          eyebrow="Get in Touch"
          title="Our contact details"
          description="Reach out by phone or email, or visit our office."
        />
        <ReviewNotice>
          Official contact details have not been supplied. Add them in src/config/company.ts.
        </ReviewNotice>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {rows.map((r, i) => (
            <li key={r.label}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="flex h-full gap-4 rounded-3xl border border-black/5 bg-surface p-6">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <r.icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy">{r.label}</h3>
                    <p className="mt-1 text-muted">{r.value ?? <Placeholder label={r.label} />}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-3xl bg-navy p-8 text-white">
          <h3 className="text-2xl font-extrabold">Areas we serve</h3>
          <p className="mt-2 text-white/80">
            We operate in {cities} and their surrounding locations.
          </p>
        </div>
      </Section>
      <ContactCTA />
    </>
  );
}
