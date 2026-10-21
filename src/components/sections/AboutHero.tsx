import { ArrowUpRight, Building2, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Placeholder } from '@/components/common/Placeholder';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { company } from '@/config/company';
import { whyChooseUs } from '@/data/content';
import { notchClip } from '@/utils/notchClip';

const panelClip = notchClip({
  radius: 36,
  depth: 44,
  start: 34,
  end: 66,
  slant: 24,
  notchRadius: 14,
});

export default function AboutHero() {
  return (
    <section aria-labelledby="about-hero-title" className="bg-navy">
      <Container className="max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-5">
        <div
          className="relative overflow-hidden bg-gradient-to-br from-[#f5f7fa] via-[#dce6f2] to-[#a9bfdc]"
          style={{ clipPath: panelClip }}
        >
          <a
            href="#values-title"
            className="absolute bottom-2 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 text-sm font-semibold text-navy"
          >
            Our values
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
                About {company.shortName}
              </p>
              <h1
                id="about-hero-title"
                className="text-4xl leading-[1.08] font-extrabold text-navy sm:text-5xl xl:text-6xl"
              >
                Finance with purpose, delivered <span className="text-brand">with care</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy/75">
                {company.name} is a Non-Banking Financial Company in India, building lasting
                relationships through responsible financial services and ethical, transparent
                dealings.
              </p>
              <div className="mt-9 flex items-center gap-3">
                <Link
                  to="/financial-solutions"
                  className="rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand"
                >
                  Our Solutions
                </Link>
                <Link
                  to="/why-choose-us"
                  aria-label="Why choose us"
                  className="inline-flex size-12 items-center justify-center rounded-full border border-navy/40 text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </Link>
              </div>
              <ul className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-navy">
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
                  Serving since {company.foundedYear}
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
                  Non-Banking Financial Company
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.15} className="relative lg:justify-self-end">
              <span className="absolute -top-5 right-4 z-10 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white shadow-lg">
                <span className="size-2.5 rounded-full bg-[#ff9da2]" aria-hidden="true" />
                NBFC · India
              </span>
              <div className="w-full rounded-3xl bg-navy p-6 text-white shadow-2xl sm:p-8 lg:w-[440px]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-widest text-white/60 uppercase">
                      Corporate profile
                    </p>
                    <p className="mt-2 font-heading text-2xl font-extrabold">{company.name}</p>
                  </div>
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-[#ff9da2]">
                    <Building2 className="size-6" aria-hidden="true" />
                  </span>
                </div>
                <dl className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm">
                  <div>
                    <dt className="text-white/60">CIN</dt>
                    <dd className="mt-0.5">{company.cin ?? <Placeholder label="CIN" />}</dd>
                  </div>
                  <div>
                    <dt className="text-white/60">Registered office</dt>
                    <dd className="mt-0.5">
                      {company.registeredOffice ?? <Placeholder label="Registered office" />}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-white/60">Date of incorporation</dt>
                    <dd className="mt-0.5">
                      {company.incorporationDate} · {company.incorporationRoc}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-white/60">Registered with</dt>
                    <dd className="mt-0.5">
                      {company.currentRoc} · under {company.rbiOffice}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>

      <div className="group overflow-hidden py-8 sm:py-10">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              className="flex shrink-0 items-center gap-16 pr-16 font-heading text-xl font-extrabold whitespace-nowrap text-white/35 sm:text-2xl"
            >
              {whyChooseUs.map((v) => (
                <li key={v.title}>{v.title}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
