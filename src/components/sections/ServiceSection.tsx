import { ReviewNotice } from '@/components/common/Placeholder';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { services } from '@/data/content';

interface ServiceSectionProps {
  showLearnMore?: boolean;
  id?: string;
}

export default function ServiceSection({
  showLearnMore = true,
  id = 'solutions',
}: ServiceSectionProps) {
  const unconfirmed = services.some((s) => !s.confirmed);
  return (
    <Section tone="surface" labelledBy="solutions-title" id={id}>
      <SectionHeading
        id="solutions-title"
        eyebrow="Financial Solutions"
        title="Thoughtful solutions for every stage of growth"
        description="An overview of the areas in which we work. Product details are shared directly by our team."
      />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <li key={s.id}>
            <Reveal delay={i * 0.07} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-black/5 bg-white p-7">
                <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-mint text-brand">
                  <s.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-navy">{s.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{s.summary}</p>
                {showLearnMore && (
                  <ButtonLink to="/financial-solutions" variant="text" arrow className="mt-6">
                    Learn More
                  </ButtonLink>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      {unconfirmed && (
        <div className="mt-8">
          <ReviewNotice>
            Solution areas are illustrative and must be confirmed by the company before launch.
          </ReviewNotice>
        </div>
      )}
    </Section>
  );
}
