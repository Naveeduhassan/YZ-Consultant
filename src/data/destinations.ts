import destAustralia from '../assets/images/dest-australia.jpg';
import destCanada from '../assets/images/dest-canada.jpg';
import destGermany from '../assets/images/dest-germany.jpg';
import destItaly from '../assets/images/dest-italy.jpg';
import destUk from '../assets/images/dest-uk.jpg';
import destUsa from '../assets/images/dest-usa.jpg';

export interface DestinationItem {
  id: string;
  code: string;
  country: string;
  regionTag: string;
  shortPitch: string;
  shortIntro: string;
  academicFocus: string;
  imageSrc: string;
  imageAlt: string;
  /**
   * Proposed destinations are marked pending confirmation until officially approved
   * by YZ Consultant leadership.
   */
  confirmationStatus: 'pending-confirmation' | 'confirmed';
}

export const destinationsSectionMeta = {
  eyebrow: 'Explore Destinations',
  heading: 'Where Will Your Future Take You?',
  pendingNotice:
    'Proposed Study Regions — Pending Business Confirmation. Final country coverage is confirmed directly with YZ Consultant.',
};

export const destinations: DestinationItem[] = [
  {
    id: 'united-kingdom',
    code: 'UK',
    country: 'United Kingdom',
    regionTag: 'Europe • Proposed',
    shortPitch: 'Historic universities & focused degree timelines.',
    shortIntro:
      'Renowned for historic research universities, focused undergraduate timelines, and one-year postgraduate degree structures.',
    academicFocus: 'Proposed region for undergraduate, master’s, and research pathways.',
    imageSrc: destUk,
    imageAlt: 'Historic honey-limestone university dome and academic courtyard in the United Kingdom',
    confirmationStatus: 'pending-confirmation',
  },
  {
    id: 'canada',
    code: 'CA',
    country: 'Canada',
    regionTag: 'North America • Proposed',
    shortPitch: 'Public campuses & applied co-op study.',
    shortIntro:
      'Recognised for public research universities, welcoming multicultural campuses, and applied co-operative learning programmes.',
    academicFocus: 'Proposed region for diploma, bachelor’s, and graduate degree enquiries.',
    imageSrc: destCanada,
    imageAlt: 'Distinguished Canadian university stone hall and modern glass campus walkway',
    confirmationStatus: 'pending-confirmation',
  },
  {
    id: 'australia',
    code: 'AU',
    country: 'Australia',
    regionTag: 'Oceania • Proposed',
    shortPitch: 'Metropolitan campuses & structured support.',
    shortIntro:
      'Known for globally connected metropolitan campuses, engineering and health sciences, and structured student support services.',
    academicFocus: 'Proposed region for foundation, undergraduate, and coursework master’s study.',
    imageSrc: destAustralia,
    imageAlt: 'Sunlit sandstone Australian university quadrangle with arched colonnade',
    confirmationStatus: 'pending-confirmation',
  },
  {
    id: 'germany',
    code: 'DE',
    country: 'Germany',
    regionTag: 'Europe • Proposed',
    shortPitch: 'Technical excellence & public universities.',
    shortIntro:
      'Celebrated for technical universities, engineering excellence, and public higher-education institutions across major academic cities.',
    academicFocus: 'Proposed region for engineering, STEM, and English-taught graduate programmes.',
    imageSrc: destGermany,
    imageAlt: 'Neoclassical and contemporary glass university library facade in Germany',
    confirmationStatus: 'pending-confirmation',
  },
  {
    id: 'united-states',
    code: 'US',
    country: 'United States',
    regionTag: 'North America • Proposed',
    shortPitch: 'Flexible curricula & research depth.',
    shortIntro:
      'Offers flexible liberal arts curricula, specialised research laboratories, and diverse campus communities across fifty states.',
    academicFocus: 'Proposed region for four-year undergraduate and graduate research exploration.',
    imageSrc: destUsa,
    imageAlt: 'Classic brick and limestone American university library facade with columns',
    confirmationStatus: 'pending-confirmation',
  },
  {
    id: 'italy',
    code: 'IT',
    country: 'Italy',
    regionTag: 'Europe • Proposed',
    shortPitch: 'Classical heritage & English-taught degrees.',
    shortIntro:
      'Home to Europe’s oldest university traditions alongside modern programmes in architecture, design, economics, and medicine.',
    academicFocus: 'Proposed region for humanities, architecture, and English-taught European degrees.',
    imageSrc: destItaly,
    imageAlt: 'Historic Italian university terracotta porticoes and courtyard arches in Bologna',
    confirmationStatus: 'pending-confirmation',
  },
];
