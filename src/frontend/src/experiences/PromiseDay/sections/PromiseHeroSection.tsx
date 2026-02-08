import { useEffect, useState } from 'react';

const PromiseHeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="promise-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(/assets/generated/promise-hero-bg.dim_1920x1080.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-promise-ivory/40 via-promise-blush/30 to-promise-ivory/50" />
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Infinity ornament */}
          <div className="mb-8 flex justify-center">
            <img
              src="/assets/generated/promise-infinity-ornament.dim_512x512.png"
              alt=""
              className="w-24 h-24 animate-pulse-glow-promise"
            />
          </div>
          
          <h1 className="font-cursive text-5xl md:text-7xl text-promise-text-dark mb-6">
            Nisha, These Are My Promises to You
          </h1>
          
          <p className="font-romantic text-xl md:text-2xl text-promise-text max-w-2xl mx-auto">
            Not just for today… but for a lifetime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PromiseHeroSection;
