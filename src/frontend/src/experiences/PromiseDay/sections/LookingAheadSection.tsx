import SectionReveal from '@/components/animations/SectionReveal';
import { Heart } from 'lucide-react';

const LookingAheadSection = () => {
  return (
    <section id="looking-ahead" className="py-20 bg-promise-ivory">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-8 flex justify-center">
              <Heart className="w-16 h-16 text-promise-gold fill-promise-gold animate-pulse-glow-promise" />
            </div>
            
            <h2 className="font-cursive text-4xl md:text-5xl text-promise-text-dark mb-8">
              Looking Ahead
            </h2>
            
            <div className="bg-gradient-to-br from-promise-gold/20 to-promise-blush/40 backdrop-blur-sm rounded-2xl p-10 md:p-14 shadow-promise">
              <p className="font-romantic text-2xl md:text-3xl text-promise-text-dark leading-relaxed mb-8">
                These promises are my way of saying… I choose you forever.
              </p>
              
              <div className="border-t-2 border-promise-gold/30 pt-8">
                <p className="font-romantic text-lg md:text-xl text-promise-text leading-relaxed">
                  Every promise I've made today is a step toward our future together. A future filled with love, laughter, dreams, and endless moments of joy. This is just the beginning, Nisha. The best is yet to come.
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default LookingAheadSection;
