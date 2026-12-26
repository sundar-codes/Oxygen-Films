import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const manifestPath = path.join(rootDir, 'src', 'data', 'driveManifest.ts');

const SITE_URL = 'https://oxygen-films.vercel.app';
const STUDIO_NAME = 'Oxygen Films';
const OWNER = 'Nithesh';
const FULL_ADDRESS = 'SKM Illam, 95/64, Ramangalam Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002';
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=SKM+Illam+95%2F64+Ramangalam+Rd+R.S.+Puram+Coimbatore+Tamil+Nadu+641002';
const INSTAGRAM_URL = 'https://www.instagram.com/oxygen_films_';
const STUDIO_EMAIL = 'Oxygenfilms93@gmail.com';
const STUDIO_TELEPHONE = '+91-97503-82024';
const WHATSAPP_DISPLAY = '+91 97503 82024';
const WHATSAPP_URL = 'https://wa.me/919750382024';
const DEFAULT_IMAGE = `${SITE_URL}/media/collections/home-page/03-03.webp`;

// Extract collections and films directly from driveManifest.ts without extra build deps
const manifestSrc = fs.readFileSync(manifestPath, 'utf-8');
const collectionsJson = manifestSrc
  .split('export const WEDDING_COLLECTIONS: WeddingCollection[] = ')[1]
  .split(';\n\nexport const DRIVE_FILMS')[0]
  .split(';\r\n\r\nexport const DRIVE_FILMS')[0];
const filmsJson = manifestSrc
  .split('export const DRIVE_FILMS: DriveFilm[] = ')[1]
  .trim()
  .replace(/;$/, '');

const collections = JSON.parse(collectionsJson);
const films = JSON.parse(filmsJson);

const absUrl = (p) => `${SITE_URL}${p.startsWith('/') ? p : `/${p}`}`;
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': `${SITE_URL}/#localbusiness`,
  name: STUDIO_NAME,
  alternateName: 'OXYGEN — Weddings · Films · Stories',
  description:
    'Wedding photography, wedding cinematography, and documentary wedding films directed by Nithesh in R.S. Puram, Coimbatore, Tamil Nadu.',
  url: SITE_URL,
  image: DEFAULT_IMAGE,
  founder: { '@type': 'Person', name: OWNER },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'SKM Illam, 95/64, Ramangalam Rd, R.S. Puram',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641002',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Coimbatore' },
    { '@type': 'State', name: 'Tamil Nadu' },
    { '@type': 'Country', name: 'India' },
  ],
  hasMap: MAPS_URL,
  email: STUDIO_EMAIL,
  telephone: STUDIO_TELEPHONE,
  sameAs: [INSTAGRAM_URL],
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
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: STUDIO_NAME,
  url: SITE_URL,
  logo: absUrl('/brand/oxygen-logo-white.png'),
  founder: { '@type': 'Person', name: OWNER },
  email: STUDIO_EMAIL,
  telephone: STUDIO_TELEPHONE,
  sameAs: [INSTAGRAM_URL],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: STUDIO_NAME,
  url: SITE_URL,
  publisher: { '@id': `${SITE_URL}/#organization` },
};

const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: absUrl(item.path),
  })),
});

const routes = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Oxygen Films | Wedding Photography & Cinematography in Coimbatore',
    description:
      'Oxygen Films by Nithesh is a wedding photographer and cinematography studio in R.S. Puram, Coimbatore, Tamil Nadu, crafting natural-light wedding albums and documentary wedding films.',
    keywords:
      'Wedding Photographer in Coimbatore, Wedding Cinematography in Coimbatore, Wedding Films Coimbatore, Pre-Wedding Photography Coimbatore, Wedding Photography Tamil Nadu, Oxygen Films',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [localBusinessSchema, organizationSchema, websiteSchema],
    bodyHtml: `
      <main>
        <header><a href="/">Oxygen Films — Weddings · Films · Stories</a><nav><a href="/collections">Collections</a> <a href="/films">Films</a> <a href="/about">About</a> <a href="/enquiry">Enquire</a></nav></header>
        <section><h1>Some days deserve to live forever.</h1><p>Wedding photography and wedding cinematography by Nithesh at Oxygen Films in R.S. Puram, Coimbatore, Tamil Nadu.</p><a href="/collections">Explore Collections</a> <a href="/films">Explore Films</a></section>
        <section><h2>Wedding Photography Collections</h2><p>${collections.length} curated albums across Coimbatore weddings, receptions, engagements, pre-wedding shoots, and portraits.</p></section>
        <section><h2>Wedding Films</h2><p>${films.length} wedding and engagement films directed in natural light.</p></section>
        <footer><p>${esc(FULL_ADDRESS)}</p><a href="${INSTAGRAM_URL}">Instagram</a></footer>
      </main>
    `,
  },
  {
    path: '/collections',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Wedding Photography Collections | Oxygen Films Coimbatore',
    description: `Browse all ${collections.length} original wedding photography collections including Wedding, Christian Wedding, Reception, Pre-Wedding, Engagement, and Family Portraits in Coimbatore, Tamil Nadu.`,
    keywords:
      'Wedding Photographer in Coimbatore, Wedding Photography Collections Coimbatore, Pre-Wedding Photography Coimbatore, Wedding Photography Tamil Nadu',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [
      localBusinessSchema,
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Collections', path: '/collections' },
      ]),
    ],
    bodyHtml: `
      <main>
        <h1>Wedding Photography Collections</h1>
        <p>Curated wedding, pre-wedding, engagement, reception, and family portrait folders photographed by Oxygen Films in Coimbatore.</p>
        <ul>${collections
          .map(
            (c) =>
              `<li><a href="/collections/${esc(c.id)}">${esc(c.displayTitle)} (${c.count} photographs)</a> — ${esc(c.subtitle)}</li>`
          )
          .join('')}</ul>
      </main>
    `,
  },
  ...collections.map((c) => {
    const cover = c.photos[c.initialCoverIndex] ?? c.photos[0];
    return {
      path: `/collections/${c.id}`,
      priority: '0.8',
      changefreq: 'monthly',
      title: `${c.displayTitle} Photography Collection | Oxygen Films Coimbatore`,
      description: `${c.displayTitle} photography collection (${c.count} photographs) by Oxygen Films in Coimbatore, Tamil Nadu — ${c.subtitle}.`,
      keywords: `${c.displayTitle} Photography Coimbatore, Wedding Photographer in Coimbatore, Wedding Photography Tamil Nadu, Oxygen Films`,
      ogImage: cover ? absUrl(cover.src) : DEFAULT_IMAGE,
      jsonLd: [
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Collections', path: '/collections' },
          { name: c.displayTitle, path: `/collections/${c.id}` },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: `${c.displayTitle} — Oxygen Films Coimbatore`,
          description: c.subtitle,
          url: absUrl(`/collections/${c.id}`),
        },
      ],
      bodyHtml: `
        <main>
          <h1>${esc(c.displayTitle)}</h1>
          <p>${esc(c.subtitle)} — ${c.count} photographs by Oxygen Films, Coimbatore.</p>
          <a href="/collections">All Collections</a>
        </main>
      `,
    };
  }),
  {
    path: '/films',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Wedding Films & Cinematography | Oxygen Films Coimbatore',
    description: `Watch ${films.length} cinematic wedding films, pre-wedding films, and engagement stories captured by Nithesh at Oxygen Films in Coimbatore, Tamil Nadu.`,
    keywords:
      'Wedding Films Coimbatore, Wedding Cinematography in Coimbatore, Pre-Wedding Films Tamil Nadu, Oxygen Films',
    ogImage: films[0]?.poster ? absUrl(films[0].poster) : DEFAULT_IMAGE,
    jsonLd: [
      localBusinessSchema,
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Wedding Films', path: '/films' },
      ]),
    ],
    bodyHtml: `
      <main>
        <h1>Wedding Films &amp; Cinematography</h1>
        <p>Watch wedding films, pre-wedding motion stories, and engagement films by Oxygen Films in Coimbatore.</p>
        <ul>${films.map((f) => `<li>${esc(f.title)} (${esc(f.category)})</li>`).join('')}</ul>
      </main>
    `,
  },
  {
    path: '/about',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'About Nithesh & Oxygen Films | R.S. Puram, Coimbatore',
    description:
      'Founded by Nithesh in R.S. Puram, Coimbatore, Oxygen Films creates natural-light wedding photography and documentary wedding films across Tamil Nadu.',
    keywords:
      'Oxygen Films Coimbatore, Nithesh Wedding Photographer, R.S. Puram Wedding Studio, Wedding Photography Tamil Nadu',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [
      localBusinessSchema,
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Oxygen Films & Nithesh',
        url: absUrl('/about'),
      },
    ],
    bodyHtml: `
      <main>
        <h1>Oxygen Films, directed by ${OWNER}</h1>
        <p>Located at ${esc(FULL_ADDRESS)}. Wedding photography, cinematography, and documentary wedding storytelling.</p>
        <a href="mailto:${STUDIO_EMAIL}">${STUDIO_EMAIL}</a>
        <a href="${WHATSAPP_URL}">${WHATSAPP_DISPLAY}</a>
        <a href="${MAPS_URL}">View Location on Google Maps</a>
        <a href="/enquiry">Enquire With ${OWNER}</a>
      </main>
    `,
  },
  {
    path: '/enquiry',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Enquire & Book | Oxygen Films Wedding Studio Coimbatore',
    description:
      'Contact Oxygen Films in R.S. Puram, Coimbatore to enquire with Nithesh about wedding photography and cinematography availability across Tamil Nadu & India.',
    keywords:
      'Book Wedding Photographer in Coimbatore, Wedding Cinematography Enquiry Coimbatore, Oxygen Films Contact',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [
      localBusinessSchema,
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Enquiry', path: '/enquiry' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Enquire With Oxygen Films Coimbatore',
        url: absUrl('/enquiry'),
      },
    ],
    bodyHtml: `
      <main>
        <h1>Let's create something unforgettable.</h1>
        <p>Enquire with Oxygen Films (${esc(FULL_ADDRESS)}) — ${STUDIO_EMAIL} · ${WHATSAPP_DISPLAY}.</p>
      </main>
    `,
  },
  {
    path: '/privacy-policy',
    priority: '0.4',
    changefreq: 'yearly',
    title: 'Privacy Policy | Oxygen Films Coimbatore',
    description:
      'Privacy Policy explaining how Oxygen Films in Coimbatore handles wedding enquiry details transparently.',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
      ]),
    ],
    bodyHtml: `
      <main>
        <h1>Privacy Policy — Oxygen Films</h1>
        <p>Contact: ${STUDIO_EMAIL} · ${WHATSAPP_DISPLAY} · ${esc(FULL_ADDRESS)}.</p>
      </main>
    `,
  },
  {
    path: '/cookie-policy',
    priority: '0.4',
    changefreq: 'yearly',
    title: 'Cookie Policy | Oxygen Films Coimbatore',
    description: 'Cookie Policy and minimal local storage disclosures for Oxygen Films.',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Cookie Policy', path: '/cookie-policy' },
      ]),
    ],
    bodyHtml: `
      <main>
        <h1>Cookie Policy — Oxygen Films</h1>
        <p>Oxygen Films uses only essential local storage without advertising trackers.</p>
      </main>
    `,
  },
];

if (!fs.existsSync(distDir)) {
  throw new Error('dist directory not found — run vite build before generate-seo.mjs');
}

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const gscToken = process.env.VITE_GOOGLE_SITE_VERIFICATION?.trim();

function buildRouteHtml(route) {
  let html = templateHtml;
  const canonical = absUrl(route.path);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${esc(route.description)}" />`
  );
  if (route.keywords) {
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
      `<meta name="keywords" content="${esc(route.keywords)}" />`
    );
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${esc(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${esc(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${esc(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${esc(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${esc(route.ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${esc(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${esc(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${esc(route.ogImage)}" />`
  );

  if (route.noindex) {
    html = html.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      '<meta name="robots" content="noindex, nofollow" />'
    );
  }
  const extraMeta = gscToken
    ? `\n    <meta name="google-site-verification" content="${esc(gscToken)}" />`
    : '';
  const ldScript = `\n    <script id="oxygen-jsonld" type="application/ld+json">${JSON.stringify(
    route.jsonLd.length === 1 ? route.jsonLd[0] : route.jsonLd
  )}</script>`;

  html = html.replace('</head>', `${extraMeta}${ldScript}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><div style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0">${route.bodyHtml.trim()}</div></div>`
  );

  return html;
}

for (const route of routes) {
  const html = buildRouteHtml(route);
  if (route.path === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
  } else {
    const outFolder = path.join(distDir, route.path.replace(/^\//, ''));
    fs.mkdirSync(outFolder, { recursive: true });
    fs.writeFileSync(path.join(outFolder, 'index.html'), html, 'utf-8');
  }
}

// Branded Vercel fallback page for edge 404s (kept out of sitemap.xml)
const notFoundHtml = buildRouteHtml({
  path: '/404',
  title: 'Page Not Found | Oxygen Films Coimbatore',
  description: 'The requested page could not be found on Oxygen Films.',
  ogImage: DEFAULT_IMAGE,
  noindex: true,
  jsonLd: [organizationSchema],
  bodyHtml: `
    <main>
      <h1>404 — Page Not Found</h1>
      <p>The page you are looking for could not be found.</p>
      <a href="/">Return Home</a>
    </main>
  `,
});
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

const today = new Date().toISOString().split('T')[0];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${esc(absUrl(r.path))}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.copyFileSync(path.join(publicDir, 'robots.txt'), path.join(distDir, 'robots.txt'));

console.log(
  `SEO GENERATED: ${routes.length} prerendered route HTML pages, sitemap.xml, and robots.txt.`
);
