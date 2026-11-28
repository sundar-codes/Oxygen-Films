import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StoryArchive } from './components/StoryArchive';
import { CinemaSection } from './components/CinemaSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EnquirySection } from './components/EnquirySection';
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
          <StoryArchive />
          <CinemaSection />
          <ExperienceSection onSelectServiceForEnquiry={(title) => setSelectedService(title)} />
          <EnquirySection preselectedService={selectedService} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
