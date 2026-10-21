import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { governancePoints } from '@/data/content';

const labels = [
  { text: 'Customers', position: 'top-[46%] left-0' },
  { text: 'Regulators', position: 'top-[44%] right-0' },
  { text: 'Policies & Disclosures', position: 'bottom-0 left-[4%] max-w-28' },
  { text: 'Sustainable Growth', position: 'right-[3%] bottom-0 max-w-24' },
];

export default function TrustSection() {
  return (
    <section
      aria-labelledby="trust-title"
      className="bg-gradient-to-br from-[#17437c] to-navy py-12 text-white sm:py-14 lg:py-16"
    >
      <Container className="grid max-w-[1700px] items-center gap-10 lg:grid-cols-2 lg:gap-8">
        <div>
          <Reveal>
            <p className="text-sm font-bold tracking-wider uppercase">Trust &amp; Governance</p>
            <h2
              id="trust-title"
              className="mt-3 text-3xl leading-tight font-extrabold sm:text-4xl xl:text-[2.75rem]"
            >
              Accountable to customers and regulators
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
              Good governance is the foundation of every financial relationship.
            </p>
          </Reveal>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {governancePoints.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <article className="h-full rounded-3xl border border-white/15 bg-white/[0.04] p-5">
                    <span className="mb-3 inline-flex size-10 items-center justify-center rounded-full bg-white text-brand">
                      <p.icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold">{p.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/75">{p.description}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.15} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <img
            src="/images/governance/financial-authority-network.png"
            alt="Isometric illustration of a central institution connected to customers, regulators, policies and sustainable growth"
            width={1536}
            height={1024}
            loading="lazy"
            className="w-full"
          />
          {labels.map((l) => (
            <span
              key={l.text}
              aria-hidden="true"
              className={`absolute flex items-center gap-2 text-[10px] leading-tight font-bold tracking-widest uppercase sm:text-xs ${l.position}`}
            >
              <span className="size-1.5 shrink-0 rounded-full bg-white" />
              {l.text}
            </span>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
