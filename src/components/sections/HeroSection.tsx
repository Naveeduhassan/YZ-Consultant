import { Suspense, lazy, useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Compass, GraduationCap, MapPin, Phone } from 'lucide-react';
import gsap from 'gsap';
import heroCampusImg from '../../assets/images/hero-campus.jpg';
import { siteConfig } from '../../data/siteConfig';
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

      gsap.from('.hero-depth-card', {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.16,
        delay: 0.25,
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
      {/* Full-Bleed Golden-Hour Campus & Students Imagery with Radial Horizon Blend & Parallax */}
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
          imgClassName="scale-[1.04] object-cover object-center opacity-60 [mask-image:radial-gradient(ellipse_90%_85%_at_68%_48%,#000_35%,transparent_100%)]"
          fallbackLabel="YZ Consultant"
        />
        {/* Balanced Deep Navy Gradient Scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/95 via-[#071A35]/78 to-[#071A35]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-[#071A35]/15 to-[#071A35]/75" />
        {/* Warm Golden-Hour Horizon Glow */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 36% at 64% 84%, rgba(198,161,91,0.22) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Previous 3D WebGL Earth Horizon, Champagne Gold Orbital Flight Arc & Starfield */}
      <Suspense fallback={null}>
        <HeroHorizonCanvas />
      </Suspense>

      {/* Main Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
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

            <p className="hero-silk-reveal mt-6 max-w-2xl text-base leading-relaxed text-[#E7ECF3] sm:text-lg md:text-xl">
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

          {/* Right Column: Two Gentle Floating Liquid Glass Depth Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="hero-depth-card liquid-glass-dark rounded-2xl p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C6A15B] uppercase">
                    Timergara Advisory Office
                  </span>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-white">
                    {siteConfig.companyName}
                  </h2>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C6A15B]/40 bg-[#C6A15B]/15 text-[#C6A15B]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#E7ECF3]">
                {siteConfig.location.fullAddress}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/12 pt-3.5 text-xs text-[#A5B0C0]">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#C6A15B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.location.googleMapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#C6A15B] transition-colors hover:text-[#F6DFAB]"
                >
                  <span>View on Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-depth-card liquid-glass rounded-2xl p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-[#153E75]/65 text-[#C6A15B]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#F6DFAB] uppercase">
                    Human-First Guidance
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E7ECF3]">
                    Honest, one-on-one counselling for students and parents—covering study options,
                    applications, documentation, and pre-departure readiness.
                  </p>
                </div>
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
