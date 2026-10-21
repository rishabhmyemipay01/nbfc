import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'outline' | 'light' | 'text';

interface ButtonLinkProps {
  to: string;
  variant?: Variant;
  children: ReactNode;
  arrow?: boolean;
  className?: string;
}

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-deep px-7 py-3.5 rounded-full',
  outline: 'border border-navy text-navy hover:bg-navy hover:text-white px-7 py-3.5 rounded-full',
  light: 'bg-white text-brand-deep hover:bg-mint px-7 py-3.5 rounded-full',
  text: 'text-brand hover:text-brand-deep underline-offset-4 hover:underline',
};

export function ButtonLink({
  to,
  variant = 'primary',
  children,
  arrow = false,
  className = '',
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
