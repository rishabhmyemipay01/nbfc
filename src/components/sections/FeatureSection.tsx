import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { ValuePoint } from '@/types';

interface FeatureSectionProps {
  id: string;
  /** Optional anchor id for the section element, used by in-page links. */
  sectionId?: string;
  eyebrow: string;
  title: string;
  description?: string;
  points: ValuePoint[];
  tone?: 'white' | 'surface' | 'mint' | 'navy';
}

export default function FeatureSection({
  id,
  sectionId,
  eyebrow,
  title,
  description,
  points,
  tone = 'white',
}: FeatureSectionProps) {
  const dark = tone === 'navy';
  return (
    <Section tone={tone} labelledBy={id} id={sectionId}>
      <SectionHeading
        id={id}
        eyebrow={eyebrow}
        title={title}
        description={description}
        inverse={dark}
      />
      <ul
        className={`grid gap-x-10 gap-y-10 sm:grid-cols-2 ${points.length % 3 === 0 || points.length === 5 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}
      >
        {points.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 0.06}>
              <div className={`border-t-2 pt-6 ${dark ? 'border-[#ff6b72]' : 'border-brand'}`}>
                <p.icon
                  className={`mb-4 size-7 ${dark ? 'text-[#ff9da2]' : 'text-brand'}`}
                  aria-hidden="true"
                />
                <h3 className={`text-xl font-bold ${dark ? 'text-white' : 'text-navy'}`}>
                  {p.title}
                </h3>
                <p className={`mt-2 leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>
                  {p.description}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
