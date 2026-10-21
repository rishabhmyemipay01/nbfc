import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { notchClip } from '@/utils/notchClip';

const panelClip = notchClip({
  radius: 36,
  depth: 44,
  start: 34,
  end: 66,
  slant: 24,
  notchRadius: 14,
});

export interface GlanceRow {
  label: string;
  value: ReactNode;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  /** Final words of the title, shown in the accent colour. */
  accent: string;
  description: string;
  actions?: ReactNode;
  glanceTitle: string;
  glance: GlanceRow[];
  /** id of the section the notch link scrolls to. */
  nextId: string;
  nextLabel: string;
}

/** Shared hero for inner pages: gradient panel with a notched bottom edge and an "at a glance" card. */
export default function PageHero({
  eyebrow,
  title,
  accent,
  description,
  actions,
  glanceTitle,
  glance,
  nextId,
  nextLabel,
}: PageHeroProps) {
  return (
    <section aria-labelledby="page-hero-title" className="bg-navy pb-4 sm:pb-5">
      <Container className="max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-5">
        <div
          className="relative overflow-hidden bg-gradient-to-br from-[#f5f7fa] via-[#dce6f2] to-[#a9bfdc]"
          style={{ clipPath: panelClip }}
        >
          <a
            href={`#${nextId}`}
            className="absolute bottom-2 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 text-sm font-semibold text-navy"
          >
            {nextLabel}
            <ChevronDown className="size-4" aria-hidden="true" />
          </a>
          <div
            aria-hidden="true"
            className="absolute inset-0 [background-image:radial-gradient(#153e75_1.5px,transparent_1.5px)] [mask-image:radial-gradient(ellipse_at_70%_60%,black,transparent_70%)] [background-size:14px_14px] opacity-40"
          />
          <div className="relative grid items-center gap-12 px-6 pt-10 pb-[calc(2rem+44px)] sm:px-12 sm:pt-12 sm:pb-[calc(3rem+44px)] lg:grid-cols-[1.1fr_0.9fr] lg:px-16 lg:pt-14 lg:pb-[calc(3rem+44px)]">
            <Reveal>
              <div className="mb-3 h-0.5 w-16 bg-brand" aria-hidden="true" />
              <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-brand-deep uppercase">
                {eyebrow}
              </p>
              <h1
                id="page-hero-title"
                className="text-4xl leading-[1.08] font-extrabold text-navy sm:text-5xl xl:text-6xl"
              >
                {title} <span className="text-brand">{accent}</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy/75">{description}</p>
              {actions && (
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">{actions}</div>
              )}
            </Reveal>

            <Reveal delay={0.15} className="lg:justify-self-end">
              <div className="w-full rounded-3xl bg-navy p-6 text-white shadow-2xl sm:p-8 lg:w-[440px]">
                <p className="text-xs tracking-widest text-white/60 uppercase">{glanceTitle}</p>
                <dl className="mt-5 space-y-4 text-sm">
                  {glance.map((row, i) => (
                    <div key={row.label} className={i > 0 ? 'border-t border-white/15 pt-4' : ''}>
                      <dt className="text-white/60">{row.label}</dt>
                      <dd className="mt-0.5 text-base font-semibold">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
