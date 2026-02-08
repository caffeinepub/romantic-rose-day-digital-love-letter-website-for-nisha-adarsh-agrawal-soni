import { Card, CardContent } from '@/components/ui/card';
import Section from '../Layout/Section';
import SectionReveal from '../animations/SectionReveal';
import SectionDivider from '../ornaments/SectionDivider';

const roses = [
  {
    name: 'Red Rose',
    image: '/assets/generated/rose-red-icon.dim_512x512.png',
    meaning: 'My deep, passionate love for you, NISHA',
    color: 'rose',
  },
  {
    name: 'Pink Rose',
    image: '/assets/generated/rose-pink-icon.dim_512x512.png',
    meaning: 'My admiration, care, and sweetness for you',
    color: 'pink',
  },
  {
    name: 'White Rose',
    image: '/assets/generated/rose-white-icon.dim_512x512.png',
    meaning: 'The purity and honesty of my feelings',
    color: 'white',
  },
];

const RoseMeaningsSection = () => {
  return (
    <>
      <Section id="rose-meanings" className="bg-gradient-to-b from-rose-950 via-rose-900 to-rose-950">
        <SectionReveal>
          <h2 className="font-cursive text-4xl md:text-5xl lg:text-6xl text-center text-rose-100 mb-6">
            The Language of Roses
          </h2>
          
          <p className="text-center text-rose-200 font-romantic text-xl mb-12">
            Every rose here blooms only for you.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {roses.map((rose, index) => (
              <Card
                key={rose.name}
                className="bg-rose-950/50 border-rose-800/50 backdrop-blur-sm hover:shadow-romantic-lg transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-6 flex justify-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-rose-900/30 to-rose-950/30 p-4 flex items-center justify-center shadow-romantic">
                      <img
                        src={rose.image}
                        alt={rose.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  
                  <h3 className="font-cursive text-2xl md:text-3xl text-rose-100 mb-4">
                    {rose.name}
                  </h3>
                  
                  <p className="font-romantic text-lg text-rose-200 leading-relaxed">
                    {rose.meaning}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </SectionReveal>
      </Section>
      <SectionDivider />
    </>
  );
};

export default RoseMeaningsSection;
