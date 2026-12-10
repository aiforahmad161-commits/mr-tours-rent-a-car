export interface VehicleCategory {
  slug: string;
  name: string;
  icon: 'car' | 'car-front' | 'users' | 'mountain' | 'sparkles' | 'bus';
  description: string;
  idealFor: string;
}

/**
 * Category placeholders only — NOT confirmed fleet inventory.
 * Replace or extend this list once the owner supplies the actual vehicles,
 * photographs, seating capacity and rates.
 */
export const vehicleCategories: VehicleCategory[] = [
  {
    slug: 'economy',
    name: 'Economy Cars',
    icon: 'car',
    description:
      'Practical, easy-going cars for city errands, short journeys and everyday travel around Faisalabad.',
    idealFor: 'City travel and short trips',
  },
  {
    slug: 'sedan',
    name: 'Sedan Cars',
    icon: 'car-front',
    description:
      'A comfortable choice for couples, small families or business travel with a little more room.',
    idealFor: 'Comfort for smaller groups',
  },
  {
    slug: 'family',
    name: 'Family Cars',
    icon: 'users',
    description:
      'More space for passengers and luggage when the whole family is travelling together.',
    idealFor: 'Family journeys and luggage',
  },
  {
    slug: 'suv',
    name: 'SUVs',
    icon: 'mountain',
    description:
      'A vehicle category suited to longer routes and mountain roads where extra space helps.',
    idealFor: 'Mountain routes and longer trips',
  },
  {
    slug: 'luxury',
    name: 'Luxury Vehicles',
    icon: 'sparkles',
    description:
      'A more refined option for special occasions, guests or executive travel.',
    idealFor: 'Special occasions and guests',
  },
  {
    slug: 'vans',
    name: 'Vans / Group Transport',
    icon: 'bus',
    description:
      'Group seating for extended family, friends or colleagues travelling on the same plan.',
    idealFor: 'Larger groups',
  },
];

export const vehicleCategoryNames = vehicleCategories.map((v) => v.name);

/**
 * IMPORTANT: imagery on the website is illustrative. It does not represent
 * the owner’s fleet. Replace with real photographs when supplied.
 */
export const fleetNote =
  'Vehicle categories are examples, not a confirmed fleet list. Specific models, seating, photographs and rates are confirmed for your dates when you enquire.';
