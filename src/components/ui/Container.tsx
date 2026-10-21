import type { ElementType } from 'react';
import type { SectionProps } from '@/types';

interface ContainerProps extends SectionProps {
  as?: ElementType;
}

export function Container({ as: Tag = 'div', className = '', children, id }: ContainerProps) {
  return (
    <Tag id={id} className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </Tag>
  );
}
