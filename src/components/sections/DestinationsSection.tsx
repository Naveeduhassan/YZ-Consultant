import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { useMotionValue } from 'framer-motion';
import {
  destinations,
  destinationsSectionMeta,
  type DestinationItem,
} from '../../data/destinations';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { FollowCursorPill } from '../ui/FollowCursorPill';
import { SectionHeading } from '../ui/SectionHeading';
import { SilkDivider } from '../ui/SilkDivider';
import { SmartImage } from '../ui/SmartImage';

interface DestinationsSectionProps {
  onSelectDestinationForEnquiry: (country: string) => void;
}

export function DestinationsSection({
  onSelectDestinationForEnquiry,
}: DestinationsSectionProps) {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const prefersReduced = useReducedMotionPref();
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    cursorX.set(e.clientX);
    cursorY.set(e.clientY - 24);
  };

  const handleSelect = (dest: DestinationItem) => {
    onSelectDestinationForEnquiry(dest.country);
  };

  return (
    <section
      id="destinations"
      className="silk-section relative bg-[#F7F5EF] pt-14 text-[#071A35] sm:pt-20"
    >
      {/* Follow Text Cursor Pill (Desktop Fine-Pointer Only) */}
      <FollowCursorPill
        label={hoveredCountry ? `Explore ${hoveredCountry}` : null}
        x={cursorX}
        y={cursorY}
      />

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            eyebrow={destinationsSectionMeta.eyebrow}
            heading={destinationsSectionMeta.heading}
            accentWord="Take You?"
            align="center"
            theme="light"
          />

          {/* Proposed Destinations Notice Pill */}
          <div className="mt-5 inline-flex max-w-2xl items-start gap-2.5 rounded-full border border-[#153E75]/18 bg-white px-4 py-2 text-left text-xs leading-snug text-[#435368] shadow-xs sm:items-center">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#153E75] sm:mt-0" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#071A35]">Proposed Study Regions:</strong>{' '}
              {destinationsSectionMeta.pendingNotice}
            </span>
          </div>
        </div>

        {/* 6 Tall Full-Bleed Portrait Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {destinations.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleSelect(dest)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  cursorX.set(e.clientX);
                  cursorY.set(e.clientY - 24);
                  setHoveredCountry(dest.country);
                }
              }}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={() => setHoveredCountry(null)}
              aria-label={`Explore ${dest.country} — Proposed destination pending confirmation. Click to enquire.`}
              className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#071A35]/10 bg-[#071A35] text-left text-white shadow-[0_16px_38px_rgba(7,26,53,0.12)] transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <SmartImage
                  src={dest.imageSrc}
                  alt={dest.imageAlt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-108"
                  fallbackLabel={dest.country}
                />

                {/* Smooth Bottom Gradient Scrim */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A35] via-[#071A35]/45 to-transparent"
                  aria-hidden="true"
                />

                {/* Tasteful Liquid Glass Pending Pill */}
                <span className="liquid-glass absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#F6DFAB]">
                  Proposed — Pending Confirmation
                </span>

                {/* Overlaid Text */}
                <div className="absolute right-0 bottom-0 left-0 p-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-white/15 px-1.5 py-0.5 font-display text-[10px] font-bold tracking-wider text-[#C6A15B] backdrop-blur-sm">
                      {dest.code}
                    </span>
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">
                      {dest.country}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#E7ECF3]">
                    {dest.shortPitch}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6A15B] transition-colors group-hover:text-[#F6DFAB]">
                    <span>Enquire Now</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Curved Silk Transition into Deep Navy Services */}
      <SilkDivider fromColor="#F7F5EF" toColor="#071A35" variant="arch-up" />
    </section>
  );
}
