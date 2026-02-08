import { Heart } from 'lucide-react';
import Section from '../Layout/Section';
import SectionReveal from '../animations/SectionReveal';
import GlowOrnament from '../ornaments/GlowOrnament';

const FinalClosingSection = () => {
  return (
    <Section id="closing" className="bg-gradient-to-b from-rose-950 via-rose-900 to-rose-950 min-h-screen flex items-center">
      <SectionReveal>
        <div className="text-center max-w-4xl mx-auto">
          <GlowOrnament className="mx-auto mb-12" size="large" />
          
          <h2 className="font-cursive text-3xl md:text-4xl lg:text-5xl text-rose-100 mb-8 leading-relaxed">
            Nisha adarsh agrawal soni,
          </h2>
          
          <p className="font-romantic text-2xl md:text-3xl lg:text-4xl text-rose-100 leading-relaxed mb-8">
            This Rose Day, I don't just give you a flower —
          </p>
          
          <p className="font-romantic text-2xl md:text-3xl lg:text-4xl text-rose-200 leading-relaxed mb-8">
            I give you my heart, my loyalty, and my forever. 🌹
          </p>
          
          <div className="flex items-center justify-center gap-4 my-12">
            <Heart className="w-10 h-10 text-rose-300 fill-rose-300 animate-pulse-glow" />
            <Heart className="w-8 h-8 text-rose-400 fill-rose-400 animate-pulse-glow animation-delay-200" />
            <Heart className="w-12 h-12 text-rose-300 fill-rose-300 animate-pulse-glow animation-delay-400" />
            <Heart className="w-8 h-8 text-rose-400 fill-rose-400 animate-pulse-glow animation-delay-600" />
            <Heart className="w-10 h-10 text-rose-300 fill-rose-300 animate-pulse-glow animation-delay-800" />
          </div>
          
          <p className="font-romantic text-xl md:text-2xl lg:text-3xl text-rose-100 leading-relaxed italic">
            No matter how many roses bloom in the world,
            <br />
            you will always be the most beautiful one in my life.
          </p>
          
          <div className="mt-16 pt-8 border-t border-rose-800/50">
            <p className="font-cursive text-3xl md:text-4xl text-gold-300">
              Forever Yours ❤️
            </p>
          </div>
        </div>
      </SectionReveal>
    </Section>
  );
};

export default FinalClosingSection;
