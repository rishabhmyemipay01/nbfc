import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { corporateAdvisor, directors, statutoryAuditor } from '@/data/management';
import type { Professional } from '@/types';

function PersonCard({ person, delay }: { person: Professional; delay: number }) {
  const initials = person.name
    .replace(/^(Mr\.|M\/s)\s+/, '')
    .split(' ')
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <Reveal delay={delay} className="h-full">
      <article className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-7">
        <span
          aria-hidden="true"
          className="mb-5 inline-flex size-14 items-center justify-center rounded-full bg-navy font-heading text-lg font-bold text-white"
        >
          {initials}
        </span>
        <h3 className="text-xl font-bold text-navy">{person.name}</h3>
        <p className="mt-1 text-sm font-semibold text-brand-deep">{person.role}</p>
        <p className="mt-4 leading-relaxed text-muted">{person.summary}</p>
        {person.highlights && (
          <ul className="mt-4 space-y-2 border-t border-black/10 pt-4 text-sm text-muted">
            {person.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        )}
      </article>
    </Reveal>
  );
}

export default function BoardSection() {
  return (
    <Section tone="surface" labelledBy="board-title">
      <SectionHeading
        id="board-title"
        eyebrow="Board & Management"
        title="Experienced leadership in finance"
        description="Our board brings vast experience of the finance sector and is well versed with the latest developments in it."
      />
      <ul className="grid gap-6 lg:grid-cols-3">
        {directors.map((d, i) => (
          <li key={d.name}>
            <PersonCard person={d} delay={i * 0.08} />
          </li>
        ))}
      </ul>
      <h3 className="mt-14 mb-6 font-heading text-2xl font-extrabold text-navy">
        Advisors & Auditors
      </h3>
      <ul className="grid gap-6 lg:grid-cols-2">
        {[corporateAdvisor, statutoryAuditor].map((p, i) => (
          <li key={p.name}>
            <PersonCard person={p} delay={i * 0.08} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
