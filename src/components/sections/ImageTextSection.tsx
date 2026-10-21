import type { ReactNode } from 'react';
import { EditorialVisual } from '@/components/ui/EditorialVisual';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface ImageTextSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  variant: 'skyline' | 'growth' | 'people';
  imageLabel: string;
  reverse?: boolean;
  tone?: 'white' | 'surface' | 'mint';
  children: ReactNode;
}

export default function ImageTextSection({
  id,
  eyebrow,
  title,
  variant,
  imageLabel,
  reverse = false,
  tone = 'white',
  children,
}: ImageTextSectionProps) {
  return (
    <Section
      tone={tone}
      labelledBy={id}
      className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
    >
      <Reveal className={reverse ? 'lg:order-2' : ''}>
        <EditorialVisual variant={variant} label={imageLabel} className="aspect-[4/3.4] w-full" />
      </Reveal>
      <Reveal delay={0.1}>
        <SectionHeading id={id} eyebrow={eyebrow} title={title} />
        <div className="-mt-4 space-y-5 text-lg leading-relaxed text-muted sm:-mt-6">
          {children}
        </div>
      </Reveal>
    </Section>
  );
}
