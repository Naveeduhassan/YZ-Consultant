import { ChevronRight } from 'lucide-react';
import { useRouter, type AppRoute } from '../../lib/router';
import { SilkDivider } from '../ui/SilkDivider';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  breadcrumbLabel: string;
  bottomColor?: string;
}

export function PageHero({
  eyebrow,
  title,
  accentWord,
  subtitle,
  breadcrumbLabel,
  bottomColor = '#F7F5EF',
}: PageHeroProps) {
  const { navigate } = useRouter();

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="font-accent font-medium italic text-[#C6A15B]">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>, to: AppRoute) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <section className="relative overflow-hidden bg-[#071A35] pt-32 text-white sm:pt-36">
      {/* Subtle Ambient Horizon Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 50% at 75% 25%, rgba(21,62,117,0.55) 0%, transparent 65%), radial-gradient(ellipse 45% 35% at 20% 75%, rgba(198,161,91,0.16) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#A5B0C0]">
          <a
            href="/"
            onClick={(e) => handleHomeClick(e, '/')}
            className="transition-colors hover:text-[#C6A15B]"
          >
            Home
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
          <span className="font-medium text-white">{breadcrumbLabel}</span>
        </nav>

        {/* Eyebrow */}
        <div className="mb-4 inline-flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#C6A15B]" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-[0.22em] text-[#C6A15B] uppercase">
            {eyebrow}
          </span>
        </div>

        {/* Display Heading */}
        <h1 className="max-w-4xl font-display text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
          {renderTitle()}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D7DFEA] sm:text-lg">
          {subtitle}
        </p>
      </div>

      <SilkDivider fromColor="#071A35" toColor={bottomColor} variant="wave-down" />
    </section>
  );
}
