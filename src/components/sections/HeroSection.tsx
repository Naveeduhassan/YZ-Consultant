import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Globe2, GraduationCap } from 'lucide-react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { PondRippleButton } from '../ui/PondRippleButton';
import { SilkDivider } from '../ui/SilkDivider';
import { SmartImage } from '../ui/SmartImage';

const HeroHorizonCanvas = lazy(() => import('../three/HeroHorizonCanvas'));

interface HeroSectionProps {
  onExploreDestinations: () => void;
  onBookConsultation: () => void;
}

export function HeroSection({
  onExploreDestinations,
  onBookConsultation,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();
  const [enableDesktopWebGL, setEnableDesktopWebGL] = useState(false);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;

    const isDesktopFinePointer =
      window.innerWidth >= 1024 && !window.matchMedia('(pointer: coarse)').matches;

    if (!isDesktopFinePointer) return;

    // Defer optional 3D WebGL horizon until after initial Hero paint
    const timer = window.setTimeout(() => {
      setEnableDesktopWebGL(true);
    }, 120);

    let cleanupGsap: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current || !bgImgRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.to(bgImgRef.current, {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }, sectionRef);
        cleanupGsap = () => ctx.revert();
      },
    );

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanupGsap?.();
    };
  }, [prefersReduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#071A35] pt-28 sm:pt-32"
    >
      {/* Preloaded Full-Bleed Golden-Hour Campus & Students Imagery */}
      <div
        ref={bgImgRef}
        className="pointer-events-none absolute -top-6 right-0 bottom-0 left-0"
        aria-hidden="true"
      >
        <SmartImage
          src="/images/hero-campus.jpg"
          srcSet="/images/hero-campus-mobile.jpg 800w, /images/hero-campus.jpg 1600w"
          sizes="100vw"
          alt="Students walking across a sunlit international university quadrangle at twilight"
          eager
          fetchPriority="high"
          className="h-full w-full"
          imgClassName="scale-[1.03] object-cover object-center opacity-72 md:[mask-image:radial-gradient(ellipse_92%_86%_at_68%_48%,#000_38%,transparent_100%)]"
          fallbackLabel="YZ Consultant"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/95 via-[#071A35]/68 to-[#071A35]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-transparent to-[#071A35]/70" />
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 38% at 68% 82%, rgba(198,161,91,0.24) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* Desktop-Only Deferred 3D WebGL Horizon */}
      {enableDesktopWebGL && (
        <Suspense fallback={null}>
          <HeroHorizonCanvas />
        </Suspense>
      )}

      {/* Main Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="liquid-glass mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 sm:gap-3 sm:px-4">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#C6A15B]" aria-hidden="true" />
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#F6DFAB] uppercase sm:text-xs sm:tracking-[0.22em]">
                GUIDING DREAMS, BUILDING FUTURES
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Your Global Education Journey{' '}
              <span className="font-accent font-medium italic text-[#C6A15B]">Starts Here.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E7ECF3] sm:text-lg md:text-xl">
              Explore international education opportunities, discover your future destination, and
              take the next step towards your academic ambitions with YZ Consultant.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <PondRippleButton
                variant="gold"
                onClick={onExploreDestinations}
                className="px-7 py-4 text-sm sm:text-base"
              >
                <span>Explore Destinations</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </PondRippleButton>

              <PondRippleButton
                variant="glass"
                onClick={onBookConsultation}
                className="px-7 py-4 text-sm sm:text-base"
              >
                <span>Book Consultation</span>
              </PondRippleButton>
            </div>
          </div>

          {/* Right Column: Subtle Floating Glass Badge */}
          <div className="hidden justify-end pt-4 lg:col-span-5 lg:flex">
            <div className="liquid-glass inline-flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-[#153E75]/60 text-[#C6A15B]">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="text-left leading-tight">
                <div className="font-display text-xs font-semibold text-white">Study Abroad</div>
                <div className="mt-0.5 text-[11px] text-[#D7DFEA]">Live Your Dream</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pond Ripple Scroll Indicator + Silk Divider */}
      <div className="relative z-20 mt-8">
        <div className="relative z-30 mx-auto -mb-6 flex justify-center">
          <a
            href="#destinations"
            onClick={(e) => {
              e.preventDefault();
              onExploreDestinations();
            }}
            aria-label="Scroll to Explore Destinations"
            className="liquid-glass-dark group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A15B]/60 text-[#C6A15B] shadow-xl transition-transform duration-300 hover:-translate-y-0.5"
          >
            {!prefersReduced && (
              <span
                aria-hidden="true"
                className="animate-pond-ripple pointer-events-none absolute inset-0 rounded-full border border-[#C6A15B]/55"
              />
            )}
            <ArrowDown
              className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <SilkDivider fromColor="transparent" toColor="#F7F5EF" variant="wave-down" />
      </div>
    </section>
  );
}
