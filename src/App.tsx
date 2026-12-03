import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { WEDDING_COLLECTIONS } from './data/driveManifest';
import { AboutSection } from './components/AboutSection';
import { CollectionGalleryView } from './components/CollectionGalleryView';
import { CollectionsSection } from './components/CollectionsSection';
import { EnquirySection } from './components/EnquirySection';
import { FilmsSection } from './components/FilmsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { PrivacyCookieBanner } from './components/PrivacyCookieBanner';

const VALID_SECTION_HASHES = new Set(['hero', 'collections', 'films', 'about', 'enquiry']);

interface RouteState {
  kind: 'home' | 'collection' | 'not-found';
  collectionId?: string;
}

const parseRoute = (): RouteState => {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path !== '/' && path !== '/index.html') {
    return { kind: 'not-found' };
  }

  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash || VALID_SECTION_HASHES.has(rawHash)) {
    return { kind: 'home' };
  }

  if (rawHash.startsWith('collection/')) {
    const slug = rawHash.slice('collection/'.length);
    const match = WEDDING_COLLECTIONS.find((c) => c.id === slug);
    if (match) {
      return { kind: 'collection', collectionId: match.id };
    }
  }

  return { kind: 'not-found' };
};

export function App() {
  const [route, setRoute] = useState<RouteState>(() => parseRoute());
  const [introReady, setIntroReady] = useState(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => setRoute(parseRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const activeCollection = useMemo(() => {
    if (route.kind !== 'collection' || !route.collectionId) return null;
    return WEDDING_COLLECTIONS.find((c) => c.id === route.collectionId) ?? null;
  }, [route]);

  const navigateHome = (targetSection?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    } else {
      window.location.hash = '';
    }
    setRoute({ kind: 'home' });

    if (targetSection) {
      window.setTimeout(() => {
        if (targetSection === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const openCollection = (collectionId: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', `/#collection/${collectionId}`);
    } else {
      window.location.hash = `collection/${collectionId}`;
    }
    setRoute({ kind: 'collection', collectionId });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (route.kind !== 'home') {
      navigateHome(sectionId);
      return;
    }

    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0D] text-[#F4F0E8] selection:bg-[#C5A477] selection:text-[#0B0B0D]">
        {route.kind === 'home' && (
          <IntroCurtain onRevealStart={() => setIntroReady(true)} />
        )}

        <Navbar
          inCollectionView={route.kind === 'collection' || route.kind === 'not-found'}
          onNavigateSection={handleNavigateSection}
        />

        <main>
          {route.kind === 'not-found' ? (
            <NotFoundPage
              onReturnHome={() => navigateHome()}
              onBrowseCollections={() => navigateHome('collections')}
            />
          ) : activeCollection ? (
            <CollectionGalleryView
              collection={activeCollection}
              onBack={() => navigateHome('collections')}
              onSwitchCollection={openCollection}
            />
          ) : (
            <>
              <Hero introReady={introReady} />
              <CollectionsSection onOpenCollection={openCollection} />
              <FilmsSection />
              <AboutSection />
              <EnquirySection />
            </>
          )}
        </main>

        <Footer
          onNavigateSection={handleNavigateSection}
          onOpenCookiePreferences={() => setCookieModalOpen(true)}
        />

        <PrivacyCookieBanner
          externalModalOpen={cookieModalOpen}
          onCloseExternalModal={() => setCookieModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
