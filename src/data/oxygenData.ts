import { WEDDING_COLLECTIONS } from './driveManifest';

export const STUDIO_INFO = {
  brand: 'OXYGEN',
  subtitle: 'WEDDINGS - FILMS - STORIES',
  owner: 'Nithesh',
  fullAddress: 'SKM Illam, 95/64, Ramangalam Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002',
  shortAddress: 'R.S. Puram, Coimbatore · Tamil Nadu',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SKM+Illam+95%2F64+Ramangalam+Rd+R.S.+Puram+Coimbatore+Tamil+Nadu+641002',
  instagramHandle: '@oxygen_films_',
  instagramUrl: 'https://www.instagram.com/oxygen_films_?lqvp=d28xNGF2dDZzeXUw',
  whatsappNumber: (import.meta.env.VITE_OWNER_WHATSAPP_NUMBER || '').replace(/[^\d]/g, ''),
  heroHeadline: 'Some days deserve to live forever.',
  heroSubheadline: 'Cinematic wedding films. Honest emotions. Stories that stay.',
};

const homePagePhotos =
  WEDDING_COLLECTIONS.find((c) => c.folderName === 'HOME PAGE')?.photos ?? [];

// Curate landscape HOME PAGE selects for full-bleed desktop/mobile hero
const heroIndices = [2, 5, 1, 10, 6]; // 03.jpg, 05(2).jpg B&W, 02.jpg, 10.jpg, 06.jpg
export const HERO_FRAMES = heroIndices
  .map((i) => homePagePhotos[i])
  .filter(Boolean)
  .map((photo, idx) => ({
    src: photo.src,
    thumbSrc: photo.thumbSrc,
    alt: photo.alt,
    caption: [
      'Natural Light · Quiet Presence',
      'Monochrome Poise · Studio Stillness',
      'Heritage Stone · Sacred Vows',
      'Coastal Horizon · Unhurried Grace',
      'Veranda Morning · Timeless Warmth',
    ][idx] ?? photo.alt,
    objectPosition: idx === 1 ? '50% 26%' : idx === 0 ? '68% 45%' : '50% 45%',
    mobileObjectPosition: [
      '75% 50%', // 03.jpg: couple sits on right side of brick steps
      '42% 28%', // 05(2).jpg: B&W bridal portrait
      '55% 42%', // 02.jpg: couple framed centered in carved temple
      '46% 45%', // 10.jpg: coastal rock couple
      '58% 48%', // 06.jpg: Chettinad veranda couple
    ][idx] ?? '50% 45%',
  }));

const brandCollection =
  WEDDING_COLLECTIONS.find((c) => c.folderName === 'BRAND Potraits')?.photos ?? [];
const momentsCollection =
  WEDDING_COLLECTIONS.find((c) => c.folderName === 'MOMENTS')?.photos ?? [];

export const OWNER_PORTRAIT =
  brandCollection[1] || brandCollection[0] || homePagePhotos[0];

export const ABOUT_COMPANION_FRAME =
  momentsCollection[1] || homePagePhotos[9] || homePagePhotos[0];
