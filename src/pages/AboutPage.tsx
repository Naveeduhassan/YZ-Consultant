import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { AboutSection } from '../components/sections/AboutSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { PondRippleButton } from '../components/ui/PondRippleButton';
import { SilkDivider } from '../components/ui/SilkDivider';
import { useRouter } from '../lib/router';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div className="bg-[#F7F5EF] text-[#071A35]">
      <PageHero
        eyebrow="About YZ Consultant"
        title="Building Futures Beyond Borders."
        accentWord="Borders."
        subtitle="Learn about our Timergara-based consultancy, our mission and vision, founder Yaseen Ahmad, and the principles guiding our student-first work."
        breadcrumbLabel="About"
        bottomColor="#F7F5EF"
      />

      <AboutSection />

      <SilkDivider fromColor="#F7F5EF" toColor="#071A35" variant="arch-up" />

      {/* Opening Ceremony Invitation Band */}
      <section className="bg-[#071A35] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.22em] text-[#C6A15B] uppercase">
            Timergara • Dir Lower • Pakistan
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Discuss Your{' '}
            <span className="font-accent font-medium italic text-[#C6A15B]">Academic Goals?</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D7DFEA] sm:text-base">
            Visit us at Office 8, 1st Floor, MA Tower, Near Public Library, Bypass Road, Timergara,
            or start a direct consultation enquiry via WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PondRippleButton
              variant="gold"
              onClick={() => navigate('/contact')}
              className="px-7 py-3.5 text-sm"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PondRippleButton>
            <PondRippleButton
              variant="glass"
              onClick={() => navigate('/process')}
              className="px-7 py-3.5 text-sm"
            >
              <span>Explore Our 5-Step Process</span>
            </PondRippleButton>
          </div>
        </div>
      </section>

      <SilkDivider fromColor="#071A35" toColor="#F7F5EF" variant="ribbon-tilt" />

      <WhyChooseUsSection />
    </div>
  );
}
