import experienceBg from '@/assets/landing/experience/arena-experience-bg.jpg';
import galleryAisle from '@/assets/landing/experience/gallery-pc-aisle.jpg';
import galleryWall from '@/assets/landing/experience/gallery-arena-wall.jpg';
import galleryStation from '@/assets/landing/experience/gallery-pc-station.jpg';
import galleryPs5 from '@/assets/landing/experience/gallery-ps5-corner.jpg';
import type { GalleryItem } from '../types';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'floor',
    title: 'Main Floor',
    description: 'Rows of neon-lit stations ready for ranked nights and casual sessions.',
    imageSrc: experienceBg,
  },
  {
    id: 'station',
    title: 'PC Battle Stations',
    description: 'High-refresh monitors, RGB desks, and gear tuned for competitive play.',
    imageSrc: galleryStation,
  },
  {
    id: 'aisle',
    title: 'Arena Aisle',
    description: 'Electric green lanes cutting through the dark — pure immersion.',
    imageSrc: galleryAisle,
  },
  {
    id: 'ps5',
    title: 'PS5 Lounge',
    description: 'Console setups with ambient neon for chill sessions and local co-op.',
    imageSrc: galleryPs5,
  },
  {
    id: 'wall',
    title: 'Arena 51 Wall',
    description: 'The big screen. Tournament energy. Brand presence you feel on entry.',
    imageSrc: galleryWall,
  },
];
