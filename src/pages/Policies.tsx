import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '@/components/sections/PageHero';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { policies } from '@/data/policies';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function Policies() {
  usePageMeta('Policies & Disclosures', 'Policies, codes and regulatory disclosures.');
  return (
    <>
      <PageHero
        eyebrow="Policies & Disclosures"
        title="Transparent policies,"
        accent="clearly disclosed"
        description="Our policies, codes and statutory information in one place."
        actions={
          <>
            <ButtonLink to="/grievance-redressal" arrow>
              Grievance Redressal
            </ButtonLink>
            <ButtonLink to="/interest-rate-policy#loan-charges" variant="text" arrow>
              Loan charges
            </ButtonLink>
          </>
        }
        glanceTitle="In this section"
        glance={[
          { label: 'Customer policies', value: 'Privacy, Terms, Fair Practices' },
          { label: 'Pricing', value: 'Interest rates and loan charges' },
          { label: 'Regulatory', value: 'Disclosures and grievance redressal' },
        ]}
        nextId="policy-list"
        nextLabel="All policies"
      />
      <Container id="policy-list" className="py-14 lg:py-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {policies.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-black/10 p-7 transition-colors hover:border-brand hover:bg-surface"
              >
                <p.icon className="mb-4 size-7 text-brand" aria-hidden="true" />
                <h2 className="text-xl font-bold text-navy">{p.title}</h2>
                <p className="mt-2 flex-1 text-muted">{p.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand">
                  Read more
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
