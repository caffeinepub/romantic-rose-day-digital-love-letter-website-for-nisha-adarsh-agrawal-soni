import { useEffect, useState } from 'react';
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion';

interface Petal {
  id: number;
  left: number;
  animationDuration: number;
  animationDelay: number;
  size: number;
  rotation: number;
}

const RosePetalsOverlay = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Generate random petals
    const newPetals: Petal[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: 10 + Math.random() * 15,
      animationDelay: Math.random() * 5,
      size: 20 + Math.random() * 30,
      rotation: Math.random() * 360,
    }));

    setPetals(newPetals);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-float-petal"
          style={{
            left: `${petal.left}%`,
            top: '-10%',
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            animationDuration: `${petal.animationDuration}s`,
            animationDelay: `${petal.animationDelay}s`,
            transform: `rotate(${petal.rotation}deg)`,
          }}
        >
          <img
            src="/assets/generated/rose-petal.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain opacity-60"
          />
        </div>
      ))}
    </div>
  );
};

export default RosePetalsOverlay;
