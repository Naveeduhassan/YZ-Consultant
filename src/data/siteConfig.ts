export interface SiteConfig {
  companyName: string;
  tagline: string;
  businessCategory: string;
  location: {
    office: string;
    building: string;
    landmark: string;
    road: string;
    city: string;
    district: string;
    province: string;
    country: string;
    fullAddress: string;
    shortAddress: string;
    googleMapsQueryUrl: string;
    googleMapsEmbedUrl: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    email: string;
    emailHref: string;
  };
  social: {
    /**
     * Replace `null` with the official YZ Consultant Facebook page URL once provided.
     * Example: "https://www.facebook.com/yzconsultant"
     */
    facebookUrl: string | null;
    facebookLabel: string;
  };
  branding: {
    /**
     * Replace `null` with the path to the official logo asset (e.g. "/logo-yz.png")
     * once the original file is provided by the business owner.
     */
    officialLogoSrc: string | null;
    logoPendingNote: string;
  };
}

export const siteConfig: SiteConfig = {
  companyName: 'YZ Consultant',
  tagline: 'Guiding Dreams, Building Futures.',
  businessCategory: 'International Education & Career Consultancy',
  location: {
    office: 'Office 8, 1st Floor',
    building: 'MA Tower',
    landmark: 'Near Public Library',
    road: 'Bypass Road',
    city: 'Timergara',
    district: 'Dir Lower',
    province: 'Khyber Pakhtunkhwa',
    country: 'Pakistan',
    fullAddress:
      'Office 8, 1st Floor, MA Tower, Near Public Library, Bypass Road, Timergara, Dir Lower, Pakistan.',
    shortAddress: 'MA Tower, Bypass Road, Timergara, Dir Lower',
    googleMapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=MA+Tower+Bypass+Road+Timergara+Dir+Lower+Pakistan',
    googleMapsEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=71.825%2C34.815%2C71.860%2C34.842&layer=mapnik&marker=34.8285%2C71.8425',
  },
  contact: {
    phoneDisplay: '+92 341 7008691',
    phoneHref: 'tel:+923417008691',
    whatsappNumber: '923417008691',
    email: 'yzconsultant1@gmail.com',
    emailHref: 'mailto:yzconsultant1@gmail.com',
  },
  social: {
    facebookUrl: 'https://www.facebook.com/share/1L2MuFfMQR/',
    facebookLabel: 'Official YZ Consultant Facebook Page',
  },
  branding: {
    officialLogoSrc: null,
    logoPendingNote: 'Temporary monogram treatment — replace with official logo file when provided.',
  },
};
