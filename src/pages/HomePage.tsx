import { Suspense, lazy, useEffect, useRef } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { SectionSkeleton } from '../components/ui/SectionSkeleton';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { useRouter } from '../lib/router';

const DestinationsSection = lazy(() =>
  import('../components/sections/DestinationsSection').then((m) => ({
    default: m.DestinationsSection,
  })),
);
const ServicesSection = lazy(() =>
  import('../components/sections/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  })),
);
const ProcessBookSection = lazy(() =>
  import('../components/sections/ProcessBookSection').then((m) => ({
    default: m.ProcessBookSection,
  })),
);
const WhyChooseUsSection = lazy(() =>
  import('../components/sections/WhyChooseUsSection').then((m) => ({
    default: m.WhyChooseUsSection,
  })),
);
const SuccessStoriesSection = lazy(() =>
  import('../components/sections/SuccessStoriesSection').then((m) => ({
    default: m.SuccessStoriesSection,
  })),
);
const AboutSection = lazy(() =>
  import('../components/sections/AboutSection').then((m) => ({
    default: m.AboutSection,
  })),
);
const ContactSection = lazy(() =>
  import('../components/sections/ContactSection').then((m) => ({
    default: m.ContactSection,
  })),
);

export function HomePage() {
  const { preselectedDestination, setPreselectedDestination } = useRouter();
  const homeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;

    // Desktop-only Lenis smooth scroll + GSAP ScrollTrigger (native scrolling on touch/mobile)
    const isDesktopFinePointer =
      window.innerWidth >= 1024 && !window.matchMedia('(pointer: coarse)').matches;

    if (!isDesktopFinePointer) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    Promise.all([
      import('lenis'),
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]).then(([{ default: Lenis }, { default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !homeRef.current) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
      });

      lenis.on('scroll', ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context(() => {
        const sections = gsap.utils.toArray<HTMLElement>('.silk-section');
        sections.forEach((section) => {
          gsap.from(section, {
            y: 36,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }, homeRef);

      cleanup = () => {
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [prefersReduced]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleBookConsultation = () => {
    scrollToSection('contact');
    setTimeout(() => {
      document.getElementById('studentName')?.focus({ preventScroll: true });
    }, 500);
  };

  const handleSelectDestinationForEnquiry = (country: string) => {
    setPreselectedDestination(country);
    scrollToSection('contact');
    setTimeout(() => {
      document.getElementById('studentName')?.focus({ preventScroll: true });
    }, 550);
  };

  return (
    <div ref={homeRef}>
      {/* Eagerly loaded Hero for instant FCP / LCP */}
      <HeroSection
        onExploreDestinations={() => scrollToSection('destinations')}
        onBookConsultation={handleBookConsultation}
      />

      <Suspense fallback={<SectionSkeleton theme="light" />}>
        <DestinationsSection
          onSelectDestinationForEnquiry={handleSelectDestinationForEnquiry}
        />
      </Suspense>

      <Suspense fallback={<SectionSkeleton theme="dark" />}>
        <ServicesSection />
      </Suspense>

      <Suspense fallback={<SectionSkeleton theme="dark" />}>
        <ProcessBookSection onStartJourney={handleBookConsultation} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton theme="light" />}>
        <WhyChooseUsSection />
      </Suspense>

      <Suspense fallback={<SectionSkeleton theme="dark" />}>
        <SuccessStoriesSection onStartJourney={handleBookConsultation} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton theme="light" />}>
        <AboutSection />
      </Suspense>

      <Suspense fallback={<SectionSkeleton theme="light" />}>
        <ContactSection
          destination={preselectedDestination}
          onDestinationChange={setPreselectedDestination}
        />
      </Suspense>
    </div>
  );
}

export default HomePage;
