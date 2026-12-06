import { Compass, Eye, Target, UserRound } from 'lucide-react';
import aboutAtriumImg from '../../assets/images/about-atrium.jpg';
import { aboutData } from '../../data/about';
import { SectionHeading } from '../ui/SectionHeading';
import { SmartImage } from '../ui/SmartImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="silk-section relative bg-[#F7F5EF] py-16 text-[#071A35] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Magazine-Style Split with Humanized Student Study Imagery */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#071A35]/10 bg-white p-2.5 shadow-[0_22px_54px_rgba(7,26,53,0.08)]">
              <SmartImage
                src={aboutAtriumImg}
                alt="University students collaborating together at oak tables inside a sunlit glass library atrium"
                className="aspect-[4/3] w-full rounded-2xl"
                fallbackLabel="YZ Consultant"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3 pb-1 text-xs text-[#435368]">
                <span className="inline-flex items-center gap-2 font-medium text-[#071A35]">
                  <Compass className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                  <span>Guiding Dreams, Building Futures.</span>
                </span>
                <span className="font-medium text-[#153E75]">Timergara • Dir Lower</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={aboutData.eyebrow}
              heading={aboutData.heading}
              accentWord="Borders."
              theme="light"
            />

            <p className="mt-5 text-base leading-relaxed text-[#071A35]">
              {aboutData.introParagraph}
            </p>
            <p className="mt-3.5 text-sm leading-relaxed text-[#435368] sm:text-base">
              {aboutData.secondaryParagraph}
            </p>

            {/* Mission & Vision in Liquid Glass Light Cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="liquid-glass-light rounded-2xl p-5">
                <div className="flex items-center gap-2 text-[#153E75]">
                  <Target className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase">
                    {aboutData.mission.label}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435368]">
                  {aboutData.mission.text}
                </p>
              </div>

              <div className="liquid-glass-light rounded-2xl p-5">
                <div className="flex items-center gap-2 text-[#153E75]">
                  <Eye className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase">
                    {aboutData.vision.label}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435368]">
                  {aboutData.vision.text}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Refined Founder Profile */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-[#071A35]/10 bg-white p-6 shadow-[0_18px_46px_rgba(7,26,53,0.06)] sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              {aboutData.founder.photoSrc ? (
                <SmartImage
                  src={aboutData.founder.photoSrc}
                  alt={`${aboutData.founder.name}, ${aboutData.founder.role}`}
                  className="aspect-square w-full rounded-2xl border border-[#C6A15B]/45 bg-[#071A35] shadow-md lg:aspect-[4/5]"
                  imgClassName="object-cover object-center"
                  fallbackLabel={aboutData.founder.name}
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#153E75]/30 bg-[#F7F5EF] p-6 text-center lg:aspect-[4/5]">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A15B]/45 bg-[#071A35] text-[#C6A15B]">
                    <UserRound className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-xs font-semibold tracking-[0.18em] text-[#153E75] uppercase">
                    Founder Portrait
                  </span>
                  <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[#435368]">
                    Reserved frame for the founder’s actual photograph once provided.
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/50 bg-[#F7F5EF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#071A35] uppercase">
                {aboutData.founder.badgeLabel}
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#071A35] sm:text-3xl">
                {aboutData.founder.name}
              </h3>

              <p className="mt-1 font-accent text-base italic text-[#153E75]">
                {aboutData.founder.role}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#435368] sm:text-base">
                {aboutData.founder.bio}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
