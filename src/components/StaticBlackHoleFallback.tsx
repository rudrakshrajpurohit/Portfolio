import type { ReactNode } from 'react';

/**
 * Monochrome CSS fallback rendered when WebGL is unavailable or fails,
 * or when rendering fails in the ErrorBoundary.
 */
export function StaticBlackHoleFallback({ children }: { children?: ReactNode }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      aria-hidden="true"
    >
      <div
        className="absolute right-[8%] top-[18%] h-[360px] w-[360px] rounded-full sm:h-[460px] sm:w-[460px]"
        style={{
          background:
            'radial-gradient(circle, #020202 36%, rgba(255,255,255,0.92) 41%, rgba(255,255,255,0.22) 48%, rgba(255,255,255,0.04) 64%, transparent 74%)',
          boxShadow: '0 0 120px rgba(255, 255, 255, 0.14)',
        }}
      />
      <div
        className="absolute right-[-6%] top-[44%] h-[22px] w-[76vw] -rotate-[8deg] rounded-full"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 22%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,0.22) 78%, transparent 100%)',
          filter: 'blur(8px)',
        }}
      />
      {children}
    </div>
  );
}
