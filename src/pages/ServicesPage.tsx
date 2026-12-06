import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { ServicesSection } from '../components/sections/ServicesSection';
import { PondRippleButton } from '../components/ui/PondRippleButton';
import { SilkDivider } from '../components/ui/SilkDivider';
import { useRouter } from '../lib/router';

export function ServicesPage() {
  const { navigate } = useRouter();

  return (
    <div className="bg-[#071A35] text-white">
      <PageHero
        eyebrow="Advisory Services"
        title="Guidance for Every Step of Your Journey."
        accentWord="Journey."
        subtitle="Six core advisory pillars designed to support students and families transparently from initial academic planning through pre-departure preparation."
        breadcrumbLabel="Services"
        bottomColor="#071A35"
      />

      <ServicesSection />

      <SilkDivider fromColor="#071A35" toColor="#F7F5EF" variant="arch-up" />

      {/* Advisory Transparency & CTA Band */}
      <section className="bg-[#F7F5EF] py-16 text-[#071A35] sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#153E75] uppercase">
            How We Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#071A35] sm:text-4xl">
            Clear Guidance Without{' '}
            <span className="font-accent font-medium italic text-[#C6A15B]">Unverified Claims.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#435368] sm:text-base">
            Every advisory area focuses on careful preparation, accurate documentation checklists,
            and transparent communication—never guaranteed admission or visa promises.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PondRippleButton
              variant="gold"
              onClick={() => navigate('/contact')}
              className="px-7 py-3.5 text-sm"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PondRippleButton>

            <button
              type="button"
              onClick={() => navigate('/process')}
              className="cursor-pointer rounded-full border border-[#071A35]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#071A35] transition-colors hover:border-[#C6A15B]"
            >
              View 5-Step Process
            </button>
          </div>
        </div>
      </section>

      <SilkDivider fromColor="#F7F5EF" toColor="#071A35" variant="wave-down" />
    </div>
  );
}
