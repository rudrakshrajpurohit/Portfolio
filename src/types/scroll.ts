/**
 * Shared mutable scroll state read inside R3F useFrame() loops to avoid
 * triggering React re-renders on every scroll tick.
 */
export interface ScrollTelemetry {
  /** Total page scroll progress in [0, 1] */
  pageProgress: number;
  /** Event horizon dive progress in [0, 1] (mapped from 0%–45% of page scroll) */
  diveProgress: number;
  /** Smoothly interpolated dive velocity for subtle camera/disk stretch feel */
  diveVelocity: number;
  /** White-to-black lens flash intensity in [0, 0.4] */
  flashOpacity: number;
  /** Normalized pointer position in [-1, 1] for gentle desktop parallax */
  pointerX: number;
  pointerY: number;
}

export function createScrollTelemetry(): ScrollTelemetry {
  return {
    pageProgress: 0,
    diveProgress: 0,
    diveVelocity: 0,
    flashOpacity: 0,
    pointerX: 0,
    pointerY: 0,
  };
}
