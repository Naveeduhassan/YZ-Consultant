import { useRef } from 'react';
import { principles, whyChooseUsMeta } from '../../data/principles';
import { FlashlightCard } from '../ui/FlashlightCard';
import { PourScrollLine } from '../ui/PourScrollLine';
import { SectionHeading } from '../ui/SectionHeading';
import { SilkDivider } from '../ui/SilkDivider';

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="silk-section relative bg-[#F7F5EF] pt-14 text-[#071A35] sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Headline + Pour Scroll Vertical Gold Line */}
          <div className="lg:col-span-5">
            <div className="flex gap-5 lg:sticky lg:top-32">
              <PourScrollLine targetRef={sectionRef} className="hidden shrink-0 sm:block" />

              <div>
                <SectionHeading
                  eyebrow={whyChooseUsMeta.eyebrow}
                  heading={whyChooseUsMeta.heading}
                  accentWord="Guidance."
                  subtitle={whyChooseUsMeta.subtitle}
                  theme="light"
                />

                <p className="mt-6 border-l-2 border-[#C6A15B] pl-4 text-sm leading-relaxed text-[#435368]">
                  Every promise we make is grounded in honest communication with both students and
                  their families—never inflated statistics or unverified guarantees.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Principle Flashlight Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
            {principles.map((item) => (
              <FlashlightCard
                key={item.id}
                variant="light"
                className="p-7 transition-transform duration-300 hover:-translate-y-0.5 sm:p-8"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between border-b border-[#071A35]/10 pb-3.5">
                    <span className="font-accent text-2xl font-semibold italic text-[#C6A15B]">
                      {item.index}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-[#153E75] uppercase">
                      Guiding Principle
                    </span>
                  </div>

                  <h3 className="mt-1 font-display text-2xl font-bold text-[#071A35]">
                    {item.title}
                  </h3>
                  <p className="font-accent text-base font-medium italic text-[#153E75]">
                    {item.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-[#435368] sm:text-base">
                    {item.detail}
                  </p>
                </div>
              </FlashlightCard>
            ))}
          </div>
        </div>
      </div>

      {/* Organic Silk Transition into Success Stories */}
      <SilkDivider fromColor="#F7F5EF" toColor="#071A35" variant="wave-down" />
    </section>
  );
}
