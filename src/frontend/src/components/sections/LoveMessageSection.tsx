import Section from '../Layout/Section';
import SectionReveal from '../animations/SectionReveal';
import SectionDivider from '../ornaments/SectionDivider';

const LoveMessageSection = () => {
  return (
    <>
      <SectionDivider />
      <Section id="love-message" className="bg-gradient-to-b from-rose-950 via-rose-900 to-rose-950">
        <SectionReveal>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-cursive text-4xl md:text-5xl lg:text-6xl text-center text-rose-100 mb-12">
              My Dearest Nisha adarsh agrawal soni
            </h2>
            
            <div className="space-y-6 text-rose-100 font-romantic text-lg md:text-xl leading-relaxed">
              <p>
                On this Rose Day, I want you to know that you are not just someone I love — you are the reason love feels so real to me. 🌹
              </p>
              
              <p>
                Just like a rose stands out among all flowers, you stand out in my life above everyone else.
              </p>
              
              <p>
                Your smile feels like morning sunlight, warming my heart in ways words can't fully explain. Every moment with you feels magical, and every thought of you brings peace to my soul. Loving you is effortless, natural, and endless.
              </p>
              
              <p>
                This rose is a symbol of my heart — soft, sincere, and forever yours. No matter where life takes us, my feelings for you will always bloom stronger with time.
              </p>
              
              <p className="text-center text-xl md:text-2xl font-semibold text-rose-200 mt-8">
                You are my today, my tomorrow, and every beautiful dream in between.
              </p>
              
              <p className="text-center text-xl md:text-2xl text-rose-200 mt-6">
                I choose you — today, on Rose Day, and always. ❤️
              </p>
              
              <p className="text-right italic text-rose-300 mt-12">
                Forever yours,
                <br />
                With all my love
              </p>
            </div>
          </div>
        </SectionReveal>
      </Section>
      <SectionDivider />
    </>
  );
};

export default LoveMessageSection;
