import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigationItems } from '../../data/navigation';
import { useRouter, type AppRoute } from '../../lib/router';
import { BrandLogo } from '../ui/BrandLogo';

export function Navbar() {
  const { route, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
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

  const handleRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetRoute: AppRoute,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(targetRoute);
  };

  const handleBookConsultation = () => {
    setMobileOpen(false);
    if (route === '/') {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => {
          document.getElementById('studentName')?.focus({ preventScroll: true });
        }, 500);
        return;
      }
    }
    navigate('/contact');
  };

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex flex-col items-center px-3 pt-3 transition-all duration-300 sm:px-6 sm:pt-4">
      <div
        className={`pointer-events-auto flex w-full items-center justify-between gap-4 transition-all duration-500 ${
          scrolled
            ? 'max-w-6xl rounded-full border border-[#C6A15B]/35 bg-[#071A35]/95 px-4 py-2.5 shadow-[0_18px_45px_rgba(3,10,24,0.52),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl sm:px-6'
            : 'max-w-7xl rounded-2xl border border-transparent bg-transparent px-2 py-2.5 sm:px-4'
        }`}
      >
        <a
          href="/"
          onClick={(e) => handleRouteClick(e, '/')}
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
          aria-label="YZ Consultant — Home"
        >
          <BrandLogo variant="on-dark" />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {navigationItems.map((item) => {
            const isActive = route === item.route;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleRouteClick(e, item.route)}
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
            onClick={handleBookConsultation}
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
              const isActive = route === item.route;
              return (
                <a
                  key={item.id}
                  ref={idx === 0 ? firstMobileLinkRef : undefined}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleRouteClick(e, item.route)}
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
            onClick={handleBookConsultation}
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
