import type { ImageKey } from './images';

export interface CoreService {
  slug: string;
  title: string;
  shortTitle: string;
  icon: 'car' | 'mountain' | 'compass';
  image: ImageKey;
  imageAlt: string;
  summary: string;
  description: string;
  benefits: string[];
  cta: { label: string; href: string };
  confirmed: true;
}

/** The three services confirmed by the business owner. */
export const coreServices: CoreService[] = [
  {
    slug: 'car-rental',
    title: 'Car Rental in Faisalabad',
    shortTitle: 'Car Rental',
    icon: 'car',
    image: 'car-scenic',
    imageAlt: 'A car travelling on an open road with hills in the background',
    summary:
      'Choose a vehicle for city travel, family visits or the road north — with the details agreed before you travel.',
    description:
      'Mr Tours & Rent a Car is based in Faisalabad and arranges vehicle hire for local journeys and longer routes. Tell us your dates, pickup point, destination and how many people are travelling, and we will share the vehicle options available for your plan.',
    benefits: [
      'An enquiry based on your route, dates and group size',
      'Vehicle category discussed before anything is confirmed',
      'A single point of contact on WhatsApp',
    ],
    cta: { label: 'Explore car rental', href: '/rent-a-car' },
    confirmed: true,
  },
  {
    slug: 'northern-tours',
    title: 'Northern Areas Tours',
    shortTitle: 'Northern Areas Tours',
    icon: 'mountain',
    image: 'hunza',
    imageAlt: 'Autumn colours and mountain peaks in Hunza Valley',
    summary:
      'Travel arrangements for Hunza, Skardu, Naran, Kaghan, Swat, Kalam, Murree and Fairy Meadows.',
    description:
      'The Northern Areas are the heart of what we do. Whether you have a destination in mind or want help choosing a route, we can discuss a travel plan around your dates — including the drive, stops and time at each place.',
    benefits: [
      'Route planning around the destinations you want to see',
      'Transport arranged as part of the travel plan',
      'Plans adapted to your dates and group',
    ],
    cta: { label: 'See tour packages', href: '/tour-packages' },
    confirmed: true,
  },
  {
    slug: 'custom-travel',
    title: 'Customised Travel Arrangements',
    shortTitle: 'Custom Travel',
    icon: 'compass',
    image: 'road-valley',
    imageAlt: 'A quiet mountain road running through a wide northern valley',
    summary:
      'A trip built around your dates, your route and the people travelling with you.',
    description:
      'Not every journey fits a ready-made plan. Share what you have in mind — a family visit, a photography trip, a route through several valleys — and we will help shape the arrangements and quote for what you need.',
    benefits: [
      'Itinerary shaped around your priorities',
      'Clear discussion of what is and is not included',
      'One conversation from first idea to final plan',
    ],
    cta: { label: 'Plan a custom trip', href: '/contact' },
    confirmed: true,
  },
];

export interface OptionalService {
  title: string;
  description: string;
  icon: 'plane' | 'user' | 'heart' | 'briefcase';
  status: 'on-request';
}

/**
 * Services that are NOT yet confirmed as established offerings.
 * They are shown as “on request / to be confirmed” and must stay clearly
 * labelled until the owner confirms them.
 */
export const optionalServices: OptionalService[] = [
  {
    title: 'Airport Transfers',
    description:
      'Pickup and drop-off planning for Faisalabad airport can be discussed with your vehicle enquiry.',
    icon: 'plane',
    status: 'on-request',
  },
  {
    title: 'Chauffeur Service',
    description:
      'If you would prefer not to drive, ask whether a driver can be arranged for your route.',
    icon: 'user',
    status: 'on-request',
  },
  {
    title: 'Wedding Transport',
    description:
      'Vehicle arrangements for wedding guests and family can be discussed as a custom enquiry.',
    icon: 'heart',
    status: 'on-request',
  },
  {
    title: 'Corporate Transport',
    description:
      'Travel for teams, guests or business visits can be planned on request around your schedule.',
    icon: 'briefcase',
    status: 'on-request',
  },
];
