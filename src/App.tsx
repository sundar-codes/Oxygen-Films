import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { WEDDING_COLLECTIONS } from './data/driveManifest';
import type { AppRoute } from './data/seoConfig';
import { applyRouteSeo } from './utils/seo';
import { AppErrorBoundary, ServerErrorPage } from './components/ErrorPages';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeFeaturedSections } from './components/HomeFeaturedSections';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { NetworkStatusBanner } from './components/NetworkStatusBanner';
import { PrivacyCookieBanner } from './components/PrivacyCookieBanner';

const CollectionsSection = lazy(() =>
  import('./components/CollectionsSection').then((m) => ({ default: m.CollectionsSection }))
);
const CollectionGalleryView = lazy(() =>
  import('./components/CollectionGalleryView').then((m) => ({
    default: m.CollectionGalleryView,
  }))
);
const FilmsSection = lazy(() =>
  import('./components/FilmsSection').then((m) => ({ default: m.FilmsSection }))
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const EnquirySection = lazy(() =>
  import('./components/EnquirySection').then((m) => ({ default: m.EnquirySection }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const CookiePolicyPage = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.CookiePolicyPage }))
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const findCollectionBySlug = (rawSlug: string) => {
  const normalized = rawSlug.toLowerCase();
  return (
    WEDDING_COLLECTIONS.find((c) => c.id === normalized) ??
    (normalized === 'brand-portraits'
      ? WEDDING_COLLECTIONS.find((c) => c.id === 'brand-potraits')
      : undefined)
  );
};

const parseRoute = (): AppRoute => {
  if (typeof window === 'undefined') return { kind: 'home' };

  const pathname = (window.location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  const rawHash = window.location.hash.replace(/^#/, '').toLowerCase();

  // Backwards compatibility for old V1/V2 hash links
  if (pathname === '/' && rawHash) {
    if (rawHash.startsWith('collection/')) {
      const slug = rawHash.slice('collection/'.length);
      const col = findCollectionBySlug(slug);
      if (col) {
        window.history.replaceState(null, '', `/collections/${col.id}`);
        return { kind: 'collection', collection: col };
      }
      return { kind: 'not-found' };
    }
    if (rawHash === 'collections') {
      window.history.replaceState(null, '', '/collections');
      return { kind: 'collections' };
    }
    if (rawHash === 'films') {
      window.history.replaceState(null, '', '/films');
      return { kind: 'films' };
    }
    if (rawHash === 'about') {
      window.history.replaceState(null, '', '/about');
      return { kind: 'about' };
    }
    if (rawHash === 'enquiry') {
      window.history.replaceState(null, '', '/enquiry');
      return { kind: 'enquiry' };
    }
    if (rawHash !== 'hero') {
      return { kind: 'not-found' };
    }
  }

  if (pathname === '/' || pathname === '/index.html') return { kind: 'home' };
  if (pathname === '/collections') return { kind: 'collections' };
  if (pathname === '/films') return { kind: 'films' };
  if (pathname === '/about') return { kind: 'about' };
  if (pathname === '/enquiry') return { kind: 'enquiry' };
  if (pathname === '/privacy-policy') return { kind: 'privacy-policy' };
  if (pathname === '/cookie-policy') return { kind: 'cookie-policy' };
  if (pathname === '/500') return { kind: 'server-error' };

  if (pathname.startsWith('/collections/')) {
    const slug = pathname.slice('/collections/'.length);
    const col = findCollectionBySlug(slug);
    if (col) return { kind: 'collection', collection: col };
  }

  return { kind: 'not-found' };
};

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute());
  const [introReady, setIntroReady] = useState(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  const navigate = useCallback((targetPath: string) => {
    const cleanTarget = targetPath === '/' ? '/' : targetPath.replace(/\/+$/, '');
    if (
      window.location.pathname + window.location.search !== cleanTarget ||
      window.location.hash
    ) {
      window.history.pushState(null, '', cleanTarget);
    }
    setRoute(parseRoute());
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openCollection = useCallback(
    (collectionId: string) => {
      navigate(`/collections/${collectionId}`);
    },
    [navigate]
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute());
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  const currentPath =
    route.kind === 'collection'
      ? `/collections/${route.collection.id}`
      : route.kind === 'home'
        ? '/'
        : route.kind === 'server-error'
          ? '/500'
          : `/${route.kind}`;

  const onLightSurface =
    route.kind === 'collections' ||
    route.kind === 'collection' ||
    route.kind === 'about' ||
    route.kind === 'enquiry' ||
    route.kind === 'privacy-policy' ||
    route.kind === 'cookie-policy';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#12382E] text-[#F3EBDD] selection:bg-[#075B43] selection:text-[#F3EBDD]">
        {route.kind === 'home' && (
          <IntroCurtain onRevealStart={() => setIntroReady(true)} />
        )}

        <Navbar
          currentPath={currentPath}
          onLightSurface={onLightSurface}
          onNavigate={navigate}
        />

        <main>
          <AppErrorBoundary onReturnHome={() => navigate('/')}>
            <Suspense
              fallback={
                <div
                  className={`min-h-[75vh] w-full ${
                    onLightSurface ? 'bg-[#F3EBDD]' : 'bg-[#12382E]'
                  }`}
                />
              }
            >
              {route.kind === 'home' && (
                <>
                  <Hero
                    introReady={introReady}
                    onNavigate={navigate}
                    onScrollNext={() =>
                      document
                        .getElementById('featured-collections')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                  />
                  <HomeFeaturedSections
                    onNavigate={navigate}
                    onOpenCollection={openCollection}
                  />
                  <AboutSection mode="preview" onNavigate={navigate} />
                  <EnquirySection mode="section" onNavigate={navigate} />
                </>
              )}

              {route.kind === 'collections' && (
                <CollectionsSection
                  onOpenCollection={openCollection}
                  onNavigate={navigate}
                />
              )}

              {route.kind === 'collection' && (
                <CollectionGalleryView
                  collection={route.collection}
                  onBack={() => navigate('/collections')}
                  onSwitchCollection={openCollection}
                />
              )}

              {route.kind === 'films' && <FilmsSection onNavigate={navigate} />}

              {route.kind === 'about' && <AboutSection mode="page" onNavigate={navigate} />}

              {route.kind === 'enquiry' && <EnquirySection mode="page" onNavigate={navigate} />}

              {route.kind === 'privacy-policy' && (
                <PrivacyPolicyPage onNavigate={navigate} />
              )}

              {route.kind === 'cookie-policy' && (
                <CookiePolicyPage
                  onNavigate={navigate}
                  onOpenCookiePreferences={() => setCookieModalOpen(true)}
                />
              )}

              {route.kind === 'server-error' && (
                <ServerErrorPage
                  onReturnHome={() => navigate('/')}
                  onRetry={() => window.location.reload()}
                  onBrowseCollections={() => navigate('/collections')}
                />
              )}

              {route.kind === 'not-found' && (
                <NotFoundPage
                  onReturnHome={() => navigate('/')}
                  onBrowseCollections={() => navigate('/collections')}
                  onNavigate={navigate}
                />
              )}
            </Suspense>
          </AppErrorBoundary>
        </main>

        <Footer
          onNavigate={navigate}
          onOpenCookiePreferences={() => setCookieModalOpen(true)}
        />

        <PrivacyCookieBanner
          externalModalOpen={cookieModalOpen}
          onCloseExternalModal={() => setCookieModalOpen(false)}
          onNavigate={navigate}
        />

        <NetworkStatusBanner />
      </div>
    </MotionConfig>
  );
}

export default App;
