import { forwardRef } from 'react';

interface ScrollHudProps {
  className?: string;
}

/**
 * Bottom-right monochrome scroll percentage HUD (000% to 100%).
 * Updated directly via DOM refs from the scroll loop to avoid React re-render jitter.
 */
export const ScrollHud = forwardRef<
  { counterEl: HTMLSpanElement | null; barEl: HTMLSpanElement | null },
  ScrollHudProps
>(function ScrollHud({ className = '' }, ref) {
  const internalRef = {
    counterEl: null as HTMLSpanElement | null,
    barEl: null as HTMLSpanElement | null,
  };

  const assignRefs = () => {
    if (typeof ref === 'function') {
      ref(internalRef);
    } else if (ref) {
      ref.current = internalRef;
    }
  };

  return (
    <div
      className={`pointer-events-none fixed bottom-6 right-6 z-40 flex flex-col items-end sm:bottom-8 sm:right-10 lg:right-14 ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center gap-3">
        <span
          ref={(el) => {
            internalRef.counterEl = el;
            assignRefs();
          }}
          className="font-mono-hud text-[11px] tracking-[0.22em] text-white"
        >
          000%
        </span>
      </div>
      <div className="mt-2 h-px w-20 overflow-hidden bg-white/15">
        <span
          ref={(el) => {
            internalRef.barEl = el;
            assignRefs();
          }}
          className="block h-full w-full origin-left scale-x-0 bg-white/80"
        />
      </div>
    </div>
  );
});
