import { useState } from 'react';
import SectionReveal from '@/components/animations/SectionReveal';
import { promiseCards } from '../promiseDayContent';

const PromiseCardsSection = () => {
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());

  const toggleCard = (index: number) => {
    setRevealedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <section id="promise-cards" className="py-20 bg-gradient-to-b from-promise-ivory to-promise-blush/20">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <h2 className="font-cursive text-4xl md:text-5xl text-promise-text-dark text-center mb-16">
            My Promises to You
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {promiseCards.map((card, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onClick={() => toggleCard(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-expanded={revealedCards.has(index)}
              >
                <div className="relative h-64 perspective-1000">
                  <div
                    className={`relative w-full h-full transition-all duration-500 transform-style-3d ${
                      revealedCards.has(index) ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* Front of card */}
                    <div className="absolute inset-0 backface-hidden bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-promise flex items-center justify-center border-2 border-promise-gold/30 hover:border-promise-gold/60 transition-colors">
                      <p className="font-romantic text-xl md:text-2xl text-promise-text-dark text-center leading-relaxed">
                        {card.promise}
                      </p>
                    </div>
                    
                    {/* Back of card */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-promise-gold/20 to-promise-blush/40 backdrop-blur-sm rounded-xl p-8 shadow-promise flex items-center justify-center border-2 border-promise-gold/60">
                      <p className="font-romantic text-lg md:text-xl text-promise-text-dark text-center leading-relaxed italic">
                        {card.deeper}
                      </p>
                    </div>
                  </div>
                </div>
                
                <p className="text-center text-sm text-promise-text mt-3 opacity-70">
                  {revealedCards.has(index) ? 'Tap to close' : 'Tap to reveal'}
                </p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default PromiseCardsSection;
