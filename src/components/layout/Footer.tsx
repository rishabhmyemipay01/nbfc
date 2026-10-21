import { Link } from 'react-router-dom';
import { Placeholder } from '@/components/common/Placeholder';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { company } from '@/config/company';
import { footerColumns } from '@/data/navigation';

export default function Footer() {
  const { contact } = company;
  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white">
      <img
        src="/images/footer/footer-bg.jpg"
        alt=""
        aria-hidden="true"
        width={1920}
        height={640}
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/30"
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.4fr_2.6fr]">
        <div>
          <Logo inverse />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
            {company.description}
          </p>
          <address className="mt-6 space-y-1.5 text-sm text-white/75 not-italic">
            <p>{contact.address ?? <Placeholder label="Registered office address" />}</p>
            <p>{contact.email ?? <Placeholder label="Email" />}</p>
            <p>{contact.phone ?? <Placeholder label="Phone" />}</p>
          </address>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 font-heading text-sm font-bold tracking-wider text-[#ff9da2] uppercase">
                {col.title}
              </h2>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>

      <div className="border-t border-white/10">
        <Container className="space-y-3 py-6 text-xs leading-relaxed text-white/60">
          <p>
            {company.name} is a Non-Banking Financial Company and is not a bank. CIN:{' '}
            {company.cin ?? <Placeholder label="CIN" />} · RBI Certificate of Registration:{' '}
            {company.rbiRegistrationNumber ?? <Placeholder label="RBI registration no." />}
          </p>
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved. This website is for
            information only and does not constitute an offer.
          </p>
        </Container>
      </div>
    </footer>
  );
}
