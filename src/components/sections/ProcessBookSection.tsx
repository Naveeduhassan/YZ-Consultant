import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { processSectionMeta, processSteps } from '../../data/processSteps';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SectionHeading } from '../ui/SectionHeading';
import { SilkDivider } from '../ui/SilkDivider';
import { SmartImage } from '../ui/SmartImage';

interface ProcessBookSectionProps {
  onStartJourney?: () => void;
}

export function ProcessBookSection({ onStartJourney }: ProcessBookSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReduced = useReducedMotionPref();
  const touchStartX = useRef<number | null>(null);

  const currentStep = processSteps[activeIndex];
  const totalSteps = processSteps.length;

  const goToStep = (nextIdx: number) => {
    if (nextIdx === activeIndex || nextIdx < 0 || nextIdx >= totalSteps) return;
    setDirection(nextIdx > activeIndex ? 1 : -1);
    setActiveIndex(nextIdx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (activeIndex < totalSteps - 1) goToStep(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (activeIndex > 0) goToStep(activeIndex - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 42) return;
    if (deltaX < 0 && activeIndex < totalSteps - 1) {
      goToStep(activeIndex + 1);
    } else if (deltaX > 0 && activeIndex > 0) {
      goToStep(activeIndex - 1);
    }
  };

  const pageVariants = prefersReduced
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: number) => ({
          rotateY: dir > 0 ? 22 : -22,
          opacity: 0,
          x: dir > 0 ? 24 : -24,
        }),
        center: {
          rotateY: 0,
          opacity: 1,
          x: 0,
        },
        exit: (dir: number) => ({
          rotateY: dir > 0 ? -22 : 22,
          opacity: 0,
          x: dir > 0 ? -24 : 24,
        }),
      };

  return (
    <section
      id="process"
      className="silk-section relative overflow-hidden bg-gradient-to-b from-[#071A35] via-[#0B2245] to-[#071A35] pt-16 text-white sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={processSectionMeta.eyebrow}
            heading={processSectionMeta.heading}
            accentWord="Destination."
            subtitle={processSectionMeta.subtitle}
            theme="dark"
          />

          <div className="liquid-glass inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-xs font-medium text-[#F6DFAB] lg:self-auto">
            <BookOpen className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
            <span>Interactive 5-Chapter Study Folio</span>
          </div>
        </div>

        {/* Clickable Golden Milestone Tabs Above the Book */}
        <div
          role="tablist"
          aria-label="Study abroad process steps"
          onKeyDown={handleKeyDown}
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
        >
          {processSteps.map((step, idx) => {
            const isActive = idx === activeIndex;
            const chapterCode = String(step.stepNumber).padStart(2, '0');
            return (
              <button
                key={step.stepNumber}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`process-panel-${step.stepNumber}`}
                id={`process-tab-${step.stepNumber}`}
                onClick={() => goToStep(idx)}
                className={`flex cursor-pointer flex-col items-start rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#C6A15B] bg-[#153E75]/85 text-white shadow-[0_12px_28px_rgba(3,10,24,0.4)]'
                    : 'border-white/12 bg-white/5 text-[#A5B0C0] hover:border-[#C6A15B]/45 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#C6A15B] uppercase">
                  Chapter {chapterCode}
                </span>
                <span className="mt-1 font-display text-sm font-semibold">{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive 3D Open Book Spread (Touch Swipeable on Mobile) */}
        <div
          className="book-perspective mt-8"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Realistic Navy/Leather Bound Book Cover + Stacked Paper Edges */}
          <div className="relative mx-auto rounded-2xl border-[5px] border-[#040E1F] bg-[#040E1F] p-1.5 shadow-[0_36px_90px_rgba(2,7,18,0.8),inset_0_0_0_1px_rgba(198,161,91,0.35)] sm:p-2.5">
            {/* Layered Paper Edge Stack Effect on Desktop */}
            <div
              className="relative overflow-hidden rounded-xl border border-[#C6A15B]/35 bg-[#F7F5EF] shadow-[inset_6px_0_14px_rgba(7,26,53,0.12),inset_-6px_0_14px_rgba(7,26,53,0.12)]"
            >
              {/* Central Recessed Spine Shadow */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-20 hidden w-10 -translate-x-1/2 bg-gradient-to-r from-[#071A35]/15 via-[#071A35]/30 to-[#071A35]/15 lg:block"
                aria-hidden="true"
              />

              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                  key={currentStep.stepNumber}
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: 'center center' }}
                  role="tabpanel"
                  id={`process-panel-${currentStep.stepNumber}`}
                  aria-labelledby={`process-tab-${currentStep.stepNumber}`}
                  className="book-preserve-3d grid lg:grid-cols-2"
                >
                  {/* Left Page: Full-Bleed Editorial Photo + Chapter Badge */}
                  <div className="relative min-h-[260px] bg-[#071A35] sm:min-h-[340px] lg:min-h-[440px]">
                    <SmartImage
                      src={currentStep.imageSrc}
                      alt={currentStep.imageAlt}
                      eager
                      className="h-full w-full"
                      fallbackLabel={currentStep.title}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A35]/85 via-transparent to-[#071A35]/35"
                      aria-hidden="true"
                    />
                    <span className="liquid-glass-dark absolute top-4 left-4 z-10 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#F6DFAB] uppercase sm:top-5 sm:left-5">
                      Chapter 0{currentStep.stepNumber} • {currentStep.roman}
                    </span>
                    <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between text-xs text-[#E7ECF3]">
                      <span className="font-medium">YZ Consultant Student Folio</span>
                      <span className="text-[#C6A15B]">
                        0{currentStep.stepNumber} / 0{totalSteps}
                      </span>
                    </div>
                  </div>

                  {/* Right Page: Textured Ivory Sheet with Narrative & Deliverables */}
                  <div className="paper-grain flex flex-col justify-between bg-[#F7F5EF] p-6 text-[#071A35] sm:p-9 lg:p-12">
                    <div>
                      <div className="inline-flex items-center gap-2.5">
                        <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
                        <span className="font-accent text-sm font-medium italic text-[#153E75]">
                          {currentStep.subtitle}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#071A35] sm:text-3xl">
                        {currentStep.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-[#435368] sm:text-base">
                        {currentStep.description}
                      </p>

                      <div className="mt-7 rounded-xl border border-[#071A35]/12 bg-white px-5 py-4 shadow-xs">
                        <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#153E75] uppercase">
                          Stage Deliverable
                        </span>
                        <p className="mt-1 text-sm font-medium text-[#071A35]">
                          {currentStep.deliverable}
                        </p>
                      </div>
                    </div>

                    {/* Page-Turn Controls */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#071A35]/12 pt-5">
                      <button
                        type="button"
                        disabled={activeIndex === 0}
                        onClick={() => goToStep(activeIndex - 1)}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#071A35]/20 px-4 py-2 text-xs font-semibold text-[#071A35] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Previous Page</span>
                        <span className="sm:hidden">Prev</span>
                      </button>

                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {processSteps.map((s, idx) => (
                          <span
                            key={s.stepNumber}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              idx === activeIndex ? 'w-6 bg-[#153E75]' : 'w-2 bg-[#071A35]/20'
                            }`}
                          />
                        ))}
                      </div>

                      {activeIndex < totalSteps - 1 ? (
                        <button
                          type="button"
                          onClick={() => goToStep(activeIndex + 1)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#071A35] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#153E75] sm:text-sm"
                        >
                          <span className="hidden sm:inline">Next Page</span>
                          <span className="sm:hidden">Next</span>
                          <ChevronRight className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={onStartJourney}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#C6A15B] px-5 py-2 text-xs font-semibold text-[#071A35] transition-colors hover:bg-[#D9BC82] sm:text-sm"
                        >
                          <span>Book Consultation</span>
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Organic Silk Divider into Warm Ivory Why Choose Us */}
      <SilkDivider fromColor="#071A35" toColor="#F7F5EF" variant="ribbon-tilt" />
    </section>
  );
}
