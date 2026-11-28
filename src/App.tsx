import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedStories } from './components/FeaturedStories';
import { FilmsSection } from './components/FilmsSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F0DF] text-[#252923]">
        <IntroCurtain />
        <Navbar />
        <main>
          <Hero />
          <FeaturedStories />
          <FilmsSection />
          <AboutSection />
          <ServicesSection onSelectServiceForEnquiry={(title) => setSelectedService(title)} />
          <ContactSection preselectedService={selectedService} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
