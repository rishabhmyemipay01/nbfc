type Variant = 'skyline' | 'growth' | 'people';

interface EditorialVisualProps {
  variant?: Variant;
  label: string;
  className?: string;
}

/**
 * Original vector artwork used where photography will be placed.
 * Replace with licensed photographs by swapping this component for an <img> when supplied.
 */
export function EditorialVisual({
  variant = 'skyline',
  label,
  className = '',
}: EditorialVisualProps) {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-navy ${className}`}>
      <svg
        viewBox="0 0 600 640"
        role="img"
        aria-label={label}
        className="size-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d4f8f" />
            <stop offset="1" stopColor="#153e75" />
          </linearGradient>
        </defs>
        <rect width="600" height="640" fill={`url(#sky-${variant})`} />
        <circle cx="440" cy="170" r="120" fill="#ef3038" opacity="0.55" />
        <circle cx="440" cy="170" r="70" fill="#ff6b72" opacity="0.35" />

        {variant === 'skyline' && (
          <g fill="#0f2f5a">
            <rect x="30" y="360" width="80" height="280" />
            <rect x="120" y="270" width="100" height="370" />
            <rect x="230" y="320" width="70" height="320" />
            <rect x="310" y="210" width="110" height="430" />
            <rect x="430" y="300" width="80" height="340" />
            <rect x="520" y="380" width="80" height="260" />
            <g fill="#ff6b72" opacity="0.85">
              {[300, 340, 380, 420].map((y) => (
                <rect key={y} x="145" y={y} width="12" height="14" />
              ))}
              {[250, 300, 350, 400, 450].map((y) => (
                <rect key={y} x="340" y={y} width="12" height="14" />
              ))}
              {[330, 370, 410].map((y) => (
                <rect key={y} x="455" y={y} width="12" height="14" />
              ))}
            </g>
          </g>
        )}

        {variant === 'growth' && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={70 + i * 100}
                y={520 - (i + 1) * 70}
                width="64"
                height={(i + 1) * 70 + 120}
                rx="10"
                fill={i === 4 ? '#ff6b72' : '#ef3038'}
                opacity={0.55 + i * 0.1}
              />
            ))}
            <path
              d="M60 470 C 180 400, 260 420, 340 320 S 480 190, 560 130"
              fill="none"
              stroke="#fff"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.9"
            />
          </g>
        )}

        {variant === 'people' && (
          <g>
            <circle cx="220" cy="340" r="52" fill="#e8eef6" />
            <path d="M120 600c0-90 45-150 100-150s100 60 100 150z" fill="#ef3038" />
            <circle cx="390" cy="360" r="46" fill="#cdd9e8" />
            <path d="M300 610c0-80 40-135 90-135s90 55 90 135z" fill="#153e75" />
          </g>
        )}
      </svg>
    </div>
  );
}
