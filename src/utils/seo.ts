import { getRouteSeoData, type AppRoute } from '../data/seoConfig';

const upsertMeta = (
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) => {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertCanonical = (href: string) => {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

const upsertJsonLd = (schemas: Record<string, unknown>[]) => {
  let script = document.head.querySelector<HTMLScriptElement>(
    'script#oxygen-jsonld'
  );
  if (!script) {
    script = document.createElement('script');
    script.id = 'oxygen-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(
    schemas.length === 1 ? schemas[0] : schemas
  );
};

export function applyRouteSeo(route: AppRoute) {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeoData(route);

  document.title = seo.title;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'keywords', seo.keywords);
  upsertMeta('name', 'robots', seo.robots);
  upsertCanonical(seo.canonicalUrl);

  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:url', seo.canonicalUrl);
  upsertMeta('property', 'og:image', seo.ogImage);

  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', seo.ogImage);

  upsertJsonLd(seo.jsonLd);
}
