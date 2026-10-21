import { BarChart3, ShieldCheck, Users } from 'lucide-react';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { company } from '@/config/company';

const highlights = [
  {
    title: 'Transparent',
    text: 'Ethical and transparent dealings',
    icon: ShieldCheck,
    tint: 'bg-brand/10 text-brand',
  },
  {
    title: 'People First',
    text: 'Qualified staff and experienced management',
    icon: Users,
    tint: 'bg-navy/10 text-navy',
  },
  {
    title: 'Responsible Growth',
    text: 'Supporting the transport and infrastructure sector',
    icon: BarChart3,
    tint: 'bg-brand/10 text-brand',
  },
];

interface AboutStoryProps {
  /** "home" is the shorter landing-page version; "about" adds the full story and highlights. */
  variant?: 'about' | 'home';
}

export default function AboutStory({ variant = 'about' }: AboutStoryProps) {
  const isHome = variant === 'home';
  const stats = [
    { label: 'Established in', value: String(company.foundedYear), sub: 'ROC Punjab' },
    {
      label: 'Operating in',
      value: `${company.operatingLocations.length} Cities`,
      sub: 'and surrounding areas',
    },
    { label: 'Committed to', value: 'Excellence', sub: 'and ethical dealings' },
  ];

  return (
    <Section
      id="about"
      labelledBy="who-title"
      className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24"
    >
      <Reveal className="relative mb-10 lg:mb-0">
        <div
          aria-hidden="true"
          className="absolute -top-6 -right-4 bottom-[-1.5rem] left-8 rounded-3xl bg-mint"
        />
        <div
          aria-hidden="true"
          className="absolute top-16 -right-5 h-36 w-5 rounded-r-xl bg-brand"
        />
        <div className="relative aspect-[5/5.4] overflow-hidden rounded-3xl">
          <img
            src="/images/about/about-towers.jpg"
            alt="Modern glass office towers rising against a pale blue sky"
            width={1400}
            height={933}
            loading="lazy"
            className="size-full object-cover object-[55%_50%]"
          />
          <div className="absolute top-5 left-5 rounded-2xl bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
            <p className="flex items-start gap-2 text-sm leading-tight font-bold text-navy">
              <span className="mt-1 size-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              Non-Banking
              <br />
              Financial Company
            </p>
            <p className="mt-2 border-t border-navy/15 pt-2 text-[11px] font-semibold tracking-widest text-muted uppercase">
              India
            </p>
          </div>
        </div>
        <dl className="absolute right-3 -bottom-8 left-3 grid grid-cols-3 divide-x divide-white/15 rounded-2xl bg-navy px-2 py-5 text-white shadow-xl sm:right-16 sm:left-0 sm:px-3 lg:-left-6">
          {stats.map((s) => (
            <div key={s.label} className="px-2 sm:px-4">
              <dt className="text-[11px] text-white/70 sm:text-sm">{s.label}</dt>
              <dd className="mt-1 font-heading text-lg leading-tight font-extrabold sm:text-2xl">
                {s.value}
              </dd>
              <dd className="mt-0.5 text-[11px] text-white/70 sm:text-sm">{s.sub}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mb-3 h-0.5 w-16 bg-brand" aria-hidden="true" />
        <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-brand-deep uppercase">
          About {company.shortName}
        </p>
        <h2
          id="who-title"
          className="text-3xl leading-tight font-extrabold text-navy sm:text-4xl lg:text-5xl"
        >
          {isHome ? (
            <>
              Finance with purpose, delivered <span className="text-brand">with care</span>
            </>
          ) : (
            <>
              Established in {company.foundedYear},{' '}
              <span className="text-brand">built on trust</span>
            </>
          )}
        </h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
          {isHome ? (
            <p>
              {company.name} is a Non-Banking Financial Company established in {company.foundedYear}
              , financing new and used automobiles across {company.operatingLocations.join(', ')}{' '}
              and surrounding locations. Our mission is to offer financial solutions that are
              transparent, responsible and genuinely useful to the people and businesses we serve.
            </p>
          ) : (
            <>
              <p>
                {company.name} was established with the vision to support transport and
                infrastructure sector growth by providing finance facilities for all kinds of
                automobiles. We aim to be known not only by our volumes but also by our value.
              </p>
              <p>
                We operate in {company.operatingLocations.join(', ')} and their surrounding
                locations, and are also involved in a co-lending or BC business model with Shriram
                Finance Limited.
              </p>
            </>
          )}
        </div>

        {!isHome && (
          <ul className="mt-9 grid gap-6 sm:grid-cols-3">
            {highlights.map((h) => (
              <li key={h.title}>
                <span
                  className={`mb-3 inline-flex size-12 items-center justify-center rounded-full ${h.tint}`}
                >
                  <h.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-bold text-navy">{h.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{h.text}</p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          {isHome ? (
            <>
              <ButtonLink to="/about-us" arrow>
                About Us
              </ButtonLink>
              <ButtonLink to="/financial-solutions" variant="text" arrow>
                Our Solutions
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink to="/financial-solutions" arrow>
                Our Solutions
              </ButtonLink>
              <ButtonLink to="/why-choose-us" variant="text" arrow>
                Why Choose Us
              </ButtonLink>
            </>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
