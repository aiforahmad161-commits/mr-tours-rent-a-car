/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MR TOURS & RENT A CAR — CENTRAL BUSINESS CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  This is the single source of truth for business details used across the
 *  website. Update the values here (and nowhere else) when details change.
 *
 *  ⚠ Before launch:
 *   1. Confirm both phone numbers are on WhatsApp (see `whatsapp` below).
 *   2. Replace `siteUrl` with the final production domain.
 *   3. Confirm the Google Maps pin with the owner.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const business = {
  name: 'Mr Tours & Rent a Car',
  shortName: 'Mr Tours',
  legalName: 'Mr Tours & Rent a Car',
  owner: 'Afsar Ali',
  tagline: 'Car rental & tours from Faisalabad',
  description:
    'Car rental and personalised tour arrangements from Faisalabad, Pakistan — with a focus on the Northern Areas, including Hunza, Skardu, Naran, Kaghan, Swat, Kalam, Murree and Fairy Meadows.',

  /** Temporary free demo domain. Replace with the purchased domain at launch. */
  siteUrl: 'https://mr-tours-rent-a-car.pages.dev',

  /** Fill this in only once a custom domain has been purchased and connected. */
  productionDomain: '' as string,

  address: {
    street: 'Satayana Rd, near Fish Farm, Gulzar Colony',
    locality: 'Faisalabad',
    region: 'Punjab',
    postalCode: '38000',
    country: 'Pakistan',
    countryCode: 'PK',
    full: 'Satayana Rd, near Fish Farm, Gulzar Colony, Faisalabad, 38000, Pakistan',
  },

  phones: {
    primary: {
      label: 'Primary',
      display: '+92 300 7123457',
      tel: '+923007123457',
      whatsapp: '923007123457',
    },
    secondary: {
      label: 'Secondary',
      display: '+92 321 7818084',
      tel: '+923217818084',
      whatsapp: '923217818084',
    },
  },

  /**
   * WhatsApp is the only enquiry channel on this static website.
   * Set `enabled: false` to hide every WhatsApp button if a number needs
   * re-verification. Both numbers must be verified on WhatsApp before launch.
   */
  whatsapp: {
    enabled: true,
    verified: false,
    numbers: ['primary', 'secondary'] as const,
  },

  maps: {
    /** Owner-supplied Google Maps share link. */
    shareUrl: 'https://share.google/Lg5PEKcMv1rgSxRZP',
    /** Keyless embed built from the confirmed postal address (no API key needed). */
    embedUrl:
      'https://www.google.com/maps?q=Satayana+Rd%2C+near+Fish+Farm%2C+Gulzar+Colony%2C+Faisalabad%2C+38000%2C+Pakistan&z=14&output=embed',
    /** Text search fallback, also used for "Get directions". */
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Satayana+Rd%2C+near+Fish+Farm%2C+Gulzar+Colony%2C+Faisalabad%2C+38000%2C+Pakistan',
  },

  /** Navigation — order is used in header, mobile menu and footer. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Rent a Car', href: '/rent-a-car' },
    { label: 'Tour Packages', href: '/tour-packages' },
    { label: 'Destinations', href: '/destinations' },
    { label: 'Our Services', href: '/services' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  /** Destinations confirmed by the owner. */
  destinationNames: [
    'Hunza Valley',
    'Skardu',
    'Naran',
    'Kaghan Valley',
    'Swat',
    'Kalam',
    'Murree',
    'Fairy Meadows',
  ],

  seo: {
    defaultTitle: 'Mr Tours & Rent a Car | Car Rental & Tours in Faisalabad',
    defaultDescription:
      'Rent a car in Faisalabad and plan Northern Pakistan tours with Mr Tours & Rent a Car. Hunza, Skardu, Naran, Kaghan, Swat, Kalam, Murree and Fairy Meadows.',
    ogImage: '/og-image.jpg',
    locale: 'en_PK',
  },

  /** Shown in the footer while this remains a demonstration website. */
  demoNotice: 'Demonstration website prepared for Mr Tours & Rent a Car.',
} as const;

export type PhoneKey = keyof typeof business.phones;

export const fullAddress = business.address.full;

export const whatsappNumbers = business.whatsapp.numbers.map((key) => ({
  key,
  ...business.phones[key],
}));

/** Build a wa.me link with an optional pre-filled, URL-encoded message. */
export function waLink(number: string, message?: string): string {
  const digits = number.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Enquiry message templates used by buttons across the site. */
export const waMessages = {
  general:
    'Assalam o Alaikum, I am interested in your car rental and travel services. Please share more details.',
  carRental:
    'Assalam o Alaikum, I want to enquire about renting a car. Please share available options and rates.',
  tour: (destination?: string) =>
    `Assalam o Alaikum, I am interested in a tour to ${destination || 'Northern Pakistan'}. Please share tour details and a quotation.`,
  customTrip:
    'Assalam o Alaikum, I would like to plan a customised trip. Please share details so we can discuss a plan.',
} as const;

export const currentYear = new Date().getFullYear();
