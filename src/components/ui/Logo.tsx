import { Link } from 'react-router-dom';
import { company } from '@/config/company';

interface LogoProps {
  inverse?: boolean;
}

export function Logo({ inverse = false }: LogoProps) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${company.name} – home`}>
      <img
        src="/images/logo/shp-logo.png"
        alt=""
        width={320}
        height={320}
        className="size-11 shrink-0 rounded-full"
      />
      <span className="leading-tight">
        <span
          className={`block font-heading text-base font-extrabold sm:text-lg ${inverse ? 'text-white' : 'text-navy'}`}
        >
          Sukhchain Hire Purchase
        </span>
        <span
          className={`block text-[11px] font-semibold tracking-widest uppercase ${inverse ? 'text-white/70' : 'text-brand-deep'}`}
        >
          Pvt Ltd · NBFC
        </span>
      </span>
    </Link>
  );
}
