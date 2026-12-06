import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { destinations } from '../../data/destinations';
import { siteConfig } from '../../data/siteConfig';
import { buildGeneralWhatsAppUrl, buildWhatsAppEnquiryUrl } from '../../lib/whatsapp';
import { SectionHeading } from '../ui/SectionHeading';
import { SilkDivider } from '../ui/SilkDivider';

interface ContactSectionProps {
  destination: string;
  onDestinationChange: (country: string) => void;
}

interface FormErrors {
  studentName?: string;
  phoneNumber?: string;
  destination?: string;
  educationLevel?: string;
  message?: string;
}

const educationLevels = [
  'Matric / O-Levels',
  'Intermediate / FSc / A-Levels',
  'Bachelor’s / Undergraduate',
  'Master’s / Postgraduate',
  'Other / Career Guidance',
];

export function ContactSection({ destination, onDestinationChange }: ContactSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [educationLevel, setEducationLevel] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || shouldLoadMap) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    const digitsOnly = phoneNumber.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phoneNumber = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!destination.trim()) {
      nextErrors.destination = 'Please select a proposed destination or “Undecided”.';
    }
    if (!educationLevel.trim()) {
      nextErrors.educationLevel = 'Please select your current or target education level.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Please include a short note about your study goals.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const whatsappUrl = buildWhatsAppEnquiryUrl({
      studentName,
      phoneNumber,
      destination,
      educationLevel,
      message,
    });

    setPreparedWhatsAppUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="silk-section relative border-t border-[#071A35]/8 bg-[#F7F5EF] pt-16 text-[#071A35] sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          heading="Let's Plan Your Future Together."
          accentWord="Together."
          subtitle="Visit our Timergara office, tap below to call, email, or message on WhatsApp, or compose a pre-filled enquiry."
          theme="light"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct One-Tap Action Cards & Interactive Timergara Map */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* One-Tap Action Cards */}
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={siteConfig.contact.phoneHref}
                className="group flex items-center gap-4 rounded-2xl border border-[#071A35]/10 bg-white p-4 shadow-xs transition-all hover:border-[#C6A15B] hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071A35] text-[#C6A15B] transition-colors group-hover:bg-[#153E75]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[11px] font-semibold tracking-wider text-[#153E75] uppercase">
                    Direct Call
                  </span>
                  <span className="font-display text-base font-bold text-[#071A35]">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-[#071A35]/10 bg-white p-4 shadow-xs transition-all hover:border-[#C6A15B] hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C6A15B] text-[#071A35]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[11px] font-semibold tracking-wider text-[#153E75] uppercase">
                    WhatsApp Consultation
                  </span>
                  <span className="font-display text-base font-bold text-[#071A35]">
                    Message on WhatsApp
                  </span>
                </div>
              </a>

              <a
                href={siteConfig.contact.emailHref}
                className="group flex items-center gap-4 rounded-2xl border border-[#071A35]/10 bg-white p-4 shadow-xs transition-all hover:border-[#C6A15B] hover:shadow-md sm:col-span-2 lg:col-span-1"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071A35] text-[#C6A15B] transition-colors group-hover:bg-[#153E75]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold tracking-wider text-[#153E75] uppercase">
                    Email Us
                  </span>
                  <span className="font-display text-base font-bold break-all text-[#071A35]">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </a>
            </div>

            {/* Office Address + Interactive Map Card */}
            <div className="overflow-hidden rounded-2xl border border-[#071A35]/10 bg-white shadow-xs">
              <div className="border-b border-[#071A35]/10 p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#153E75]" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#153E75] uppercase">
                      Timergara Office
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-[#071A35]">
                      {siteConfig.location.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#071A35]/10 pt-3">
                  <span className="font-display text-xs font-semibold tracking-wider text-[#435368] uppercase">
                    MA Tower, Timergara
                  </span>
                  <a
                    href={siteConfig.location.googleMapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#153E75] hover:text-[#C6A15B]"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div ref={mapContainerRef} className="aspect-[16/9] w-full bg-[#ECE8DC]">
                {shouldLoadMap ? (
                  <iframe
                    title="YZ Consultant Timergara Location Map"
                    src={siteConfig.location.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs font-medium text-[#435368]">
                    Loading Timergara map preview…
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Validated 5-Field WhatsApp Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              id="consultation-form"
              noValidate
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#071A35]/10 bg-white p-6 shadow-[0_20px_50px_rgba(7,26,53,0.06)] sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#071A35]/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#071A35]">
                    Consultation Enquiry
                  </h3>
                  <p className="mt-1 text-sm text-[#435368]">
                    Validates your details and opens a pre-filled WhatsApp message directly to YZ
                    Consultant.
                  </p>
                </div>
                <span className="rounded-full border border-[#C6A15B]/50 bg-[#F7F5EF] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#071A35] uppercase">
                  WhatsApp Direct
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {/* Student Name */}
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-xs font-semibold tracking-wider text-[#071A35] uppercase"
                  >
                    Student Name <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="studentName"
                    name="studentName"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter student full name"
                    aria-invalid={Boolean(errors.studentName)}
                    aria-describedby={errors.studentName ? 'err-studentName' : undefined}
                    className="mt-2 w-full rounded-xl border border-[#071A35]/20 bg-[#F7F5EF]/60 px-4 py-3 text-sm text-[#071A35] placeholder:text-[#435368]/60 focus:border-[#153E75] focus:bg-white focus:outline-none"
                  />
                  {errors.studentName && (
                    <p id="err-studentName" className="mt-1.5 text-xs font-medium text-[#B42318]">
                      {errors.studentName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-xs font-semibold tracking-wider text-[#071A35] uppercase"
                  >
                    Phone Number <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+92 3XX XXXXXXX"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    aria-describedby={errors.phoneNumber ? 'err-phoneNumber' : undefined}
                    className="mt-2 w-full rounded-xl border border-[#071A35]/20 bg-[#F7F5EF]/60 px-4 py-3 text-sm text-[#071A35] placeholder:text-[#435368]/60 focus:border-[#153E75] focus:bg-white focus:outline-none"
                  />
                  {errors.phoneNumber && (
                    <p id="err-phoneNumber" className="mt-1.5 text-xs font-medium text-[#B42318]">
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

                {/* Interested Destination */}
                <div>
                  <label
                    htmlFor="destination"
                    className="block text-xs font-semibold tracking-wider text-[#071A35] uppercase"
                  >
                    Interested Destination <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="destination"
                    name="destination"
                    required
                    value={destination}
                    onChange={(e) => onDestinationChange(e.target.value)}
                    aria-invalid={Boolean(errors.destination)}
                    aria-describedby={errors.destination ? 'err-destination' : undefined}
                    className="mt-2 w-full rounded-xl border border-[#071A35]/20 bg-[#F7F5EF]/60 px-4 py-3 text-sm text-[#071A35] focus:border-[#153E75] focus:bg-white focus:outline-none"
                  >
                    <option value="">Select proposed destination</option>
                    {destinations.map((d) => (
                      <option key={d.id} value={d.country}>
                        {d.country} (Proposed)
                      </option>
                    ))}
                    <option value="Undecided — Seeking Guidance">
                      Undecided — Seeking Guidance
                    </option>
                  </select>
                  {errors.destination && (
                    <p id="err-destination" className="mt-1.5 text-xs font-medium text-[#B42318]">
                      {errors.destination}
                    </p>
                  )}
                </div>

                {/* Education Level */}
                <div>
                  <label
                    htmlFor="educationLevel"
                    className="block text-xs font-semibold tracking-wider text-[#071A35] uppercase"
                  >
                    Education Level <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="educationLevel"
                    name="educationLevel"
                    required
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    aria-invalid={Boolean(errors.educationLevel)}
                    aria-describedby={errors.educationLevel ? 'err-educationLevel' : undefined}
                    className="mt-2 w-full rounded-xl border border-[#071A35]/20 bg-[#F7F5EF]/60 px-4 py-3 text-sm text-[#071A35] focus:border-[#153E75] focus:bg-white focus:outline-none"
                  >
                    <option value="">Select education level</option>
                    {educationLevels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                  {errors.educationLevel && (
                    <p
                      id="err-educationLevel"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.educationLevel}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold tracking-wider text-[#071A35] uppercase"
                >
                  Message <span className="text-[#B42318]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your intended field of study, preferred intake, or questions for YZ Consultant..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#071A35]/20 bg-[#F7F5EF]/60 px-4 py-3 text-sm text-[#071A35] placeholder:text-[#435368]/60 focus:border-[#153E75] focus:bg-white focus:outline-none"
                />
                {errors.message && (
                  <p id="err-message" className="mt-1.5 text-xs font-medium text-[#B42318]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-[#435368]">
                  Opens WhatsApp with your formatted enquiry. No data is stored in a database.
                </p>

                <button
                  type="submit"
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#071A35] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#153E75]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>

              {preparedWhatsAppUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-[#153E75]/25 bg-[#F7F5EF] p-4 text-sm text-[#071A35]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#153E75]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">WhatsApp Enquiry Prepared</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#435368]">
                      If WhatsApp did not open automatically in a new tab, use the direct link below
                      to send your pre-filled enquiry message.
                    </p>
                    <a
                      href={preparedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#153E75] underline underline-offset-4 hover:text-[#C6A15B]"
                    >
                      <span>Open Pre-Filled WhatsApp Message</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Organic Curved Silk Transition into Deep Midnight Navy Footer */}
      <SilkDivider fromColor="#F7F5EF" toColor="#071A35" variant="wave-down" />
    </section>
  );
}
