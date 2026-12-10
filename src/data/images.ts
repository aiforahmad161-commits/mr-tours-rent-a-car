import type { ImageMetadata } from 'astro';

import attabadLake from '../assets/images/attabad-lake.jpg';
import carFront from '../assets/images/car-front.jpg';
import carInterior from '../assets/images/car-interior.jpg';
import carNight from '../assets/images/car-night.jpg';
import carScenic from '../assets/images/car-scenic.jpg';
import carSedan from '../assets/images/car-sedan.jpg';
import carSuv from '../assets/images/car-suv.jpg';
import fairyMeadows from '../assets/images/fairy-meadows.jpg';
import fairyNangaParbat from '../assets/images/fairy-nanga-parbat.jpg';
import heroKarakoram from '../assets/images/hero-karakoram.jpg';
import hunza from '../assets/images/hunza.jpg';
import hunzaPassu from '../assets/images/hunza-passu.jpg';
import hunyAutumnRoad from '../assets/images/huny-autumn-road.jpg';
import kaghan from '../assets/images/kaghan.jpg';
import kaghanBabusar from '../assets/images/kaghan-babusar.jpg';
import kalam from '../assets/images/kalam.jpg';
import murree from '../assets/images/murree.jpg';
import murreeHills from '../assets/images/murree-hills.jpg';
import naran from '../assets/images/naran.jpg';
import naranLake from '../assets/images/naran-lake.jpg';
import roadValley from '../assets/images/road-valley.jpg';
import skardu from '../assets/images/skardu.jpg';
import skarduShangrila from '../assets/images/skardu-shangrila.jpg';
import swat from '../assets/images/swat.jpg';

export const images = {
  'attabad-lake': attabadLake,
  'car-front': carFront,
  'car-interior': carInterior,
  'car-night': carNight,
  'car-scenic': carScenic,
  'car-sedan': carSedan,
  'car-suv': carSuv,
  'fairy-meadows': fairyMeadows,
  'fairy-nanga-parbat': fairyNangaParbat,
  'hero-karakoram': heroKarakoram,
  hunza,
  'hunza-passu': hunzaPassu,
  'huny-autumn-road': hunyAutumnRoad,
  kaghan,
  'kaghan-babusar': kaghanBabusar,
  kalam,
  murree,
  'murree-hills': murreeHills,
  naran,
  'naran-lake': naranLake,
  'road-valley': roadValley,
  skardu,
  'skardu-shangrila': skarduShangrila,
  swat,
} satisfies Record<string, ImageMetadata>;

export type ImageKey = keyof typeof images;
