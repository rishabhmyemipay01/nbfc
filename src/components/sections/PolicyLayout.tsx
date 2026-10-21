import { Link } from 'react-router-dom';
import { Placeholder, ReviewNotice } from '@/components/common/Placeholder';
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
      <Container className="grid gap-12 py-14 lg:grid-cols-[260px_1fr] lg:py-20">
        <aside aria-label="Related policies" className="lg:sticky lg:top-24 lg:self-start">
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

        <article className="max-w-3xl">
          <ReviewNotice>
            This page is a draft prepared from the company&rsquo;s summary document and standard
            NBFC practice. Items highlighted in amber are still missing. Have legal and compliance
            review and approve it before the site is made public.
          </ReviewNotice>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-2 text-sm text-muted">
            <div>
              <dt className="inline font-semibold text-navy">Effective date: </dt>
              <dd className="inline">{policy.effectiveDate ?? <Placeholder />}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-navy">Version: </dt>
              <dd className="inline">{policy.version ?? <Placeholder />}</dd>
            </div>
          </dl>
          <div className="mt-8 space-y-8">
            {sections.map((s, i) => (
              <section key={s.heading} aria-labelledby={`sec-${i}`}>
                <h2 id={`sec-${i}`} className="text-2xl font-bold text-navy">
                  {i + 1}. {s.heading}
                </h2>
                <div className="mt-3 space-y-3 leading-relaxed text-muted">
                  {s.paragraphs?.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  {s.bullets && (
                    <ul className="space-y-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
                            aria-hidden="true"
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.facts && (
                    <dl className="grid gap-x-6 gap-y-3 rounded-2xl bg-surface p-5 sm:grid-cols-[minmax(0,15rem)_1fr]">
                      {s.facts.map((f) => (
                        <div key={f.label} className="contents">
                          <dt className="font-semibold text-navy">{f.label}</dt>
                          <dd>{f.value ?? <Placeholder label={f.label} />}</dd>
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
