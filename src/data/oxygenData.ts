export type StoryCategory = 'All' | 'Portraits' | 'Ceremonies' | 'Couples' | 'Soirée';

export interface StoryPhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<StoryCategory, 'All'>;
  moment: string;
  objectPosition: string;
}

export interface CinemaFrame {
  src: string;
  caption: string;
  focalFrom: string;
  focalTo: string;
}

export interface CinemaStory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  poster: string;
  posterPosition: string;
  videoUrl?: string;
  frames: CinemaFrame[];
}

export interface ExperienceService {
  id: string;
  index: string;
  title: string;
  summary: string;
  image: string;
  imagePosition: string;
}

export const STUDIO_INFO = {
  brand: 'OXYGEN',
  subtitle: 'WEDDINGS · FILMS · STORIES',
  owner: 'Nithesh',
  fullAddress: 'SKM Illam, 95/64, Ramangalam Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002',
  shortAddress: 'R.S. Puram, Coimbatore · Tamil Nadu',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SKM+Illam+95%2F64+Ramangalam+Rd+R.S.+Puram+Coimbatore+Tamil+Nadu+641002',
  instagramHandle: '@oxygen_films_',
  instagramUrl: 'https://www.instagram.com/oxygen_films_?lqvp=d28xNGF2dDZzeXUw',
  heroHeadline: 'Some days deserve to live forever.',
  heroSubheadline: 'Cinematic wedding films. Honest emotions. Stories that stay.',
};

/* --------------------------------------------------------------------------
 * ASSET USAGE MAP (Zero photo duplication across sections)
 *
 * Hero (3):
 *   hero-corridor.webp, hero-recessional.webp, hero-colonnade.webp
 * Story Archive (12):
 *   story-maroon-serenity.webp, story-thaali-hands.webp, hero-emerald-forest.webp,
 *   story-pondy-dance.webp, story-emerald-evening.webp, story-kanjeevaram-dark.webp,
 *   story-feet-stone.webp, story-jasmine-entrance.webp, story-chettinad-porch.webp,
 *   story-crimson-obsidian.webp, story-haldi-petals.webp, story-fairy-lights.webp
 * Cinema (9):
 *   story-ceremony-blessing.webp, story-diya-bokeh.webp, story-church-blessing.webp,
 *   story-emerald-velvet.webp, story-emerald-spotlight.webp, story-vintage-arrival.webp,
 *   story-shoreline-pallu.webp, story-wave-leap.webp, story-shoreline-walk.webp
 * The Oxygen Experience (4):
 *   story-armchair-groom.webp, story-sunbeam-arch.webp,
 *   story-mehndi-shoulder.webp, story-monochrome-queen.webp
 * -------------------------------------------------------------------------- */

export const HERO_FRAMES = [
  {
    src: '/media/hero-corridor.webp',
    alt: 'Bride and groom walking hand in hand down a sunlit architectural corridor',
    objectPosition: '50% 45%',
    caption: 'Quiet Beginnings · Architectural Light',
  },
  {
    src: '/media/hero-recessional.webp',
    alt: 'Newlyweds walking beneath grand pastel arches amidst showered petals',
    objectPosition: '50% 40%',
    caption: 'The Recessional · Showered in Grace',
  },
  {
    src: '/media/hero-colonnade.webp',
    alt: 'Couple silhouetted hand in hand down a timber heritage colonnade',
    objectPosition: '50% 56%',
    caption: 'Heritage Shadows · Timeless Form',
  },
];

export const STORY_ARCHIVE: StoryPhoto[] = [
  {
    id: 'maroon-serenity',
    src: '/media/story-maroon-serenity.webp',
    title: 'Kanjeevaram Poise',
    category: 'Portraits',
    moment: 'Bridal Studio · Rim Light',
    objectPosition: '50% 20%',
  },
  {
    id: 'thaali-hands',
    src: '/media/story-thaali-hands.webp',
    title: 'The Sacred Knot',
    category: 'Ceremonies',
    moment: 'Muhurtham · Jasmine & Gold',
    objectPosition: '50% 48%',
  },
  {
    id: 'emerald-forest',
    src: '/media/hero-emerald-forest.webp',
    title: 'Amidst the Mist',
    category: 'Couples',
    moment: 'Monsoon Canopy',
    objectPosition: '50% 46%',
  },
  {
    id: 'pondy-dance',
    src: '/media/story-pondy-dance.webp',
    title: 'Sunlit Street Waltz',
    category: 'Couples',
    moment: 'Heritage Quarter',
    objectPosition: '50% 38%',
  },
  {
    id: 'emerald-evening',
    src: '/media/story-emerald-evening.webp',
    title: 'Velvet Evening',
    category: 'Soirée',
    moment: 'Reception Night',
    objectPosition: '50% 22%',
  },
  {
    id: 'kanjeevaram-dark',
    src: '/media/story-kanjeevaram-dark.webp',
    title: 'Heirloom Gold',
    category: 'Portraits',
    moment: 'Temple Jewellery',
    objectPosition: '50% 20%',
  },
  {
    id: 'feet-stone',
    src: '/media/story-feet-stone.webp',
    title: 'Ammi Midhithal',
    category: 'Ceremonies',
    moment: 'Ancestral Ritual',
    objectPosition: '50% 50%',
  },
  {
    id: 'jasmine-entrance',
    src: '/media/story-jasmine-entrance.webp',
    title: 'Under Hanging Jasmine',
    category: 'Soirée',
    moment: 'Grand Entrance',
    objectPosition: '50% 26%',
  },
  {
    id: 'chettinad-porch',
    src: '/media/story-chettinad-porch.webp',
    title: 'Veranda Stillness',
    category: 'Couples',
    moment: 'Chettinad Morning',
    objectPosition: '50% 48%',
  },
  {
    id: 'crimson-obsidian',
    src: '/media/story-crimson-obsidian.webp',
    title: 'Crimson & Shadow',
    category: 'Portraits',
    moment: 'Studio Study',
    objectPosition: '50% 20%',
  },
  {
    id: 'haldi-petals',
    src: '/media/story-haldi-petals.webp',
    title: 'Turmeric & Laughter',
    category: 'Ceremonies',
    moment: 'Haldi Morning',
    objectPosition: '50% 28%',
  },
  {
    id: 'fairy-lights',
    src: '/media/story-fairy-lights.webp',
    title: 'Beneath Warm Lights',
    category: 'Soirée',
    moment: 'Golden Bokeh',
    objectPosition: '50% 30%',
  },
];

export const CINEMA_STORIES: CinemaStory[] = [
  {
    id: 'sacred-muhurtham',
    number: '01',
    title: 'The Sacred Muhurtham',
    subtitle: 'Rituals, candlelight & blessings',
    poster: '/media/story-ceremony-blessing.webp',
    posterPosition: '50% 26%',
    frames: [
      {
        src: '/media/story-ceremony-blessing.webp',
        caption: 'Blessings in bloom — Muhurtham shower of petals',
        focalFrom: '50% 20%',
        focalTo: '50% 32%',
      },
      {
        src: '/media/story-diya-bokeh.webp',
        caption: 'Warm oil-lamp glow around quiet vows',
        focalFrom: '50% 20%',
        focalTo: '50% 30%',
      },
      {
        src: '/media/story-church-blessing.webp',
        caption: 'Monochrome sanctuary benediction',
        focalFrom: '50% 24%',
        focalTo: '50% 36%',
      },
    ],
  },
  {
    id: 'emerald-soiree',
    number: '02',
    title: 'Emerald Dusk & Soirée',
    subtitle: 'Twilight arrivals & nightfall poise',
    poster: '/media/story-emerald-velvet.webp',
    posterPosition: '50% 22%',
    frames: [
      {
        src: '/media/story-emerald-velvet.webp',
        caption: 'Emerald silk and warm reception amber',
        focalFrom: '50% 18%',
        focalTo: '50% 30%',
      },
      {
        src: '/media/story-emerald-spotlight.webp',
        caption: 'Garden nightfall beneath a solitary light',
        focalFrom: '50% 20%',
        focalTo: '50% 34%',
      },
      {
        src: '/media/story-vintage-arrival.webp',
        caption: 'Veil and clasped hands at the vintage arrival',
        focalFrom: '50% 28%',
        focalTo: '50% 42%',
      },
    ],
  },
  {
    id: 'shoreline-golden-hour',
    number: '03',
    title: 'Shoreline & Golden Hour',
    subtitle: 'Coastal wind, tide & unscripted joy',
    poster: '/media/story-shoreline-pallu.webp',
    posterPosition: '50% 35%',
    frames: [
      {
        src: '/media/story-shoreline-pallu.webp',
        caption: 'Maroon silk sweeping across the sea breeze',
        focalFrom: '50% 26%',
        focalTo: '50% 40%',
      },
      {
        src: '/media/story-wave-leap.webp',
        caption: 'Bare feet and candid laughter across the tide',
        focalFrom: '50% 36%',
        focalTo: '50% 48%',
      },
      {
        src: '/media/story-shoreline-walk.webp',
        caption: 'A quiet walk toward the dusk horizon',
        focalFrom: '50% 42%',
        focalTo: '50% 54%',
      },
    ],
  },
];

export const EXPERIENCE_INTRO_MEDIA = {
  src: '/media/story-armchair-groom.webp',
  alt: 'Traditional South Indian groom portrait in sunlit heritage veranda',
  objectPosition: '50% 28%',
};

export const EXPERIENCE_SERVICES: ExperienceService[] = [
  {
    id: 'wedding-photography',
    index: '01',
    title: 'Wedding Photography',
    summary: 'Candid documentary coverage from Muhurtham rituals to nightfall.',
    image: '/media/story-sunbeam-arch.webp',
    imagePosition: '50% 35%',
  },
  {
    id: 'cinematic-films',
    index: '02',
    title: 'Cinematic Wedding Films',
    summary: 'Emotion-led wedding films, teasers, and reels cut with cinema restraint.',
    image: '/media/story-mehndi-shoulder.webp',
    imagePosition: '50% 45%',
  },
  {
    id: 'editorial-portraits',
    index: '03',
    title: 'Bridal, Couple & Fashion Portraits',
    summary: 'Heirloom studio portraiture, pre-wedding essays, and fashion lookbooks.',
    image: '/media/story-monochrome-queen.webp',
    imagePosition: '50% 22%',
  },
];
