import { siteConfig } from '../../data/siteConfig';

interface BrandLogoProps {
  variant?: 'on-dark' | 'on-light';
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'on-dark',
  showTagline = false,
  className = '',
}: BrandLogoProps) {
  const isDarkSurface = variant === 'on-dark';

  if (siteConfig.branding.officialLogoSrc) {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src={siteConfig.branding.officialLogoSrc}
          alt={`${siteConfig.companyName} official logo`}
          className="h-10 w-auto object-contain"
        />
        {showTagline && (
          <span
            className={`hidden text-xs tracking-wider sm:inline ${
              isDarkSurface ? 'text-[#A5B0C0]' : 'text-[#435368]'
            }`}
          >
            {siteConfig.tagline}
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {/* Bespoke YZ monogram with subtle ascending flight arc until official logo file is supplied */}
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
          isDarkSurface
            ? 'border-[#C6A15B]/45 bg-[#091E3C]/95 shadow-[0_8px_22px_rgba(3,10,24,0.45)]'
            : 'border-[#071A35]/15 bg-[#071A35] shadow-sm'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none">
          <path
            d="M7 11L14.5 21.5V30H18.2V21.5L25.6 11H21.4L16.4 18.2L11.4 11H7Z"
            fill="#FFFFFF"
          />
          <path
            d="M21 13.5H31.8L21 26.8V30H32.5V26.8H25.5L32.5 18V11H21V13.5Z"
            fill="#C6A15B"
          />
          {/* Ascending orbital arc */}
          <path
            d="M8 28.5C16.5 24 25.5 18 33.5 9.5"
            stroke="#D9BC82"
            strokeOpacity="0.65"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="33.5" cy="9.5" r="1.4" fill="#F6DFAB" />
        </svg>
      </span>

      <span className="flex flex-col text-left leading-none">
        <span
          className={`font-display text-base font-bold tracking-[0.06em] uppercase sm:text-lg ${
            isDarkSurface ? 'text-white' : 'text-[#071A35]'
          }`}
        >
          YZ <span className="text-[#C6A15B]">Consultant</span>
        </span>
        <span
          className={`mt-1 whitespace-nowrap text-[10px] font-medium tracking-[0.1em] ${
            showTagline
              ? isDarkSurface
                ? 'text-[#A5B0C0]'
                : 'text-[#435368]'
              : isDarkSurface
                ? 'text-[#A5B0C0] uppercase'
                : 'text-[#435368] uppercase'
          }`}
        >
          {showTagline ? siteConfig.tagline : 'Education & Career'}
        </span>
      </span>
    </span>
  );
}
