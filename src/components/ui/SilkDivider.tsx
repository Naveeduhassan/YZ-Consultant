interface SilkDividerProps {
  fromColor: string;
  toColor: string;
  variant?: 'wave-down' | 'arch-up' | 'ribbon-tilt';
  goldAccent?: boolean;
  className?: string;
}

/**
 * Organic curved SVG silk transition connecting contrasting dark-navy and
 * warm-ivory sections without harsh horizontal borders.
 */
export function SilkDivider({
  fromColor,
  toColor,
  variant = 'wave-down',
  goldAccent = true,
  className = '',
}: SilkDividerProps) {
  const pathMap = {
    'wave-down': {
      fill: 'M0,18 C360,104 1080,104 1440,18 L1440,110 L0,110 Z',
      stroke: 'M0,18 C360,104 1080,104 1440,18',
    },
    'arch-up': {
      fill: 'M0,92 C420,8 1020,8 1440,92 L1440,110 L0,110 Z',
      stroke: 'M0,92 C420,8 1020,8 1440,92',
    },
    'ribbon-tilt': {
      fill: 'M0,26 C420,98 980,6 1440,76 L1440,110 L0,110 Z',
      stroke: 'M0,26 C420,98 980,6 1440,76',
    },
  };

  const selected = pathMap[variant];

  return (
    <div
      className={`pointer-events-none relative w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: fromColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="block h-14 w-full sm:h-20 lg:h-24"
      >
        <path d={selected.fill} fill={toColor} />
        {goldAccent && (
          <path
            d={selected.stroke}
            fill="none"
            stroke="#C6A15B"
            strokeOpacity="0.42"
            strokeWidth="1.5"
          />
        )}
      </svg>
    </div>
  );
}
