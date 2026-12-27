import { Suspense, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import type { ScrollTelemetry } from '../../types/scroll';
import { useIsMobile, usePrefersReducedMotion } from '../../hooks/useMediaCapabilities';
import { SceneErrorBoundary } from '../SceneErrorBoundary';
import { StaticBlackHoleFallback } from '../StaticBlackHoleFallback';
import { BlackHoleScene } from './BlackHoleScene';

interface BlackHoleCanvasProps {
  telemetry: MutableRefObject<ScrollTelemetry>;
}

export function BlackHoleCanvas({ telemetry }: BlackHoleCanvasProps) {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  return (
    <SceneErrorBoundary fallback={<StaticBlackHoleFallback />}>
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[#050505]"
        aria-hidden="true"
      >
        <Canvas
          dpr={isMobile ? [1, 1.15] : [1, 1.5]}
          camera={{ position: [0, 0.12, isMobile ? 13.8 : 11.2], fov: 42, near: 0.1, far: 100 }}
          gl={{
            antialias: !isMobile,
            alpha: false,
            powerPreference: 'high-performance',
            toneMapping: 0, // NoToneMapping for pure crisp monochrome #050505–#FFFFFF
            stencil: false,
          }}
          fallback={<StaticBlackHoleFallback />}
        >
          <color attach="background" args={['#050505']} />
          <Suspense fallback={null}>
            <BlackHoleScene
              telemetry={telemetry}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
            />
          </Suspense>
        </Canvas>

        {/* Subtle optical scanline texture layer echoing monochrome CRT/lens craft */}
        <div className="optical-grain pointer-events-none fixed inset-0 z-[1] opacity-70" />
      </div>
    </SceneErrorBoundary>
  );
}
