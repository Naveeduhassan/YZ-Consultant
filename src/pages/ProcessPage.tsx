import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { ProcessBookSection } from '../components/sections/ProcessBookSection';
import { FlashlightCard } from '../components/ui/FlashlightCard';
import { PondRippleButton } from '../components/ui/PondRippleButton';
import { PourScrollLine } from '../components/ui/PourScrollLine';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SilkDivider } from '../components/ui/SilkDivider';
import { processSteps } from '../data/processSteps';
import { useRouter } from '../lib/router';

export function ProcessPage() {
  const { navigate } = useRouter();
  const timelineRef = useRef<HTMLElement>(null);

  return (
    <div className="bg-[#071A35] text-white">
      <PageHero
        eyebrow="The Student Folio"
        title="From Your Dreams to Your Destination."
        accentWord="Destination."
        subtitle="Explore our five-stage international study guidance process interactively inside the 3D Study Folio or scroll through the complete milestone roadmap below."
        breadcrumbLabel="Our Process"
        bottomColor="#071A35"
      />

      <ProcessBookSection onStartJourney={() => navigate('/contact')} />

      {/* Full Sequential Milestone Breakdown with Pour Scroll */}
      <section ref={timelineRef} className="bg-[#F7F5EF] py-16 text-[#071A35] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex gap-5 lg:sticky lg:top-32">
                <PourScrollLine targetRef={timelineRef} className="hidden shrink-0 sm:block" />
                <div>
                  <SectionHeading
                    eyebrow="Stage-by-Stage Overview"
                    heading="Five Clear Chapters From Enquiry to Departure."
                    accentWord="Departure."
                    subtitle="Designed so students and parents always know what happens now, what documents are needed, and what comes next."
                    theme="light"
                  />
                  <div className="mt-7">
                    <PondRippleButton
                      variant="gold"
                      onClick={() => navigate('/contact')}
                      className="px-6 py-3 text-sm"
                    >
                      <span>Start Step 01</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </PondRippleButton>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 lg:col-span-7">
              {processSteps.map((step) => (
                <FlashlightCard key={step.stepNumber} variant="light" className="p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-[#071A35]/10 pb-3">
                    <span className="font-accent text-xl font-semibold italic text-[#C6A15B]">
                      {step.roman}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#153E75] uppercase">
                      Step 0{step.stepNumber}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#071A35] sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-accent text-sm italic text-[#153E75]">{step.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#435368] sm:text-base">
                    {step.description}
                  </p>
                  <div className="mt-4 rounded-xl border border-[#071A35]/10 bg-[#F7F5EF] px-4 py-3 text-xs font-medium text-[#071A35]">
                    {step.deliverable}
                  </div>
                </FlashlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SilkDivider fromColor="#F7F5EF" toColor="#071A35" variant="wave-down" />
    </div>
  );
}
