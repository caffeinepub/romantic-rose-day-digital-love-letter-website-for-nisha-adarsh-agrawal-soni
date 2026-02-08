import { cn } from '@/lib/utils';

interface GlowOrnamentProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
}

const GlowOrnament = ({ className, size = 'medium' }: GlowOrnamentProps) => {
  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-32 h-32',
  };

  return (
    <div className={cn('relative', sizeClasses[size], className)}>
      <img
        src="/assets/generated/glow-heart.dim_512x512.png"
        alt=""
        className="w-full h-full object-contain animate-pulse-glow"
      />
    </div>
  );
};

export default GlowOrnament;
