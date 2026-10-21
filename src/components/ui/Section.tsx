import type { SectionProps } from '@/types';
import { Container } from './Container';

interface Props extends SectionProps {
  tone?: 'white' | 'surface' | 'mint' | 'navy';
  labelledBy?: string;
}

const tones: Record<NonNullable<Props['tone']>, string> = {
  white: 'bg-white',
  surface: 'bg-surface',
  mint: 'bg-mint',
  navy: 'bg-navy text-white',
};

export function Section({ tone = 'white', className = '', children, id, labelledBy }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-16 sm:py-20 lg:py-24 ${tones[tone]}`}
    >
      <Container className={className}>{children}</Container>
    </section>
  );
}
