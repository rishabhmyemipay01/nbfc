import { Ear, Lightbulb, LifeBuoy, Sprout } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { approachSteps } from '@/data/content';

const stepIcons: LucideIcon[] = [Ear, Lightbulb, LifeBuoy, Sprout];

export default function ApproachSection() {
  return (
    <section aria-labelledby="approach-title" className="bg-mint py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
          <h2 id="approach-title" className="text-3xl font-extrabold sm:text-5xl">
            <span className="text-brand">Our Approach:</span>{' '}
            <span className="text-navy">built on respect</span>
          </h2>
          <p className="mt-5 text-lg text-ink sm:text-xl">
            How we work with the people and businesses who trust us.
          </p>
        </div>

        <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {approachSteps.map((step, i) => {
            const Icon = stepIcons[i] ?? Sprout;
            return (
              <li key={step.title} className="relative pt-4">
                <Reveal delay={i * 0.1}>
                  <div className="relative min-h-[15.5rem]">
                    <div className="relative ml-4 min-h-[15.5rem] overflow-hidden rounded-t-[1.75rem] rounded-b-2xl bg-white shadow-sm">
                      <Icon
                        className="absolute top-12 right-6 size-14 text-brand"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div className="px-5 pt-32 pb-12">
                        <h3 className="font-heading text-lg font-bold text-brand-deep">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {step.description}
                        </p>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-6 bg-brand" />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute -top-4 left-0 h-6 w-4 translate-y-24 rounded-bl-xl bg-navy"
                    />
                    <div className="absolute -top-4 left-0 flex h-28 w-40 items-center rounded-tl-[1.75rem] rounded-tr-[3rem] rounded-br-[2rem] bg-gradient-to-br from-[#2a4f82] to-navy pl-5">
                      <span className="font-heading text-4xl font-bold text-white">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 text-center">
          <ButtonLink to="/financial-solutions" arrow>
            Explore Our Services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
