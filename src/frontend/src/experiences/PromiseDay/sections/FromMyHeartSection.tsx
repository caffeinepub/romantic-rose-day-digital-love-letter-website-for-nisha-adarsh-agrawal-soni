import SectionReveal from '@/components/animations/SectionReveal';

const FromMyHeartSection = () => {
  return (
    <section id="from-my-heart" className="py-20 bg-promise-ivory">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-cursive text-4xl md:text-5xl text-promise-text-dark text-center mb-12">
              From My Heart
            </h2>
            
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-promise">
              <div className="font-romantic text-lg md:text-xl text-promise-text space-y-6 leading-relaxed">
                <p>
                  Nisha, as I write these words, I want you to know that every promise I make comes from the deepest part of my heart. These aren't just words—they are the foundation of everything I want to build with you.
                </p>
                
                <p>
                  I promise you <strong>trust</strong>—the kind that doesn't waver, the kind that gives you peace. You can count on me, always. In every moment, in every decision, you will find me standing beside you with honesty and integrity.
                </p>
                
                <p>
                  I promise you <strong>loyalty</strong>—unwavering and true. My heart has chosen you, and it will continue to choose you every single day. Through every season, through every challenge, I am yours.
                </p>
                
                <p>
                  I promise you <strong>emotional safety</strong>—a place where you can be vulnerable, where your feelings matter, where you are heard and understood. With me, you will always have a safe harbor for your heart.
                </p>
                
                <p>
                  And most importantly, I promise to <strong>choose you every day</strong>. Not just today, not just when it's easy, but every single day of our lives together. You are my choice, my priority, my forever.
                </p>
                
                <p className="text-center italic text-promise-text-dark pt-4">
                  These promises are my vow to you, Nisha. With all my heart, always.
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default FromMyHeartSection;
