import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigationItems } from '../../data/navigation';
import { BrandLogo } from '../ui/BrandLogo';

interface NavbarProps {
  onBookConsultation: () => void;
}

export function Navbar({ onBookConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.05 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    firstMobileLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollToHref = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const target = document.getElementById(targetId);
    setMobileOpen(false);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex flex-col items-center px-3 pt-3 transition-all duration-300 sm:px-6 sm:pt-4">
      <div
        className={`pointer-events-auto flex w-full items-center justify-between gap-4 transition-all duration-500 ${
          scrolled
            ? 'liquid-glass-dark max-w-6xl rounded-full px-4 py-2.5 shadow-[0_18px_45px_rgba(3,10,24,0.52)] sm:px-6'
            : 'max-w-7xl rounded-2xl border border-transparent bg-transparent px-2 py-2.5 sm:px-4'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => scrollToHref(e, '#home')}
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
          aria-label="YZ Consultant — Return to top"
        >
          <BrandLogo variant="on-dark" />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navigationItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => scrollToHref(e, item.href)}
                className={`relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 xl:px-3.5 ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-[#D7DFEA] hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute right-3.5 bottom-1 left-3.5 h-[1.5px] rounded-full bg-[#C6A15B]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onBookConsultation}
            className="hidden shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#F6DFAB]/50 bg-[#C6A15B] px-4 py-2 text-sm font-semibold text-[#071A35] shadow-[0_10px_24px_rgba(198,161,91,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9BC82] lg:inline-flex xl:px-5 xl:py-2.5"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            ref={mobileToggleRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="liquid-glass inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="liquid-glass-dark pointer-events-auto mt-2.5 w-full max-w-5xl rounded-2xl p-4 shadow-2xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navigationItems.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  ref={idx === 0 ? firstMobileLinkRef : undefined}
                  href={item.href}
                  onClick={(e) => scrollToHref(e, item.href)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#153E75]/65 text-white'
                      : 'text-[#D7DFEA] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#C6A15B]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookConsultation();
            }}
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C6A15B] px-5 py-3.5 text-sm font-semibold text-[#071A35] transition-colors hover:bg-[#D9BC82]"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
