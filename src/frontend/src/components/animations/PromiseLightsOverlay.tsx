import { useEffect, useState } from 'react';
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion';

interface Light {
  id: number;
  left: number;
  top: number;
  animationDuration: number;
  animationDelay: number;
  size: number;
}

const PromiseLightsOverlay = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lights, setLights] = useState<Light[]>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Generate random floating lights
    const newLights: Light[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      animationDuration: 8 + Math.random() * 12,
      animationDelay: Math.random() * 4,
      size: 30 + Math.random() * 40,
    }));

    setLights(newLights);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {lights.map((light) => (
        <div
          key={light.id}
          className="absolute animate-float-light"
          style={{
            left: `${light.left}%`,
            top: `${light.top}%`,
            width: `${light.size}px`,
            height: `${light.size}px`,
            animationDuration: `${light.animationDuration}s`,
            animationDelay: `${light.animationDelay}s`,
          }}
        >
          <img
            src="/assets/generated/promise-light-particle.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain opacity-40"
          />
        </div>
      ))}
    </div>
  );
};

export default PromiseLightsOverlay;
