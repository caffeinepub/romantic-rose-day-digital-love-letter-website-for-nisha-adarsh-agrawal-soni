import { useEffect, useState } from 'react';
import HeroSection from './components/sections/HeroSection';
import LoveMessageSection from './components/sections/LoveMessageSection';
import RoseMeaningsSection from './components/sections/RoseMeaningsSection';
import MemoriesGallerySection from './components/sections/MemoriesGallerySection';
import FinalClosingSection from './components/sections/FinalClosingSection';
import TopNav from './components/TopNav';
import BackgroundMusicControls from './components/BackgroundMusicControls';
import RosePetalsOverlay from './components/animations/RosePetalsOverlay';
import Footer from './components/Footer';
import PromiseDayPage from './experiences/PromiseDay/PromiseDayPage';
import useExperienceMetadata from './hooks/useExperienceMetadata';

type Experience = 'rose' | 'promise';

function App() {
  const [experience, setExperience] = useState<Experience>('rose');

  useEffect(() => {
    // Enable smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';

    // Determine experience from pathname
    const path = window.location.pathname;
    if (path === '/promise' || path === '/promise/') {
      setExperience('promise');
    } else {
      setExperience('rose');
    }

    // Handle browser navigation
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/promise' || path === '/promise/') {
        setExperience('promise');
      } else {
        setExperience('rose');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update metadata based on experience
  useExperienceMetadata(
    experience,
    experience === 'rose'
      ? 'Happy Rose Day - Nisha adarsh agrawal soni 🌹'
      : 'Promise Day - Nisha adarsh agrawal soni 💍',
    experience === 'rose'
      ? 'A romantic Rose Day love letter dedicated to Nisha adarsh agrawal soni with heartfelt messages and memories.'
      : 'A heartfelt Promise Day dedication to Nisha adarsh agrawal soni with sincere promises and eternal commitment.'
  );

  const switchExperience = (newExperience: Experience) => {
    const newPath = newExperience === 'promise' ? '/promise' : '/';
    window.history.pushState({}, '', newPath);
    setExperience(newExperience);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (experience === 'promise') {
    return <PromiseDayPage onSwitchExperience={() => switchExperience('rose')} />;
  }

  return (
    <div className="relative min-h-screen">
      <RosePetalsOverlay />
      <TopNav experience="rose" onSwitchExperience={() => switchExperience('promise')} />
      <BackgroundMusicControls audioSrc="/assets/audio/rose-day-theme.mp3" theme="rose" />
      
      <main>
        <HeroSection />
        <LoveMessageSection />
        <RoseMeaningsSection />
        <MemoriesGallerySection />
        <FinalClosingSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
