import type { StaticImageData } from 'next/image';
import penthouseImg from '@/src/assets/images/soho_sky_penthouse_1796896827700.jpg';
import villaSolisImg from '@/src/assets/images/real_estate_villa_hero_1796891747700.jpg';
import kensingtonImg from '@/src/assets/images/kensington_townhouse_interior_1796895304168.jpg';
import bigSurImg from '@/src/assets/images/big_sur_concrete_pavilion_1796895304153.jpg';
import tribecaImg from '@/src/assets/images/tribeca_duplex_loft_1796895305145.jpg';
import kitchenDetailImg from '@/src/assets/images/architectural_kitchen_detail_1796895305063.jpg';
import rooftopTerraceImg from '@/src/assets/images/rooftop_terrace_twilight_1796895305622.jpg';
import wellnessPoolImg from '@/src/assets/images/limestone_wellness_pool_1796895306393.jpg';

export type MediaKey =
  | 'penthouse'
  | 'villa'
  | 'kensington'
  | 'bigsur'
  | 'tribeca'
  | 'kitchen'
  | 'rooftop'
  | 'wellness';

export interface MediaAsset {
  src: StaticImageData | string;
  alt: string;
  objectPosition?: string;
}

export const MEDIA_ASSETS: Record<MediaKey, MediaAsset> = {
  penthouse: {
    src: penthouseImg,
    alt: '54th-floor SoHo sky penthouse living room with floor-to-ceiling twilight Manhattan skyline views and limestone fireplace',
    objectPosition: 'center center',
  },
  villa: {
    src: villaSolisImg,
    alt: 'Cantilevered travertine and glass coastal villa floating above an infinity pool',
    objectPosition: '75% center',
  },
  kensington: {
    src: kensingtonImg,
    alt: 'Double-height Kensington limestone gallery living room with cantilevered stone stairs and walled birch garden',
    objectPosition: 'center center',
  },
  bigsur: {
    src: bigSurImg,
    alt: 'Board-formed concrete and glass cliffside pavilion overlooking the Big Sur Pacific horizon at golden dusk',
    objectPosition: 'center center',
  },
  tribeca: {
    src: tribecaImg,
    alt: 'Monumental Tribeca penthouse loft with sculpted concrete spiral staircase and tall industrial windows',
    objectPosition: 'center center',
  },
  kitchen: {
    src: kitchenDetailImg,
    alt: 'Monolithic honed Pietra Grey limestone kitchen island with brushed brass tap and quarter-sawn walnut millwork',
    objectPosition: 'center center',
  },
  rooftop: {
    src: rooftopTerraceImg,
    alt: 'Private Manhattan travertine rooftop terrace with linear fire pit and olive trees at twilight',
    objectPosition: 'center center',
  },
  wellness: {
    src: wellnessPoolImg,
    alt: 'Subterranean travertine lap pool illuminated by a natural zenithal skylight shaft',
    objectPosition: 'center center',
  },
};

export interface GalleryPlate {
  id: string;
  mediaKey: MediaKey;
  title: string;
  location: string;
  architect: string;
  category: 'Exteriors' | 'Interiors' | 'Outdoor & Wellness';
  spanClass: string;
  aspectClass: string;
}

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'plate-bigsur',
    mediaKey: 'bigsur',
    title: 'Point Lobos Cliff Cantilever',
    location: 'Big Sur, California',
    architect: 'Sato + Mercer Architecture',
    category: 'Exteriors',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'plate-kensington',
    mediaKey: 'kensington',
    title: 'Campden Hill Atrium & Birch Court',
    location: 'Kensington, London',
    architect: 'Morrow & Hale Architects',
    category: 'Interiors',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'plate-kitchen',
    mediaKey: 'kitchen',
    title: 'Pietra Grey Monolith & Walnut Joinery',
    location: 'SoHo, New York',
    architect: 'Atelier K. Lindholm',
    category: 'Interiors',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'plate-rooftop',
    mediaKey: 'rooftop',
    title: 'Twilight Loggia & Linear Fire Court',
    location: 'Crosby Street, New York',
    architect: 'Bespoke Urban Studio',
    category: 'Outdoor & Wellness',
    spanClass: 'md:col-span-8',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'plate-tribeca',
    mediaKey: 'tribeca',
    title: 'Cortlandt Sculpted Concrete Stair',
    location: 'Tribeca, New York',
    architect: 'Bespoke Urban Studio',
    category: 'Interiors',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'plate-villa',
    mediaKey: 'villa',
    title: 'Villa Solis Travertine Horizon',
    location: 'Cap d’Antibes, France',
    architect: 'Studio Vermeer & Partners',
    category: 'Exteriors',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'plate-wellness',
    mediaKey: 'wellness',
    title: 'Zenithal Skylight Thermal Lap Pool',
    location: 'Kensington, London',
    architect: 'Morrow & Hale Architects',
    category: 'Outdoor & Wellness',
    spanClass: 'md:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'plate-penthouse',
    mediaKey: 'penthouse',
    title: '54th-Floor Acoustic Glass Horizon',
    location: 'SoHo, New York',
    architect: 'Atelier K. Lindholm',
    category: 'Interiors',
    spanClass: 'md:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
];
