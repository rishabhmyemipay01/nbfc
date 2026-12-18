import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { policies } from '@/data/policies';
import type { PolicySection } from '@/data/policySections';
import type { PolicyMetadata } from '@/types';
import PageBanner from './PageBanner';

interface PolicyLayoutProps {
  policy: PolicyMetadata;
  sections: PolicySection[];
}

export default function PolicyLayout({ policy, sections }: PolicyLayoutProps) {
  return (
    <>
      <PageBanner
        title={policy.title}
        description={policy.description}
        crumbs={[{ label: 'Policies & Disclosures', to: '/policies' }]}
      />
      <Container className="grid grid-cols-1 gap-12 py-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-16">
        <aside
          aria-label="Related policies"
          className="order-last lg:sticky lg:top-24 lg:order-first lg:self-start"
        >
          <h2 className="mb-3 font-heading text-sm font-bold tracking-wider text-brand uppercase">
            Policies
          </h2>
          <ul className="space-y-1">
            {policies.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/${p.slug}`}
                  aria-current={p.slug === policy.slug ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                    p.slug === policy.slug
                      ? 'bg-mint text-brand-deep'
                      : 'text-muted hover:bg-surface hover:text-navy'
                  }`}
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <article className="max-w-3xl min-w-0 wrap-anywhere [&_a]:font-medium [&_a]:text-navy [&_a]:underline [&_a]:decoration-navy/40 [&_a]:underline-offset-4 [&_a:hover]:text-brand-deep">
          {(policy.version || policy.effectiveDate) && (
            <p className="flex flex-wrap gap-x-4 text-sm font-semibold text-muted">
              {policy.version && <span>Version {policy.version}</span>}
              {policy.effectiveDate && <span>Effective from {policy.effectiveDate}</span>}
            </p>
          )}
          {policy.introduction && (
            <p className="mt-4 leading-relaxed text-ink">{policy.introduction}</p>
          )}
          {policy.shortcuts && (
            <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {policy.shortcuts.map(({ label, to }) => (
                <Link key={to} to={to}>
                  {label}
                </Link>
              ))}
            </nav>
          )}
          <div className="mt-8 space-y-10 first:mt-0">
            {sections.map((s, i) => (
              <section
                key={s.heading}
                id={s.id}
                aria-labelledby={`sec-${i}`}
                className="scroll-mt-24"
              >
                <h2 id={`sec-${i}`} className="text-2xl font-bold text-navy">
                  {i + 1}. {s.heading}
                </h2>
                <div className="mt-3 space-y-3 leading-relaxed text-muted">
                  {s.paragraphs?.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  {s.content}
                  {s.facts && (
                    <dl className="grid gap-x-6 gap-y-3 rounded-2xl bg-surface p-5 sm:grid-cols-[minmax(0,15rem)_1fr]">
                      {s.facts.map((f) => (
                        <div key={f.label} className="contents">
                          <dt className="font-semibold text-navy">{f.label}</dt>
                          <dd>{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </section>
            ))}
          </div>
        </article>
      </Container>
    </>
  );
}
