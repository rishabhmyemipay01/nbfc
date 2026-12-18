import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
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
          <address className="mt-6 space-y-3 text-sm text-white/80 not-italic">
            {contact.address && (
              <p className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#ff9da2]" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-white">Registered Office</span>
                  {contact.address}
                </span>
              </p>
            )}
            {contact.phoneNumbers.length > 0 && (
              <p className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-[#ff9da2]" aria-hidden="true" />
                <span>
                  {contact.phoneNumbers.map((n, i) => (
                    <span key={n}>
                      {i > 0 && ', '}
                      <a
                        href={`tel:${n.replace(/[^+\d]/g, '')}`}
                        className="hover:text-white hover:underline"
                      >
                        {n}
                      </a>
                    </span>
                  ))}
                </span>
              </p>
            )}
            {contact.email && (
              <p className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-[#ff9da2]" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="hover:text-white hover:underline">
                  {contact.email}
                </a>
              </p>
            )}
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
            {company.name}
            {company.formerName && ` (formerly known as ${company.formerName})`} is a Non-Banking
            Financial Company and is not a bank.
            {company.cin && ` CIN: ${company.cin}`}
            {company.rbiRegistrationNumber && (
              <>
                {' · RBI Certificate of Registration: '}
                <Link
                  to="/regulatory-disclosures#rbi-registration"
                  className="underline underline-offset-2 hover:text-white"
                >
                  {company.rbiRegistrationNumber}
                </Link>
              </>
            )}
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
