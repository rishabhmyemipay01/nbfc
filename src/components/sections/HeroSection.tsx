import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { company } from '@/config/company';

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex flex-col overflow-hidden bg-surface"
    >
      <Container className="relative z-10 py-14 sm:py-20 md:py-28 lg:py-36">
        <Reveal className="max-w-xl md:max-w-[46%] xl:max-w-xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-brand-deep">
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
            Non-Banking Financial Company · India
          </p>
          <h1
            id="hero-title"
            className="text-4xl leading-[1.08] font-extrabold text-navy sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl"
          >
            {company.tagline}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            {company.shortName} brings transparency, responsibility and professional service to
            financial solutions, so that individuals and businesses can plan with confidence.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink to="/financial-solutions" arrow>
              Explore Our Services
            </ButtonLink>
            <ButtonLink to="/about-us" variant="text" arrow>
              Know More About Us
            </ButtonLink>
          </div>
        </Reveal>
      </Container>

      <img
        src="/images/hero/hero.jpg"
        alt="Two professionals reviewing financial documents together in a modern office"
        width={1920}
        height={1080}
        fetchPriority="high"
        className="aspect-[4/3] w-full object-cover object-[75%_50%] md:absolute md:inset-0 md:aspect-auto md:h-full md:object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-gradient-to-r from-surface via-surface/80 via-40% to-transparent md:block"
      />
    </section>
  );
}
