import { WEDDING_COLLECTIONS, type DrivePhoto } from './driveManifest';

export const STUDIO_INFO = {
  brand: 'OXYGEN',
  businessName: 'Oxygen Films',
  subtitle: 'WEDDINGS - FILMS - STORIES',
  owner: 'Nithesh',
  siteUrl: 'https://oxygen-films.vercel.app',
  fullAddress: 'SKM Illam, 95/64, Ramangalam Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002',
  shortAddress: 'R.S. Puram, Coimbatore · Tamil Nadu',
  locality: 'R.S. Puram, Coimbatore',
  city: 'Coimbatore',
  region: 'Tamil Nadu',
  postalCode: '641002',
  country: 'IN',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SKM+Illam+95%2F64+Ramangalam+Rd+R.S.+Puram+Coimbatore+Tamil+Nadu+641002',
  instagramHandle: '@oxygen_films_',
  instagramUrl: 'https://www.instagram.com/oxygen_films_',
  email: 'Oxygenfilms93@gmail.com',
  emailHref: 'mailto:Oxygenfilms93@gmail.com',
  whatsappDisplay: '+91 97503 82024',
  whatsappNumber: (import.meta.env.VITE_OWNER_WHATSAPP_NUMBER || '919750382024').replace(/[^\d]/g, ''),
  heroHeadline: 'Some days deserve to live forever.',
  heroSubheadline: 'Wedding photography & cinema films from Coimbatore — quiet light and honest stories.',
};

const homePagePhotos =
  WEDDING_COLLECTIONS.find((c) => c.folderName === 'HOME PAGE')?.photos ?? [];

// Curate natural-light landscape HOME PAGE selects for full-bleed desktop hero (zero black backgrounds)
const heroIndices = [2, 7, 1, 10, 6]; // 03.jpg, 08.jpg gallery wall, 02.jpg, 10.jpg, 06.jpg veranda
export const HERO_FRAMES = heroIndices
  .map((i) => homePagePhotos[i])
  .filter(Boolean)
  .map((photo, idx) => ({
    src: photo.src,
    thumbSrc: photo.thumbSrc,
    alt:
      [
        'Couple seated together on red brick steps in warm natural light — Oxygen Films Coimbatore',
        'Couple leaning by framed heirloom family photographs in soft natural light — Oxygen Films',
        'South Indian wedding couple beside carved stone temple architecture — Oxygen Films',
        'Couple on coastal shore at dusk — Oxygen Films wedding photography',
        'Bride and groom in heritage Chettinad veranda light — Oxygen Films Coimbatore',
      ][idx] ?? photo.alt,
    caption:
      [
        'Natural Light · Quiet Presence',
        'Heirloom Portrait · Quiet Stillness',
        'Heritage Stone · Sacred Vows',
        'Coastal Horizon · Unhurried Grace',
        'Veranda Morning · Timeless Warmth',
      ][idx] ?? photo.alt,
    objectPosition: idx === 1 ? '58% 28%' : idx === 0 ? '68% 45%' : '50% 45%',
  }));

const findByPath = (suffix: string): DrivePhoto | undefined =>
  WEDDING_COLLECTIONS.flatMap((c) => c.photos).find((p) => p.src.endsWith(suffix));

// Vertical portrait frames curated specifically for edge-to-edge full-screen mobile & tablet portrait hero
const mobileCandidateSpecs = [
  {
    suffix: '/wedding/08-07.webp',
    alt: 'South Indian bride and groom in traditional gold silk — Oxygen Films Coimbatore',
    caption: 'Muhurtham · Heirloom Silk',
    objectPosition: '50% 18%',
  },
  {
    suffix: '/pre-wedding/07-05.webp',
    alt: 'Couple walking hand in hand beneath green avenue trees — Oxygen Films',
    caption: 'Morning Walk · Honest Joy',
    objectPosition: '54% 38%',
  },
  {
    suffix: '/pre-wedding/02-01.webp',
    alt: 'Intimate couple portrait framed by white curtains — Oxygen Films Coimbatore',
    caption: 'Sheer Light · Stillness',
    objectPosition: '50% 24%',
  },
  {
    suffix: '/pre-wedding/09-07.webp',
    alt: 'Couple on sunlit brick steps under lush trees — Oxygen Films Coimbatore',
    caption: 'Natural Light · Quiet Presence',
    objectPosition: '76% 36%',
  },
];

export const MOBILE_HERO_FRAMES = mobileCandidateSpecs
  .map((item) => {
    const photo = findByPath(item.suffix);
    if (!photo) return null;
    return {
      src: photo.src,
      thumbSrc: photo.thumbSrc,
      alt: item.alt,
      caption: item.caption,
      objectPosition: item.objectPosition,
    };
  })
  .filter((x): x is NonNullable<typeof x> => Boolean(x));

const brandCollection =
  WEDDING_COLLECTIONS.find((c) => c.folderName === 'BRAND Potraits')?.photos ?? [];
const momentsCollection =
  WEDDING_COLLECTIONS.find((c) => c.folderName === 'MOMENTS')?.photos ?? [];

export const OWNER_PORTRAIT =
  brandCollection[1] || brandCollection[0] || homePagePhotos[0];

export const ABOUT_COMPANION_FRAME =
  momentsCollection[1] || homePagePhotos[9] || homePagePhotos[0];
