import SectionReveal from '@/components/animations/SectionReveal';

const TrustForeverSection = () => {
  return (
    <section id="trust-forever" className="py-20 bg-gradient-to-b from-promise-blush/20 to-promise-ivory">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-cursive text-4xl md:text-5xl text-promise-text-dark text-center mb-16">
              Trust & Forever
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Lock & Key */}
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <img
                    src="/assets/generated/promise-lock-key.dim_512x512.png"
                    alt=""
                    className="w-32 h-32 animate-pulse-glow-promise"
                  />
                </div>
                <h3 className="font-romantic text-xl text-promise-text-dark mb-3 font-semibold">
                  Safety
                </h3>
                <p className="font-romantic text-promise-text leading-relaxed">
                  You hold the key to my heart. With you, I am safe, and you are safe with me. Our love is a sanctuary.
                </p>
              </div>
              
              {/* Joined Hands */}
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <img
                    src="/assets/generated/promise-joined-hands.dim_512x512.png"
                    alt=""
                    className="w-32 h-32 animate-pulse-glow-promise"
                  />
                </div>
                <h3 className="font-romantic text-xl text-promise-text-dark mb-3 font-semibold">
                  Faith
                </h3>
                <p className="font-romantic text-promise-text leading-relaxed">
                  Hand in hand, we walk this journey together. My faith in us is unshakeable, my belief in you is absolute.
                </p>
              </div>
              
              {/* Infinity */}
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <img
                    src="/assets/generated/promise-infinity-ornament.dim_512x512.png"
                    alt=""
                    className="w-32 h-32 animate-pulse-glow-promise"
                  />
                </div>
                <h3 className="font-romantic text-xl text-promise-text-dark mb-3 font-semibold">
                  Emotional Strength
                </h3>
                <p className="font-romantic text-promise-text leading-relaxed">
                  Together, we are stronger. Our love gives us the courage to face anything, the strength to overcome everything.
                </p>
              </div>
            </div>
            
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-promise text-center">
              <p className="font-romantic text-xl md:text-2xl text-promise-text-dark leading-relaxed">
                These promises are not just words—they are the pillars of our forever. Built on trust, strengthened by faith, and bound by a love that knows no end.
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default TrustForeverSection;
