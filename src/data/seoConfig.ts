import { DRIVE_FILMS, DRIVE_STATS, WEDDING_COLLECTIONS, type WeddingCollection } from './driveManifest';
import { STUDIO_INFO } from './oxygenData';

export type AppRoute =
  | { kind: 'home' }
  | { kind: 'collections' }
  | { kind: 'collection'; collection: WeddingCollection }
  | { kind: 'films' }
  | { kind: 'about' }
  | { kind: 'enquiry' }
  | { kind: 'privacy-policy' }
  | { kind: 'cookie-policy' }
  | { kind: 'server-error' }
  | { kind: 'not-found' };

export interface RouteSeoData {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImage: string;
  robots: string;
  jsonLd: Record<string, unknown>[];
}

const absoluteUrl = (path: string) =>
  `${STUDIO_INFO.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;

const DEFAULT_OG_IMAGE = absoluteUrl('/media/collections/home-page/03-03.webp');

const localBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': `${STUDIO_INFO.siteUrl}/#localbusiness`,
  name: STUDIO_INFO.businessName,
  alternateName: 'OXYGEN — Weddings · Films · Stories',
  description:
    'Wedding photography, wedding cinematography, and documentary wedding films directed by Nithesh in R.S. Puram, Coimbatore, Tamil Nadu.',
  url: STUDIO_INFO.siteUrl,
  image: DEFAULT_OG_IMAGE,
  founder: {
    '@type': 'Person',
    name: STUDIO_INFO.owner,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'SKM Illam, 95/64, Ramangalam Rd, R.S. Puram',
    addressLocality: STUDIO_INFO.city,
    addressRegion: STUDIO_INFO.region,
    postalCode: STUDIO_INFO.postalCode,
    addressCountry: STUDIO_INFO.country,
  },
  areaServed: [
    { '@type': 'City', name: 'Coimbatore' },
    { '@type': 'State', name: 'Tamil Nadu' },
    { '@type': 'Country', name: 'India' },
  ],
  hasMap: STUDIO_INFO.mapsUrl,
  email: STUDIO_INFO.email,
  telephone: '+91-97503-82024',
  sameAs: [STUDIO_INFO.instagramUrl],
  knowsAbout: [
    'Wedding Photographer in Coimbatore',
    'Wedding Cinematography in Coimbatore',
    'Wedding Films Coimbatore',
    'Pre-Wedding Photography Coimbatore',
    'Wedding Photography Tamil Nadu',
    'Candid Wedding Photography',
    'Engagement Photography',
    'Reception Coverage',
    'Family Portraits',
  ],
});

const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${STUDIO_INFO.siteUrl}/#organization`,
  name: STUDIO_INFO.businessName,
  url: STUDIO_INFO.siteUrl,
  logo: absoluteUrl('/brand/oxygen-logo-white.png'),
  founder: {
    '@type': 'Person',
    name: STUDIO_INFO.owner,
  },
  email: STUDIO_INFO.email,
  telephone: '+91-97503-82024',
  sameAs: [STUDIO_INFO.instagramUrl],
});

const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${STUDIO_INFO.siteUrl}/#website`,
  name: STUDIO_INFO.businessName,
  url: STUDIO_INFO.siteUrl,
  publisher: {
    '@id': `${STUDIO_INFO.siteUrl}/#organization`,
  },
});

const breadcrumbSchema = (items: Array<{ name: string; path: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export function getRouteSeoData(route: AppRoute): RouteSeoData {
  switch (route.kind) {
    case 'home':
      return {
        title: 'Oxygen Films | Wedding Photography & Cinematography in Coimbatore',
        description:
          'Oxygen Films by Nithesh is a wedding photographer and cinematography studio in R.S. Puram, Coimbatore, Tamil Nadu, crafting natural-light wedding albums and documentary wedding films.',
        keywords:
          'Wedding Photographer in Coimbatore, Wedding Cinematography in Coimbatore, Wedding Films Coimbatore, Pre-Wedding Photography Coimbatore, Wedding Photography Tamil Nadu, Oxygen Films',
        canonicalUrl: absoluteUrl('/'),
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'index, follow',
        jsonLd: [localBusinessSchema(), organizationSchema(), websiteSchema()],
      };

    case 'collections':
      return {
        title: 'Wedding Photography Collections | Oxygen Films Coimbatore',
        description: `Browse all ${DRIVE_STATS.totalPhotoFolders} original wedding photography collections (${DRIVE_STATS.totalPhotos} photographs) including Wedding, Christian Wedding, Reception, Pre-Wedding, Engagement, and Family Portraits in Coimbatore, Tamil Nadu.`,
        keywords:
          'Wedding Photographer in Coimbatore, Wedding Photography Collections Coimbatore, Pre-Wedding Photography Coimbatore, Christian Wedding Photography Coimbatore, Wedding Photography Tamil Nadu',
        canonicalUrl: absoluteUrl('/collections'),
        ogImage: absoluteUrl(
          WEDDING_COLLECTIONS[0]?.photos[WEDDING_COLLECTIONS[0].initialCoverIndex]?.src ??
            '/media/collections/home-page/03-03.webp'
        ),
        robots: 'index, follow',
        jsonLd: [
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Collections', path: '/collections' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Wedding Photography Collections | Oxygen Films Coimbatore',
            url: absoluteUrl('/collections'),
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: WEDDING_COLLECTIONS.length,
              itemListElement: WEDDING_COLLECTIONS.map((col, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: col.displayTitle,
                url: absoluteUrl(`/collections/${col.id}`),
              })),
            },
          },
        ],
      };

    case 'collection': {
      const col = route.collection;
      const cover = col.photos[col.initialCoverIndex] ?? col.photos[0];
      return {
        title: `${col.displayTitle} Photography Collection | Oxygen Films Coimbatore`,
        description: `${col.displayTitle} photography collection (${col.count} photographs) by Oxygen Films in Coimbatore, Tamil Nadu — ${col.subtitle}.`,
        keywords: `${col.displayTitle} Photography Coimbatore, Wedding Photographer in Coimbatore, Wedding Photography Tamil Nadu, Oxygen Films`,
        canonicalUrl: absoluteUrl(`/collections/${col.id}`),
        ogImage: cover ? absoluteUrl(cover.src) : DEFAULT_OG_IMAGE,
        robots: 'index, follow',
        jsonLd: [
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Collections', path: '/collections' },
            { name: col.displayTitle, path: `/collections/${col.id}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'ImageGallery',
            name: `${col.displayTitle} — Oxygen Films Coimbatore`,
            description: col.subtitle,
            url: absoluteUrl(`/collections/${col.id}`),
            author: { '@type': 'Organization', name: STUDIO_INFO.businessName },
          },
        ],
      };
    }

    case 'films':
      return {
        title: 'Wedding Films & Cinematography | Oxygen Films Coimbatore',
        description: `Watch ${DRIVE_FILMS.length} cinematic wedding films, pre-wedding films, and engagement stories captured by Nithesh at Oxygen Films in Coimbatore, Tamil Nadu.`,
        keywords:
          'Wedding Films Coimbatore, Wedding Cinematography in Coimbatore, Pre-Wedding Films Tamil Nadu, Oxygen Films',
        canonicalUrl: absoluteUrl('/films'),
        ogImage: DRIVE_FILMS[0]?.poster ? absoluteUrl(DRIVE_FILMS[0].poster) : DEFAULT_OG_IMAGE,
        robots: 'index, follow',
        jsonLd: [
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Wedding Films', path: '/films' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Wedding Films & Cinematography | Oxygen Films Coimbatore',
            url: absoluteUrl('/films'),
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: DRIVE_FILMS.length,
              itemListElement: DRIVE_FILMS.map((film, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'VideoObject',
                  name: film.title,
                  description: `${film.category} filmed by Oxygen Films in Coimbatore.`,
                  thumbnailUrl: absoluteUrl(film.poster),
                },
              })),
            },
          },
        ],
      };

    case 'about':
      return {
        title: 'About Nithesh & Oxygen Films | R.S. Puram, Coimbatore',
        description:
          'Founded by Nithesh in R.S. Puram, Coimbatore, Oxygen Films creates natural-light wedding photography, pre-wedding stories, and documentary wedding cinema across Tamil Nadu.',
        keywords:
          'Oxygen Films Coimbatore, Nithesh Wedding Photographer, R.S. Puram Wedding Studio, Wedding Photography Tamil Nadu',
        canonicalUrl: absoluteUrl('/about'),
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'index, follow',
        jsonLd: [
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About Oxygen Films & Nithesh',
            url: absoluteUrl('/about'),
          },
        ],
      };

    case 'enquiry':
      return {
        title: 'Enquire & Book | Oxygen Films Wedding Studio Coimbatore',
        description:
          'Contact Oxygen Films in R.S. Puram, Coimbatore to check wedding photography and cinematography availability with Nithesh across Tamil Nadu & India.',
        keywords:
          'Book Wedding Photographer in Coimbatore, Wedding Cinematography Enquiry Coimbatore, Oxygen Films Contact',
        canonicalUrl: absoluteUrl('/enquiry'),
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'index, follow',
        jsonLd: [
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Enquiry', path: '/enquiry' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Enquire With Oxygen Films Coimbatore',
            url: absoluteUrl('/enquiry'),
          },
        ],
      };

    case 'privacy-policy':
      return {
        title: 'Privacy Policy | Oxygen Films Coimbatore',
        description:
          'Privacy Policy explaining how Oxygen Films in Coimbatore handles wedding enquiry contact details transparently.',
        keywords: 'Oxygen Films Privacy Policy, Coimbatore Wedding Studio',
        canonicalUrl: absoluteUrl('/privacy-policy'),
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'index, follow',
        jsonLd: [
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy-policy' },
          ]),
        ],
      };

    case 'cookie-policy':
      return {
        title: 'Cookie Policy | Oxygen Films Coimbatore',
        description:
          'Cookie Policy and local storage disclosures for the Oxygen Films website.',
        keywords: 'Oxygen Films Cookie Policy, Coimbatore Wedding Studio',
        canonicalUrl: absoluteUrl('/cookie-policy'),
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'index, follow',
        jsonLd: [
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Cookie Policy', path: '/cookie-policy' },
          ]),
        ],
      };

    case 'server-error':
      return {
        title: 'Service Interrupted (500) | Oxygen Films Coimbatore',
        description: 'A temporary server interruption occurred on Oxygen Films.',
        keywords: 'Oxygen Films Coimbatore',
        canonicalUrl: absoluteUrl('/'),
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'noindex, nofollow',
        jsonLd: [organizationSchema()],
      };

    case 'not-found':
    default:
      return {
        title: 'Page Not Found | Oxygen Films Coimbatore',
        description: 'The requested page or collection on Oxygen Films could not be found.',
        keywords: 'Oxygen Films Coimbatore',
        canonicalUrl: absoluteUrl('/'),
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'noindex, nofollow',
        jsonLd: [organizationSchema()],
      };
  }
}
