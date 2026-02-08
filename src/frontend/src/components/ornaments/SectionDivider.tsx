import { Heart } from 'lucide-react';

const SectionDivider = () => {
  return (
    <div className="relative py-8 bg-gradient-to-r from-rose-950 via-rose-900 to-rose-950">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-rose-700 to-rose-700" />
          <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-rose-700 to-rose-700" />
        </div>
      </div>
    </div>
  );
};

export default SectionDivider;
