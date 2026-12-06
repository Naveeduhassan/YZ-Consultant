import { PageHero } from '../components/layout/PageHero';
import { ContactSection } from '../components/sections/ContactSection';
import { useRouter } from '../lib/router';

const contactFaqs = [
  {
    q: 'How does the consultation enquiry form work?',
    a: 'Your details are validated directly in your browser and formatted into a WhatsApp message addressed to +92 341 7008691. No form data is stored on any external server or database.',
  },
  {
    q: 'Where is the YZ Consultant office located?',
    a: 'We are located at Office 8, 1st Floor, MA Tower, Near Public Library, Bypass Road, Timergara, Dir Lower, Khyber Pakhtunkhwa, Pakistan.',
  },
  {
    q: 'Are the listed study destinations final?',
    a: 'The six countries displayed on the website are proposed destinations currently pending business confirmation. Please contact YZ Consultant directly to confirm active study pathways.',
  },
];

export function ContactPage() {
  const { preselectedDestination, setPreselectedDestination } = useRouter();

  return (
    <div className="bg-[#F7F5EF] text-[#071A35]">
      <PageHero
        eyebrow="Contact Us"
        title="Let's Plan Your Future Together."
        accentWord="Together."
        subtitle="Reach our Timergara office directly by phone, WhatsApp, or email, or compose a pre-filled consultation enquiry below."
        breadcrumbLabel="Contact"
        bottomColor="#F7F5EF"
      />

      <ContactSection
        destination={preselectedDestination}
        onDestinationChange={setPreselectedDestination}
      />

      {/* Grounded Enquiry FAQ Band */}
      <section className="bg-[#071A35] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#C6A15B] uppercase">
              Helpful Information
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {contactFaqs.map((item) => (
              <div
                key={item.q}
                className="liquid-glass-dark rounded-2xl p-6"
              >
                <h3 className="font-display text-base font-bold text-white">{item.q}</h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#D7DFEA] sm:text-sm">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
