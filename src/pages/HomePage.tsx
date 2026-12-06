import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/navigation/Navbar';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { DestinationsSection } from '../components/sections/DestinationsSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProcessBookSection } from '../components/sections/ProcessBookSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { SuccessStoriesSection } from '../components/sections/SuccessStoriesSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { SunsetAtmosphere } from '../components/ui/SunsetAtmosphere';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const [selectedDestination, setSelectedDestination] = useState('');
  const mainRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced) return;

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
          y: 40,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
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
    setSelectedDestination(country);
    scrollToSection('contact');
    setTimeout(() => {
      document.getElementById('studentName')?.focus({ preventScroll: true });
    }, 550);
  };

  return (
    <div ref={mainRef} className="relative min-h-screen bg-[#071A35] text-white">
      {/* Sunset Scroll Ambient Temperature Shift */}
      <SunsetAtmosphere />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#C6A15B] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#071A35]"
      >
        Skip to main content
      </a>

      <Navbar onBookConsultation={handleBookConsultation} />

      <main id="main-content" className="relative z-10">
        <HeroSection
          onExploreDestinations={() => scrollToSection('destinations')}
          onBookConsultation={handleBookConsultation}
        />

        <DestinationsSection
          onSelectDestinationForEnquiry={handleSelectDestinationForEnquiry}
        />

        <ServicesSection />

        <ProcessBookSection onStartJourney={handleBookConsultation} />

        <WhyChooseUsSection />

        <SuccessStoriesSection onStartJourney={handleBookConsultation} />

        <AboutSection />

        <ContactSection
          destination={selectedDestination}
          onDestinationChange={setSelectedDestination}
        />
      </main>

      <Footer />
    </div>
  );
}
