import { Suspense, lazy, useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Globe2, GraduationCap } from 'lucide-react';
import gsap from 'gsap';
import heroCampusImg from '../../assets/images/hero-campus.jpg';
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

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-silk-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-floating-pill', {
        y: 20,
        opacity: 0,
        duration: 0.95,
        delay: 0.35,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (bgImgRef.current) {
        gsap.to(bgImgRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#071A35] pt-28 sm:pt-32"
    >
      {/* Full-Bleed Golden-Hour Campus & Students Imagery with Radial Horizon Blend */}
      <div
        ref={bgImgRef}
        className="pointer-events-none absolute -top-6 right-0 bottom-0 left-0"
        aria-hidden="true"
      >
        <SmartImage
          src={heroCampusImg}
          alt="Students walking across a sunlit international university quadrangle at twilight"
          eager
          className="h-full w-full"
          imgClassName="scale-[1.04] object-cover object-center opacity-70 [mask-image:radial-gradient(ellipse_92%_86%_at_68%_48%,#000_38%,transparent_100%)]"
          fallbackLabel="YZ Consultant"
        />
        {/* Balanced Deep Navy Scrims keeping left text legible & right skyline open */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/95 via-[#071A35]/68 to-[#071A35]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-transparent to-[#071A35]/70" />
        {/* Warm Golden-Hour Horizon Glow */}
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 38% at 68% 82%, rgba(198,161,91,0.24) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* 3D WebGL Earth Horizon, Champagne Gold Orbital Flight Arc & Starfield */}
      <Suspense fallback={null}>
        <HeroHorizonCanvas />
      </Suspense>

      {/* Main Content — Uncluttered Left Thesis & Open Right Horizon */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Staggered Silk Reveal */}
          <div className="lg:col-span-7">
            <div className="hero-silk-reveal liquid-glass mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 sm:gap-3 sm:px-4">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#C6A15B]" aria-hidden="true" />
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#F6DFAB] uppercase sm:text-xs sm:tracking-[0.22em]">
                GUIDING DREAMS, BUILDING FUTURES
              </span>
            </div>

            <h1 className="hero-silk-reveal font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Your Global Education Journey{' '}
              <span className="font-accent font-medium italic text-[#C6A15B]">Starts Here.</span>
            </h1>

            <p className="hero-silk-reveal mt-6 max-w-xl text-base leading-relaxed text-[#E7ECF3] sm:text-lg md:text-xl">
              Explore international education opportunities, discover your future destination, and
              take the next step towards your academic ambitions with YZ Consultant.
            </p>

            <div className="hero-silk-reveal mt-9 flex flex-wrap items-center gap-4">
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

          {/* Right Column: Subtle Floating Glass Badge (leaving skyline & 3D horizon open) */}
          <div className="hidden justify-end pt-4 lg:col-span-5 lg:flex">
            <div className="hero-floating-pill liquid-glass inline-flex items-center gap-3 rounded-2xl px-4 py-3">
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

      {/* Pond Ripple Scroll Indicator + Organic Curved Silk Transition to Warm Ivory */}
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
