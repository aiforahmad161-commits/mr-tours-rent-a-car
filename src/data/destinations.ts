import type { ImageKey } from './images';

export interface Destination {
  slug: string;
  name: string;
  region: string;
  image: ImageKey;
  imageAlt: string;
  tagline: string;
  description: string;
  highlights: string[];
  /** Which destinations are shown on the homepage. */
  featured: boolean;
}

export const destinations: Destination[] = [
  {
    slug: 'hunza-valley',
    name: 'Hunza Valley',
    region: 'Gilgit-Baltistan',
    image: 'hunza',
    imageAlt:
      'Autumn poplar trees and snow-covered peaks in Hunza Valley, northern Pakistan',
    tagline: 'Forts, glacier lakes and golden autumn valleys',
    description:
      'Hunza is a valley of contrasts: old forts above the river, turquoise lakes beside the road, and poplar trees that turn gold in autumn. It is one of the most recognisable landscapes in Pakistan.',
    highlights: ['Baltit Fort', 'Attit Fort', 'Attabad Lake', 'Passu Cones'],
    featured: true,
  },
  {
    slug: 'skardu',
    name: 'Skardu',
    region: 'Gilgit-Baltistan',
    image: 'skardu',
    imageAlt: 'The wide Indus River valley near Skardu with mountains in the distance',
    tagline: 'Cold rivers, quiet lakes and high mountain horizons',
    description:
      'Skardu sits in a wide, high valley where the Indus runs cold and the mountains feel close. Lakes, forts and long views make it a natural stop for travellers heading deeper into Baltistan.',
    highlights: ['Shangrila Lake', 'Upper Kachura Lake', 'Shigar Fort', 'Kharphocho Fort'],
    featured: true,
  },
  {
    slug: 'naran',
    name: 'Naran',
    region: 'Khyber Pakhtunkhwa',
    image: 'naran',
    imageAlt: 'Turquoise water and snow-covered mountains at Saif-ul-Malook Lake near Naran',
    tagline: 'The road to Saif-ul-Malook',
    description:
      'Naran is the best-known stop in the Kaghan Valley, with the Kunhar River running alongside the road and the dramatic Saif-ul-Malook Lake above the town.',
    highlights: ['Saif-ul-Malook Lake', 'Kunhar River', 'Lulusar Lake', 'Babusar Pass'],
    featured: true,
  },
  {
    slug: 'kaghan-valley',
    name: 'Kaghan Valley',
    region: 'Khyber Pakhtunkhwa',
    image: 'kaghan',
    imageAlt: 'A green valley with a river and forested slopes in Kaghan Valley',
    tagline: 'Green meadows and forest roads',
    description:
      'The Kaghan Valley unfolds slowly: riverside villages, pine forest, and meadow stops on the way towards Babusar. It is a route best taken with time to pause.',
    highlights: ['Shogran', 'Siri Paye', 'Balakot', 'Babusar Pass'],
    featured: false,
  },
  {
    slug: 'swat',
    name: 'Swat',
    region: 'Khyber Pakhtunkhwa',
    image: 'swat',
    imageAlt: 'Snow-covered peaks above pine forest at Malam Jabba in Swat',
    tagline: 'Pine hills above the Swat River',
    description:
      'Swat combines riverside towns, orchard-covered hills and the mountain resort of Malam Jabba. The valley has its own pace, with plenty of places to stop along the way.',
    highlights: ['Malam Jabba', 'Swat River', 'Fizagat', 'Butkara Stupa'],
    featured: false,
  },
  {
    slug: 'kalam',
    name: 'Kalam',
    region: 'Khyber Pakhtunkhwa',
    image: 'kalam',
    imageAlt: 'The Swat River flowing past mountains at Kalam in upper Swat',
    tagline: 'Forest, river and the upper Swat road',
    description:
      'Beyond Swat town, the road climbs towards Kalam through dense forest and fast water. It is a quieter, greener side of the valley, with Mahodand further up the route.',
    highlights: ['Ushu Forest', 'Mahodand Lake', 'Matiltan', 'Swat River'],
    featured: false,
  },
  {
    slug: 'murree',
    name: 'Murree',
    region: 'Punjab',
    image: 'murree',
    imageAlt: 'Sunset over the hills and rooftops of Murree',
    tagline: 'A hill station close to home',
    description:
      'Murree is the classic hill escape from the plains — pine air, viewpoints over the ridges, and the busy, familiar stretch of Mall Road.',
    highlights: ['Mall Road', 'Kashmir Point', 'Pindi Point', 'Ayubia National Park'],
    featured: false,
  },
  {
    slug: 'fairy-meadows',
    name: 'Fairy Meadows',
    region: 'Gilgit-Baltistan',
    image: 'fairy-meadows',
    imageAlt: 'A grassy meadow with a still pond reflecting Nanga Parbat at Fairy Meadows',
    tagline: 'A meadow facing Nanga Parbat',
    description:
      'Fairy Meadows is a green clearing at the foot of Nanga Parbat, reached by a mountain jeep track and a walk. The reward is one of the most direct views of the mountain anywhere in Pakistan.',
    highlights: ['Nanga Parbat views', 'Beyal Camp', 'Raikot Bridge', 'Meadow walks'],
    featured: true,
  },
];

export const featuredDestinations = destinations.filter((d) => d.featured);

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
