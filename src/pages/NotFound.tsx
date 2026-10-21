import { ArrowUpRight, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { usePageMeta } from '@/hooks/usePageMeta';

const quickLinks = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Financial Solutions', to: '/financial-solutions' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'FAQs', to: '/faqs' },
];

export default function NotFound() {
  usePageMeta('Page not found', 'The page you are looking for could not be found.');
  return (
    <section aria-labelledby="not-found-title" className="bg-surface py-12 sm:py-16 lg:py-20">
      <Container className="max-w-6xl">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#17437c] to-navy text-white sm:rounded-[2.5rem]">
          <div
            aria-hidden="true"
            className="absolute -top-28 -left-24 size-80 rounded-full bg-white/10 sm:size-96"
          />
          <div
            aria-hidden="true"
            className="absolute -top-20 -left-16 size-60 rounded-full bg-brand/60 sm:size-72"
          />
          <div
            aria-hidden="true"
            className="absolute -right-24 -bottom-40 size-96 rounded-full bg-[#2a64a3]/30 sm:size-[28rem]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-28 size-64 rounded-full bg-[#2a64a3]/60 sm:size-80"
          />

          <div className="relative px-6 py-14 text-center sm:px-12 sm:py-20">
            <span className="mx-auto mb-5 inline-flex size-14 items-center justify-center rounded-full bg-white text-brand">
              <Compass className="size-7" aria-hidden="true" />
            </span>
            <p
              aria-hidden="true"
              className="font-heading text-8xl leading-none font-extrabold tracking-tight text-white/15 sm:text-[10rem]"
            >
              404
            </p>
            <h1
              id="not-found-title"
              className="-mt-6 text-3xl font-extrabold sm:-mt-10 sm:text-5xl"
            >
              This page took a <span className="text-[#ff9da2]">wrong turn</span>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-lg text-white/85">
              The page you are looking for may have moved or no longer exists. Let&rsquo;s get you
              back on track.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink to="/" variant="light" arrow>
                Back to Home
              </ButtonLink>
              <Link
                to="/contact-us"
                className="rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-navy"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <nav aria-label="Helpful links" className="mt-8">
          <p className="mb-4 text-center text-sm font-semibold tracking-widest text-muted uppercase">
            Or try one of these
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="group flex items-center justify-between rounded-2xl border border-black/10 bg-white px-5 py-4 font-semibold text-navy transition-colors hover:border-brand hover:text-brand"
                >
                  {l.label}
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
