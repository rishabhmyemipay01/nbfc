interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  inverse?: boolean;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  inverse = false,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';
  return (
    <div className={`mb-10 max-w-2xl sm:mb-14 ${alignment}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-semibold tracking-widest uppercase ${inverse ? 'text-[#ff9da2]' : 'text-brand'}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`text-3xl leading-tight font-extrabold sm:text-4xl ${inverse ? 'text-white' : 'text-navy'}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${inverse ? 'text-white/80' : 'text-muted'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
