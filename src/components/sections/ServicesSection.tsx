import {
  Award,
  Compass,
  FileCheck2,
  FolderKanban,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import {
  services,
  servicesSectionMeta,
  type ServiceIconKey,
} from '../../data/services';
import { FlashlightCard } from '../ui/FlashlightCard';
import { SectionHeading } from '../ui/SectionHeading';

const iconMap: Record<ServiceIconKey, typeof Compass> = {
  compass: Compass,
  'graduation-cap': GraduationCap,
  'file-check': FileCheck2,
  'folder-kanban': FolderKanban,
  award: Award,
  'shield-check': ShieldCheck,
};

export function ServicesSection() {
  const publishedServices = services.filter((service) => service.published);

  return (
    <section
      id="services"
      className="silk-section relative overflow-hidden bg-[#071A35] pt-10 pb-20 text-white sm:pt-14 sm:pb-24"
    >
      {/* Subtle Twilight Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 25%, rgba(21,62,117,0.5) 0%, transparent 48%), radial-gradient(circle at 82% 75%, rgba(198,161,91,0.12) 0%, transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            eyebrow={servicesSectionMeta.eyebrow}
            heading={servicesSectionMeta.heading}
            accentWord="Journey."
            align="center"
            theme="dark"
          />
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#A5B0C0]">
            {servicesSectionMeta.confirmationNote}
          </p>
        </div>

        {/* 6 Flashlight Mode Liquid Glass Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {publishedServices.map((service, index) => {
            const Icon = iconMap[service.icon];
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <FlashlightCard
                key={service.id}
                variant="dark"
                className="p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A15B]/45 bg-[#071A35]/85 text-[#C6A15B]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#A5B0C0]">
                        {indexLabel}
                      </span>
                    </div>

                    <span className="mt-5 inline-block text-[11px] font-semibold tracking-[0.18em] text-[#C6A15B] uppercase">
                      {service.shortTag}
                    </span>

                    <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#D7DFEA]">
                      {service.description}
                    </p>
                  </div>

                  <div
                    className="mt-6 h-[1px] w-full bg-gradient-to-r from-[#C6A15B]/45 via-white/10 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </FlashlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
