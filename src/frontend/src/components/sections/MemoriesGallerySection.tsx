import { Card, CardContent } from '@/components/ui/card';
import Section from '../Layout/Section';
import SectionReveal from '../animations/SectionReveal';
import SectionDivider from '../ornaments/SectionDivider';

const memories = [
  {
    image: '/assets/generated/memory-01.dim_1200x800.png',
    caption: 'Every moment with you is magic.',
  },
  {
    image: '/assets/generated/memory-02.dim_1200x800.png',
    caption: 'With you, even ordinary days turn magical.',
  },
  {
    image: '/assets/generated/memory-03.dim_1200x800.png',
    caption: 'My favorite place is wherever you are.',
  },
  {
    image: '/assets/generated/memory-04.dim_1200x800.png',
    caption: 'You are my forever and always.',
  },
  {
    image: '/assets/generated/memory-05.dim_1200x800.png',
    caption: 'In your eyes, I found my home.',
  },
  {
    image: '/assets/generated/memory-06.dim_1200x800.png',
    caption: 'Every love story is beautiful, but ours is my favorite.',
  },
];

const MemoriesGallerySection = () => {
  return (
    <>
      <Section id="memories" className="bg-gradient-to-b from-rose-950 via-rose-900 to-rose-950">
        <SectionReveal>
          <h2 className="font-cursive text-4xl md:text-5xl lg:text-6xl text-center text-rose-100 mb-6">
            Our Beautiful Moments
          </h2>
          
          <p className="text-center text-rose-200 font-romantic text-xl mb-12">
            Memories that make my heart smile
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {memories.map((memory, index) => (
              <Card
                key={index}
                className="bg-rose-950/50 border-rose-800/50 backdrop-blur-sm overflow-hidden hover:shadow-romantic-lg transition-all duration-300 hover:scale-105 group"
              >
                <CardContent className="p-0">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img
                      src={memory.image}
                      alt={memory.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <p className="font-romantic text-lg text-rose-100 text-center italic leading-relaxed">
                      "{memory.caption}"
                    </p>
                  </div>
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

export default MemoriesGallerySection;
