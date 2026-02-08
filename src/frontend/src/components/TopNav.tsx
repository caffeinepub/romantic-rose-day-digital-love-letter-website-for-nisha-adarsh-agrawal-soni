import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Sparkles } from 'lucide-react';

interface TopNavProps {
  experience: 'rose' | 'promise';
  onSwitchExperience: () => void;
}

const TopNav = ({ experience, onSwitchExperience }: TopNavProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isRose = experience === 'rose';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isRose
            ? 'bg-rose-950/95 backdrop-blur-md shadow-romantic'
            : 'bg-promise-ivory/95 backdrop-blur-md shadow-promise'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isRose ? (
              <>
                <Heart className="w-6 h-6 text-rose-300 fill-rose-300 animate-pulse-glow" />
                <span className="font-cursive text-xl text-rose-100">Rose Day</span>
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6 text-promise-gold animate-pulse-glow-promise" />
                <span className="font-cursive text-xl text-promise-text">Promise Day</span>
              </>
            )}
          </div>
          
          <div className="hidden md:flex items-center gap-2">
            {isRose ? (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('hero')}
                  className="text-rose-100 hover:text-rose-200 hover:bg-rose-900/50"
                >
                  Home
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('love-message')}
                  className="text-rose-100 hover:text-rose-200 hover:bg-rose-900/50"
                >
                  Love Letter
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('rose-meanings')}
                  className="text-rose-100 hover:text-rose-200 hover:bg-rose-900/50"
                >
                  Rose Meanings
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('memories')}
                  className="text-rose-100 hover:text-rose-200 hover:bg-rose-900/50"
                >
                  Memories
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('closing')}
                  className="text-rose-100 hover:text-rose-200 hover:bg-rose-900/50"
                >
                  Forever Yours
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('promise-hero')}
                  className="text-promise-text hover:text-promise-text-dark hover:bg-promise-blush/30"
                >
                  Home
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('from-my-heart')}
                  className="text-promise-text hover:text-promise-text-dark hover:bg-promise-blush/30"
                >
                  From My Heart
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('promise-cards')}
                  className="text-promise-text hover:text-promise-text-dark hover:bg-promise-blush/30"
                >
                  Promises
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('promise-quiz')}
                  className="text-promise-text hover:text-promise-text-dark hover:bg-promise-blush/30"
                >
                  Quiz
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('trust-forever')}
                  className="text-promise-text hover:text-promise-text-dark hover:bg-promise-blush/30"
                >
                  Trust & Forever
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection('looking-ahead')}
                  className="text-promise-text hover:text-promise-text-dark hover:bg-promise-blush/30"
                >
                  Looking Ahead
                </Button>
              </>
            )}
            
            <Button
              variant="outline"
              size="sm"
              onClick={onSwitchExperience}
              className={
                isRose
                  ? 'ml-4 border-rose-700 text-rose-200 hover:bg-rose-900/50 hover:text-rose-100'
                  : 'ml-4 border-promise-gold/50 text-promise-text hover:bg-promise-blush/30 hover:text-promise-text-dark'
              }
            >
              {isRose ? 'Promise Day →' : '← Rose Day'}
            </Button>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={onSwitchExperience}
              className={
                isRose
                  ? 'border-rose-700 text-rose-200 hover:bg-rose-900/50'
                  : 'border-promise-gold/50 text-promise-text hover:bg-promise-blush/30'
              }
            >
              {isRose ? 'Promise →' : '← Rose'}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
