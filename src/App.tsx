import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CollectionsSection } from './components/CollectionsSection';
import { CollectionGalleryView } from './components/CollectionGalleryView';
import { FilmsSection } from './components/FilmsSection';
import { AboutSection } from './components/AboutSection';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { WEDDING_COLLECTIONS } from './data/driveManifest';

function readCollectionFromHash(): string | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#collection/')) return null;
  const id = hash.slice('#collection/'.length).trim();
  return WEDDING_COLLECTIONS.some((c) => c.id === id) ? id : null;
}

export function App() {
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(() =>
    readCollectionFromHash()
  );

  useEffect(() => {
    const onHashChange = () => {
      setActiveCollectionId(readCollectionFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openCollection = (collectionId: string) => {
    window.history.pushState(null, '', `#collection/${collectionId}`);
    setActiveCollectionId(collectionId);
  };

  const closeCollection = (targetSectionId = 'collections') => {
    window.history.pushState(null, '', `#${targetSectionId}`);
    setActiveCollectionId(null);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        document.getElementById(targetSectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    });
  };

  const navigateSection = (sectionId: string) => {
    if (activeCollectionId) {
      closeCollection(sectionId);
      return;
    }
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeCollection = activeCollectionId
    ? WEDDING_COLLECTIONS.find((c) => c.id === activeCollectionId) ?? null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0D] text-[#F4F0E8]">
        <IntroCurtain />
        <Navbar
          inCollectionView={Boolean(activeCollection)}
          onNavigateSection={navigateSection}
        />

        <main>
          {activeCollection ? (
            <CollectionGalleryView
              collection={activeCollection}
              onBack={() => closeCollection('collections')}
              onSwitchCollection={openCollection}
            />
          ) : (
            <>
              <Hero />
              <CollectionsSection onOpenCollection={openCollection} />
              <FilmsSection />
              <AboutSection />
              <EnquirySection />
            </>
          )}
        </main>

        <Footer onNavigateSection={navigateSection} />
      </div>
    </MotionConfig>
  );
}

export default App;
