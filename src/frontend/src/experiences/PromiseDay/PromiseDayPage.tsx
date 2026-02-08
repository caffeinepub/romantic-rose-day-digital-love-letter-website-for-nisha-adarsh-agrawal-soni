import BackgroundMusicControls from '@/components/BackgroundMusicControls';
import TopNav from '@/components/TopNav';
import PromiseLightsOverlay from '@/components/animations/PromiseLightsOverlay';
import PromiseHeroSection from './sections/PromiseHeroSection';
import FromMyHeartSection from './sections/FromMyHeartSection';
import PromiseCardsSection from './sections/PromiseCardsSection';
import PromiseQuizSection from './sections/PromiseQuizSection';
import TrustForeverSection from './sections/TrustForeverSection';
import LookingAheadSection from './sections/LookingAheadSection';
import PromiseFooter from './components/PromiseFooter';

interface PromiseDayPageProps {
  onSwitchExperience: () => void;
}

const PromiseDayPage = ({ onSwitchExperience }: PromiseDayPageProps) => {
  return (
    <div className="relative min-h-screen" data-experience="promise">
      <PromiseLightsOverlay />
      <TopNav experience="promise" onSwitchExperience={onSwitchExperience} />
      <BackgroundMusicControls audioSrc="/assets/audio/promise-day-theme.mp3" theme="promise" />
      
      <main>
        <PromiseHeroSection />
        <FromMyHeartSection />
        <PromiseCardsSection />
        <PromiseQuizSection />
        <TrustForeverSection />
        <LookingAheadSection />
      </main>

      <PromiseFooter />
    </div>
  );
};

export default PromiseDayPage;
