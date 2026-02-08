import { Heart } from 'lucide-react';
import SectionReveal from '../animations/SectionReveal';
import GlowOrnament from '../ornaments/GlowOrnament';

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(/assets/generated/rose-hero-bg.dim_1920x1080.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-950/70 via-rose-900/60 to-rose-950/80" />
      
      <SectionReveal>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <GlowOrnament className="mx-auto mb-8" />
          
          <h1 className="font-cursive text-5xl md:text-7xl lg:text-8xl text-rose-100 mb-6 leading-tight animate-fade-in">
            Happy Rose Day, My Love,
            <br />
            <span className="text-gold-300">My Wife</span>
            <br />
            <span className="text-rose-200">Nisha adarsh agrawal soni</span>
          </h1>
          
          <div className="flex items-center justify-center gap-3 mb-8">
            <Heart className="w-8 h-8 text-rose-300 fill-rose-300 animate-pulse-glow" />
            <Heart className="w-6 h-6 text-rose-400 fill-rose-400 animate-pulse-glow animation-delay-200" />
            <Heart className="w-8 h-8 text-rose-300 fill-rose-300 animate-pulse-glow animation-delay-400" />
          </div>
          
          <p className="font-romantic text-xl md:text-2xl lg:text-3xl text-rose-100 max-w-3xl mx-auto leading-relaxed italic">
            "Just like a rose, you make my world more beautiful, more meaningful, and full of love."
          </p>
        </div>
      </SectionReveal>
    </section>
  );
};

export default HeroSection;
