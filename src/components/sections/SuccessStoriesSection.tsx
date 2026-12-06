import { ArrowRight, BookMarked, Quote } from 'lucide-react';
import { testimonials, testimonialsMeta } from '../../data/testimonials';
import { PondRippleButton } from '../ui/PondRippleButton';
import { SectionHeading } from '../ui/SectionHeading';
import { SilkDivider } from '../ui/SilkDivider';

interface SuccessStoriesSectionProps {
  onStartJourney: () => void;
}

export function SuccessStoriesSection({ onStartJourney }: SuccessStoriesSectionProps) {
  const verifiedStories = testimonials.filter((item) => item.verifiedByOwner);

  return (
    <section
      id="stories"
      className="silk-section relative overflow-hidden bg-[#071A35] pt-14 text-white sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Opening Chapter"
          heading="Our First Success Stories Are Being Written."
          accentWord="Being Written."
          align="center"
          theme="dark"
        />

        {verifiedStories.length === 0 ? (
          <div className="liquid-glass-dark mx-auto mt-12 max-w-3xl rounded-3xl p-8 text-center sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C6A15B]/45 bg-[#071A35] text-[#C6A15B]">
              <BookMarked className="h-6 w-6" aria-hidden="true" />
            </div>

            <span className="mt-5 inline-block rounded-full border border-[#C6A15B]/35 bg-[#071A35]/85 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#D9BC82] uppercase">
              {testimonialsMeta.emptyBadge}
            </span>

            <h3 className="mt-4 font-display text-2xl font-bold text-white">
              {testimonialsMeta.emptyTitle}
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#D7DFEA] sm:text-base">
              {testimonialsMeta.emptyDescription}
            </p>

            <div className="mt-8">
              <PondRippleButton
                variant="gold"
                onClick={onStartJourney}
                className="px-7 py-3.5 text-sm"
              >
                <span>Begin Your Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PondRippleButton>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {verifiedStories.map((story) => (
              <blockquote
                key={story.id}
                className="liquid-glass-dark flex flex-col justify-between rounded-2xl p-7"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#C6A15B]" aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed text-[#E7ECF3] sm:text-base">
                    “{story.quote}”
                  </p>
                </div>
                <footer className="mt-6 border-t border-white/10 pt-4">
                  <div className="font-display text-base font-bold text-white">
                    {story.studentName}
                  </div>
                  <div className="text-xs text-[#C6A15B]">
                    {story.programme} • {story.destination}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>

      {/* Smooth Silk Transition into Warm Dawn Ivory About & Contact */}
      <SilkDivider fromColor="#071A35" toColor="#F7F5EF" variant="arch-up" />
    </section>
  );
}
