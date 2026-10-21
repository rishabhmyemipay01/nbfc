import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';

interface PageBannerProps {
  title: string;
  description?: string;
  crumbs?: { label: string; to: string }[];
}

export default function PageBanner({ title, description, crumbs = [] }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="absolute -right-24 -bottom-40 size-[380px] rounded-full bg-brand/50"
      />
      <Container className="relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/70">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.to} className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5" aria-hidden="true" />
                <Link to={c.to} className="hover:text-white">
                  {c.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-1.5" aria-current="page">
              <ChevronRight className="size-3.5" aria-hidden="true" />
              {title}
            </li>
          </ol>
        </nav>
        <h1 className="max-w-3xl text-4xl leading-tight font-extrabold sm:text-5xl">{title}</h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
        )}
      </Container>
    </section>
  );
}
