import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { useMotionValue } from 'framer-motion';
import { PageHero } from '../components/layout/PageHero';
import { FollowCursorPill } from '../components/ui/FollowCursorPill';
import { PondRippleButton } from '../components/ui/PondRippleButton';
import { SilkDivider } from '../components/ui/SilkDivider';
import { SmartImage } from '../components/ui/SmartImage';
import {
  destinations,
  destinationsSectionMeta,
} from '../data/destinations';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { useRouter } from '../lib/router';

type RegionFilter = 'All' | 'Europe' | 'North America' | 'Oceania';
const REGION_FILTERS: RegionFilter[] = ['All', 'Europe', 'North America', 'Oceania'];

export function DestinationsPage() {
  const { navigate } = useRouter();
  const [activeRegion, setActiveRegion] = useState<RegionFilter>('All');
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const prefersReduced = useReducedMotionPref();
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const filteredDestinations =
    activeRegion === 'All'
      ? destinations
      : destinations.filter((d) => d.regionTag.startsWith(activeRegion));

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    cursorX.set(e.clientX);
    cursorY.set(e.clientY - 24);
  };

  return (
    <div className="bg-[#F7F5EF] text-[#071A35]">
      <FollowCursorPill
        label={hoveredCountry ? `Enquire ${hoveredCountry}` : null}
        x={cursorX}
        y={cursorY}
      />

      <PageHero
        eyebrow={destinationsSectionMeta.eyebrow}
        title="Where Will Your Future Take You?"
        accentWord="Take You?"
        subtitle="Explore proposed international study regions under consideration for YZ Consultant advisory pathways. Final country availability is confirmed directly with our office."
        breadcrumbLabel="Destinations"
        bottomColor="#F7F5EF"
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Pending Confirmation Notice + Region Filters */}
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="inline-flex max-w-2xl items-start gap-2.5 rounded-2xl border border-[#153E75]/18 bg-white px-4 py-3 text-xs leading-relaxed text-[#435368] shadow-xs">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#153E75]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#071A35]">Proposed Study Regions:</strong>{' '}
                {destinationsSectionMeta.pendingNotice}
              </span>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by region">
              {REGION_FILTERS.map((region) => {
                const isActive = activeRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setActiveRegion(region)}
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#071A35] text-white shadow-sm'
                        : 'border border-[#071A35]/15 bg-white text-[#435368] hover:border-[#C6A15B] hover:text-[#071A35]'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expanded Destination Cards */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((dest) => (
              <article
                key={dest.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') {
                    cursorX.set(e.clientX);
                    cursorY.set(e.clientY - 24);
                    setHoveredCountry(dest.country);
                  }
                }}
                onPointerMove={handlePointerMove}
                onPointerLeave={() => setHoveredCountry(null)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#071A35]/10 bg-white shadow-[0_14px_34px_rgba(7,26,53,0.06)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#071A35]">
                  <SmartImage
                    src={dest.imageSrc}
                    alt={dest.imageAlt}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    fallbackLabel={dest.country}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A35]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="liquid-glass absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[10px] font-medium tracking-wide text-[#F6DFAB]">
                    Proposed — Pending Confirmation
                  </span>
                  <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-white">
                    <span className="text-xs font-medium tracking-[0.14em] text-[#D9BC82] uppercase">
                      {dest.regionTag}
                    </span>
                    <span className="rounded bg-white/15 px-2 py-0.5 font-display text-xs font-bold text-[#C6A15B]">
                      {dest.code}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#071A35]">
                      {dest.country}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#435368]">
                      {dest.shortIntro}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#153E75]">
                      {dest.academicFocus}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#071A35]/10 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/contact', { preselectedDestination: dest.country })
                      }
                      className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#071A35] transition-colors hover:text-[#153E75]"
                    >
                      <span>Enquire About {dest.country}</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#C6A15B] transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Guidance CTA */}
          <div className="mt-14 rounded-3xl border border-[#071A35]/10 bg-white p-7 text-center shadow-sm sm:p-10">
            <h2 className="font-display text-2xl font-bold text-[#071A35] sm:text-3xl">
              Not Sure Which Country Fits Your Profile?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#435368] sm:text-base">
              Share your academic background and preferred field of study with YZ Consultant for an
              honest, structured comparison during your initial consultation.
            </p>
            <div className="mt-6">
              <PondRippleButton
                variant="gold"
                onClick={() =>
                  navigate('/contact', {
                    preselectedDestination: 'Undecided — Seeking Guidance',
                  })
                }
                className="px-7 py-3.5 text-sm"
              >
                <span>Request Destination Guidance</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PondRippleButton>
            </div>
          </div>
        </div>
      </section>

      <SilkDivider fromColor="#F7F5EF" toColor="#071A35" variant="wave-down" />
    </div>
  );
}
