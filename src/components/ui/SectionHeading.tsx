interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  accentWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'dark' | 'light';
}

export function SectionHeading({
  eyebrow,
  heading,
  accentWord,
  subtitle,
  align = 'left',
  theme = 'dark',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  const renderHeading = () => {
    if (!accentWord || !heading.includes(accentWord)) {
      return heading;
    }
    const parts = heading.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="font-accent font-medium italic text-[#C6A15B]">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <div className={`flex max-w-3xl flex-col ${alignClasses}`}>
      <div className="mb-4 inline-flex items-center gap-3">
        <span className="h-[1px] w-8 bg-[#C6A15B]" aria-hidden="true" />
        <span
          className={`text-xs font-semibold tracking-[0.22em] uppercase ${
            isDark ? 'text-[#C6A15B]' : 'text-[#153E75]'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-display text-3xl leading-[1.12] font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          isDark ? 'text-white' : 'text-[#071A35]'
        }`}
      >
        {renderHeading()}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-[#A5B0C0]' : 'text-[#435368]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
