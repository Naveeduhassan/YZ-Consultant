import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { navigationItems } from '../../data/navigation';
import { services } from '../../data/services';
import { siteConfig } from '../../data/siteConfig';
import { useRouter, type AppRoute } from '../../lib/router';
import { buildGeneralWhatsAppUrl } from '../../lib/whatsapp';
import { BrandLogo } from '../ui/BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

function FacebookMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
    </svg>
  );
}

export function Footer() {
  const { navigate } = useRouter();
  const publishedServices = services.filter((s) => s.published);

  const handleRoute = (e: React.MouseEvent<HTMLAnchorElement>, to: AppRoute) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="border-t border-[#C6A15B]/30 bg-[#071A35] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => handleRoute(e, '/')}
              aria-label="YZ Consultant — Home"
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
            >
              <BrandLogo variant="on-dark" showTagline />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A5B0C0]">
              {siteConfig.businessCategory} based in Timergara, Dir Lower, Khyber Pakhtunkhwa,
              Pakistan. Dedicated to honest, student-focused academic guidance.
            </p>

            {/* Social Media Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#C6A15B]/60 hover:bg-white/10"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              {siteConfig.social.facebookUrl ? (
                <a
                  href={siteConfig.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#C6A15B]/60 hover:bg-white/10"
                >
                  <FacebookMark className="h-3.5 w-3.5 text-[#C6A15B]" />
                  <span>Facebook</span>
                </a>
              ) : (
                <span
                  title={siteConfig.social.facebookLabel}
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 px-3.5 py-2 text-xs text-[#A5B0C0]"
                >
                  <FacebookMark className="h-3.5 w-3.5 text-[#C6A15B]/70" />
                  <span>Facebook (URL Pending)</span>
                </span>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-[#C6A15B] uppercase">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7DFEA]">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleRoute(e, item.route)}
                    className="transition-colors hover:text-[#C6A15B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-[#C6A15B] uppercase">
              Advisory Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7DFEA]">
              {publishedServices.map((service) => (
                <li key={service.id}>
                  <a
                    href="/services"
                    onClick={(e) => handleRoute(e, '/services')}
                    className="transition-colors hover:text-[#C6A15B]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-[#C6A15B] uppercase">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D7DFEA]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <span className="leading-relaxed">{siteConfig.location.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <a href={siteConfig.contact.phoneHref} className="hover:text-[#C6A15B]">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="break-all hover:text-[#C6A15B]"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-7 text-xs text-[#A5B0C0] sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {siteConfig.companyName}. All rights reserved.
          </p>
          <p>
            Developed by{' '}
            <a
              href="https://naveed-ul-hassan-portfolio.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C6A15B] underline decoration-[#C6A15B]/40 underline-offset-4 transition-colors hover:text-[#F6DFAB]"
            >
              NH TechLabs
            </a>
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
