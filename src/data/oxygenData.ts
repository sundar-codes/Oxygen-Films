export type StoryCategory = 'All' | 'Portraits' | 'Ceremonies' | 'Couples' | 'Soirée';

export interface StoryPhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<StoryCategory, 'All'>;
  moment: string;
  aspect: 'portrait' | 'landscape' | 'tall';
  objectPosition: string;
  featuredSpan?: 'wide' | 'tall' | 'standard';
}

export interface FilmScene {
  src: string;
  caption: string;
  focalFrom: string;
  focalTo: string;
  scaleFrom: number;
  scaleTo: number;
}

export interface FilmReel {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  mood: string;
  durationSec: number;
  poster: string;
  posterPosition: string;
  scenes: FilmScene[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  imagePosition: string;
}

export const STUDIO_INFO = {
  brand: 'OXYGEN',
  subtitle: 'WEDDINGS · FILMS · STORIES',
  owner: 'Nithesh',
  addressLine1: 'SKM Illam, 95/64, Ramangalam Rd',
  addressLine2: 'R.S. Puram, Coimbatore, Tamil Nadu 641002',
  fullAddress: 'SKM Illam, 95/64, Ramangalam Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SKM+Illam+95%2F64+Ramangalam+Rd+R.S.+Puram+Coimbatore+Tamil+Nadu+641002',
  instagramHandle: '@oxygen_films_',
  instagramUrl: 'https://www.instagram.com/oxygen_films_?lqvp=d28xNGF2dDZzeXUw',
  heroHeadline: 'Some days deserve to live forever.',
  heroSubheadline: 'Cinematic wedding films. Honest emotions. Stories that stay.',
};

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

export const FEATURED_STORIES: StoryPhoto[] = [
  {
    id: 'corridor',
    src: '/media/hero-corridor.webp',
    title: 'Steps into Forever',
    category: 'Couples',
    moment: 'Glass Colonnade · Natural Afternoon Light',
    aspect: 'landscape',
    objectPosition: '50% 45%',
    featuredSpan: 'wide',
  },
  {
    id: 'maroon-serenity',
    src: '/media/story-maroon-serenity.webp',
    title: 'Kanjeevaram Poise',
    category: 'Portraits',
    moment: 'Bridal Studio · Deep Rim Light',
    aspect: 'portrait',
    objectPosition: '50% 20%',
    featuredSpan: 'tall',
  },
  {
    id: 'thaali-hands',
    src: '/media/story-thaali-hands.webp',
    title: 'The Sacred Knot',
    category: 'Ceremonies',
    moment: 'Muhurtham · Jasmine & Gold Thread',
    aspect: 'portrait',
    objectPosition: '50% 48%',
    featuredSpan: 'standard',
  },
  {
    id: 'emerald-forest',
    src: '/media/hero-emerald-forest.webp',
    title: 'Amidst the Mist',
    category: 'Couples',
    moment: 'Monsoon Canopy · Editorial Frame',
    aspect: 'portrait',
    objectPosition: '50% 46%',
    featuredSpan: 'standard',
  },
  {
    id: 'kanjeevaram-dark',
    src: '/media/story-kanjeevaram-dark.webp',
    title: 'Heirloom Gold',
    category: 'Portraits',
    moment: 'Temple Jewellery · Chiaroscuro Study',
    aspect: 'portrait',
    objectPosition: '50% 20%',
    featuredSpan: 'standard',
  },
  {
    id: 'emerald-evening',
    src: '/media/story-emerald-evening.webp',
    title: 'Velvet Evening',
    category: 'Soirée',
    moment: 'Reception Night · Warm Bokeh',
    aspect: 'portrait',
    objectPosition: '50% 22%',
    featuredSpan: 'standard',
  },
  {
    id: 'ceremony-blessing',
    src: '/media/story-ceremony-blessing.webp',
    title: 'Blessings in Bloom',
    category: 'Ceremonies',
    moment: 'Sacred Vows · Floral Shower',
    aspect: 'portrait',
    objectPosition: '50% 24%',
    featuredSpan: 'tall',
  },
  {
    id: 'feet-stone',
    src: '/media/story-feet-stone.webp',
    title: 'Ammi Midhithal',
    category: 'Ceremonies',
    moment: 'Ancestral Ritual · Rose Petals & Silk',
    aspect: 'portrait',
    objectPosition: '50% 50%',
    featuredSpan: 'standard',
  },
  {
    id: 'emerald-spotlight',
    src: '/media/story-emerald-spotlight.webp',
    title: 'Nocturne in Emerald',
    category: 'Soirée',
    moment: 'Evening Portrait · Garden Spotlight',
    aspect: 'portrait',
    objectPosition: '50% 26%',
    featuredSpan: 'standard',
  },
  {
    id: 'pondy-dance',
    src: '/media/story-pondy-dance.webp',
    title: 'Sunlit Street Waltz',
    category: 'Couples',
    moment: 'Heritage Quarter · Unscripted Motion',
    aspect: 'portrait',
    objectPosition: '50% 38%',
    featuredSpan: 'standard',
  },
  {
    id: 'monochrome-queen',
    src: '/media/story-monochrome-queen.webp',
    title: 'Silver Gelatin Grace',
    category: 'Portraits',
    moment: 'Monochrome Bridal · Low-Key Study',
    aspect: 'portrait',
    objectPosition: '50% 22%',
    featuredSpan: 'standard',
  },
  {
    id: 'jasmine-entrance',
    src: '/media/story-jasmine-entrance.webp',
    title: 'Under Hanging Jasmine',
    category: 'Soirée',
    moment: 'Grand Entrance · Evening Sparkle',
    aspect: 'portrait',
    objectPosition: '50% 26%',
    featuredSpan: 'standard',
  },
  {
    id: 'mehndi-shoulder',
    src: '/media/story-mehndi-shoulder.webp',
    title: 'Unspoken Warmth',
    category: 'Couples',
    moment: 'Intimate Detail · Henna & Silk',
    aspect: 'portrait',
    objectPosition: '50% 45%',
    featuredSpan: 'standard',
  },
  {
    id: 'haldi-petals',
    src: '/media/story-haldi-petals.webp',
    title: 'Turmeric & Laughter',
    category: 'Ceremonies',
    moment: 'Haldi Morning · Petals in Flight',
    aspect: 'portrait',
    objectPosition: '50% 28%',
    featuredSpan: 'standard',
  },
  {
    id: 'chettinad-porch',
    src: '/media/story-chettinad-porch.webp',
    title: 'Stillness on the Veranda',
    category: 'Couples',
    moment: 'Chettinad Courtyard · Morning Light',
    aspect: 'portrait',
    objectPosition: '50% 48%',
    featuredSpan: 'standard',
  },
  {
    id: 'crimson-obsidian',
    src: '/media/story-crimson-obsidian.webp',
    title: 'Crimson & Shadow',
    category: 'Portraits',
    moment: 'Bridal Study · Studio Obsidian',
    aspect: 'portrait',
    objectPosition: '50% 20%',
    featuredSpan: 'standard',
  },
  {
    id: 'shoreline-pallu',
    src: '/media/story-shoreline-pallu.webp',
    title: 'Silk on the Wind',
    category: 'Couples',
    moment: 'Coastal Dusk · Flowing Pallu',
    aspect: 'portrait',
    objectPosition: '50% 35%',
    featuredSpan: 'standard',
  },
  {
    id: 'diya-bokeh',
    src: '/media/story-diya-bokeh.webp',
    title: 'Golden Glow of Vows',
    category: 'Ceremonies',
    moment: 'Candlelight & Joy · Candid Moment',
    aspect: 'portrait',
    objectPosition: '50% 25%',
    featuredSpan: 'standard',
  },
  {
    id: 'emerald-velvet',
    src: '/media/story-emerald-velvet.webp',
    title: 'After the Vows',
    category: 'Soirée',
    moment: 'Night Reception · Emerald & Gold',
    aspect: 'portrait',
    objectPosition: '50% 22%',
    featuredSpan: 'standard',
  },
  {
    id: 'sunbeam-arch',
    src: '/media/story-sunbeam-arch.webp',
    title: 'Dust Motes & Timber',
    category: 'Couples',
    moment: 'Heritage Window · Chiaroscuro',
    aspect: 'portrait',
    objectPosition: '50% 34%',
    featuredSpan: 'standard',
  },
  {
    id: 'church-blessing',
    src: '/media/story-church-blessing.webp',
    title: 'Solemn Benediction',
    category: 'Ceremonies',
    moment: 'Sanctuary · Monochrome Documentary',
    aspect: 'portrait',
    objectPosition: '50% 28%',
    featuredSpan: 'standard',
  },
  {
    id: 'fairy-lights',
    src: '/media/story-fairy-lights.webp',
    title: 'Beneath Warm Lights',
    category: 'Soirée',
    moment: 'Evening Walk · Golden Bokeh',
    aspect: 'portrait',
    objectPosition: '50% 30%',
    featuredSpan: 'standard',
  },
  {
    id: 'bridal-grace',
    src: '/media/story-bridal-grace.webp',
    title: 'Quiet Reverie',
    category: 'Portraits',
    moment: 'Bridal Detail · Natural Calm',
    aspect: 'portrait',
    objectPosition: '50% 24%',
    featuredSpan: 'standard',
  },
  {
    id: 'colonnade-feature',
    src: '/media/hero-colonnade.webp',
    title: 'Passage of Light',
    category: 'Couples',
    moment: 'Timber Colonnade · Enduring Frame',
    aspect: 'portrait',
    objectPosition: '50% 56%',
    featuredSpan: 'standard',
  },
];

export const FILM_REELS: FilmReel[] = [
  {
    id: 'sacred-muhurtham',
    number: 'REEL 01',
    title: 'The Sacred Muhurtham',
    subtitle: 'Rituals, jasmine & ancestral grace',
    mood: 'Traditional Ceremony · Warm Silk & Candlelight',
    durationSec: 20,
    poster: '/media/story-ceremony-blessing.webp',
    posterPosition: '50% 28%',
    scenes: [
      {
        src: '/media/story-thaali-hands.webp',
        caption: '01 · Hands holding the sacred yellow knot',
        focalFrom: '50% 56%',
        focalTo: '50% 38%',
        scaleFrom: 1.03,
        scaleTo: 1.1,
      },
      {
        src: '/media/story-ceremony-blessing.webp',
        caption: '02 · Shower of petals and ancestral blessings',
        focalFrom: '50% 18%',
        focalTo: '50% 34%',
        scaleFrom: 1.02,
        scaleTo: 1.09,
      },
      {
        src: '/media/story-feet-stone.webp',
        caption: '03 · Ammi Midhithal — promises anchored in tradition',
        focalFrom: '50% 60%',
        focalTo: '50% 42%',
        scaleFrom: 1.04,
        scaleTo: 1.1,
      },
      {
        src: '/media/story-diya-bokeh.webp',
        caption: '04 · Laughter glowing through oil-lamp bokeh',
        focalFrom: '50% 18%',
        focalTo: '50% 32%',
        scaleFrom: 1.02,
        scaleTo: 1.08,
      },
    ],
  },
  {
    id: 'emerald-soiree',
    number: 'REEL 02',
    title: 'Emerald Dusk & Soirée',
    subtitle: 'Nightfall glamour, velvet & warm bokeh',
    mood: 'Reception Cinema · Deep Emerald & Gold',
    durationSec: 20,
    poster: '/media/story-emerald-evening.webp',
    posterPosition: '50% 24%',
    scenes: [
      {
        src: '/media/story-jasmine-entrance.webp',
        caption: '01 · Arriving beneath curtains of jasmine',
        focalFrom: '50% 18%',
        focalTo: '50% 36%',
        scaleFrom: 1.02,
        scaleTo: 1.09,
      },
      {
        src: '/media/story-emerald-evening.webp',
        caption: '02 · Deep emerald twilight & quiet poise',
        focalFrom: '50% 16%',
        focalTo: '50% 32%',
        scaleFrom: 1.03,
        scaleTo: 1.1,
      },
      {
        src: '/media/story-emerald-spotlight.webp',
        caption: '03 · A solitary spotlight in the night garden',
        focalFrom: '50% 20%',
        focalTo: '50% 36%',
        scaleFrom: 1.01,
        scaleTo: 1.08,
      },
      {
        src: '/media/story-fairy-lights.webp',
        caption: '04 · Hand in hand beneath amber string lights',
        focalFrom: '50% 24%',
        focalTo: '50% 42%',
        scaleFrom: 1.03,
        scaleTo: 1.1,
      },
    ],
  },
  {
    id: 'shoreline-golden-hour',
    number: 'REEL 03',
    title: 'Shoreline & Golden Hour',
    subtitle: 'Monsoon mist, coastal wind & unscripted joy',
    mood: 'Destination & Pre-Wedding · Open Horizons',
    durationSec: 20,
    poster: '/media/story-shoreline-pallu.webp',
    posterPosition: '50% 35%',
    scenes: [
      {
        src: '/media/hero-emerald-forest.webp',
        caption: '01 · Stillness inside the misty green canopy',
        focalFrom: '50% 40%',
        focalTo: '50% 54%',
        scaleFrom: 1.02,
        scaleTo: 1.09,
      },
      {
        src: '/media/story-shoreline-pallu.webp',
        caption: '02 · Maroon silk sweeping across the sea breeze',
        focalFrom: '50% 26%',
        focalTo: '50% 42%',
        scaleFrom: 1.03,
        scaleTo: 1.1,
      },
      {
        src: '/media/story-wave-leap.webp',
        caption: '03 · Salt air, laughter, and bare feet in the tide',
        focalFrom: '50% 34%',
        focalTo: '50% 50%',
        scaleFrom: 1.02,
        scaleTo: 1.08,
      },
      {
        src: '/media/story-shoreline-walk.webp',
        caption: '04 · Quiet horizon at dusk',
        focalFrom: '50% 42%',
        focalTo: '50% 56%',
        scaleFrom: 1.03,
        scaleTo: 1.1,
      },
    ],
  },
  {
    id: 'heritage-courtyards',
    number: 'REEL 04',
    title: 'Heritage & Intimate Vows',
    subtitle: 'Sunlit architecture, verandas & timeless silence',
    mood: 'Editorial Documentary · Warm Ivory & Timber',
    durationSec: 20,
    poster: '/media/hero-corridor.webp',
    posterPosition: '50% 45%',
    scenes: [
      {
        src: '/media/hero-corridor.webp',
        caption: '01 · Reflections along the glass gallery',
        focalFrom: '45% 45%',
        focalTo: '55% 45%',
        scaleFrom: 1.03,
        scaleTo: 1.1,
      },
      {
        src: '/media/story-sunbeam-arch.webp',
        caption: '02 · Sunbeams pouring through antique shutters',
        focalFrom: '50% 22%',
        focalTo: '50% 40%',
        scaleFrom: 1.02,
        scaleTo: 1.08,
      },
      {
        src: '/media/story-chettinad-porch.webp',
        caption: '03 · Morning calm on a Chettinad veranda',
        focalFrom: '50% 38%',
        focalTo: '50% 54%',
        scaleFrom: 1.02,
        scaleTo: 1.09,
      },
      {
        src: '/media/hero-colonnade.webp',
        caption: '04 · Walking softly into the light together',
        focalFrom: '50% 48%',
        focalTo: '50% 60%',
        scaleFrom: 1.03,
        scaleTo: 1.1,
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'wedding-photography',
    index: '01',
    title: 'Wedding Photography',
    tagline: 'Candid & documentary coverage from dawn rituals to nightfall.',
    description:
      'Unhurried observation paired with sculptural composition—capturing sacred vows, fleeting glances, family warmth, and architectural scale without interrupting the moment.',
    highlights: ['Candid Storytelling', 'Traditional & Ritual Coverage', 'Fine-Art Colour Grading'],
    image: '/media/story-ceremony-blessing.webp',
    imagePosition: '50% 25%',
  },
  {
    id: 'cinematic-films',
    index: '02',
    title: 'Cinematic Wedding Films',
    tagline: 'Emotion-led motion stories cut with cinema pacing and sound.',
    description:
      'Narrative highlight films, atmospheric teasers, and curated reels crafted to preserve the voices, ambient music, and movement of your celebration for decades.',
    highlights: ['Feature Highlight Films', 'Editorial Teasers & Reels', 'Multi-Camera Cinema'],
    image: '/media/hero-recessional.webp',
    imagePosition: '50% 35%',
  },
  {
    id: 'bridal-portraits',
    index: '03',
    title: 'Bridal & Couple Portraits',
    tagline: 'Timeless editorial portraiture rooted in heirloom craft and light.',
    description:
      'Intimate studio and natural-light portraits celebrating silk textures, jewellery craft, and quiet emotional chemistry—designed like museum prints.',
    highlights: ['Bridal Studio Sessions', 'Couple Editorial Frames', 'Monochrome Fine Art'],
    image: '/media/story-maroon-serenity.webp',
    imagePosition: '50% 20%',
  },
  {
    id: 'pre-wedding-stories',
    index: '04',
    title: 'Pre-Wedding & Heritage Stories',
    tagline: 'Architectural, coastal, and nature-led couple essays.',
    description:
      'Thoughtfully scouted sessions across Chettinad mansions, misty hills, heritage streets, and quiet shorelines tailored around your personal rhythm.',
    highlights: ['Destination Sessions', 'Heritage Architecture', 'Golden-Hour Direction'],
    image: '/media/hero-emerald-forest.webp',
    imagePosition: '50% 46%',
  },
  {
    id: 'intimate-rituals',
    index: '05',
    title: 'Haldi, Mehndi & Receptions',
    tagline: 'Every chapter before and after the Muhurtham honoured in full.',
    description:
      'Vibrant daylight festivities, intimate mehndi moments, and twilight receptions documented with sensitivity to changing colour palettes and mood.',
    highlights: ['Haldi & Sangeet', 'Engagement & Soirée', 'Bespoke Print Albums'],
    image: '/media/story-haldi-petals.webp',
    imagePosition: '50% 28%',
  },
  {
    id: 'fashion-documentary',
    index: '06',
    title: 'Fashion & Documentary Commissions',
    tagline: 'Editorial visual campaigns and human documentary storytelling.',
    description:
      'Extending Oxygen’s signature filmic restraint beyond weddings into fashion lookbooks, creative portraits, and documentary visual essays.',
    highlights: ['Fashion Lookbooks', 'Creative Direction', 'Documentary Essays'],
    image: '/media/story-monochrome-queen.webp',
    imagePosition: '50% 22%',
  },
];
