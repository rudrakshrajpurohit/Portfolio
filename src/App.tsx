import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createScrollTelemetry } from './types/scroll';
import { usePrefersReducedMotion } from './hooks/useMediaCapabilities';
import { BlackHoleCanvas } from './components/blackhole/BlackHoleCanvas';
import { TopBar } from './components/TopBar';
import { ScrollHud } from './components/ScrollHud';
import { InteriorSections } from './components/InteriorSections';
import { PROFILE } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const telemetry = useRef(createScrollTelemetry());
  const lenisRef = useRef<Lenis | null>(null);
  const heroTriggerRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const flashOverlayRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<{ counterEl: HTMLSpanElement | null; barEl: HTMLSpanElement | null } | null>(
    null,
  );
  const reducedMotion = usePrefersReducedMotion();

  const updateHudDom = useCallback((pageProgress: number) => {
    const clamped = Math.max(0, Math.min(1, pageProgress));
    const pct = Math.round(clamped * 100);
    const formatted = `${String(pct).padStart(3, '0')}%`;

    if (hudRef.current?.counterEl && hudRef.current.counterEl.textContent !== formatted) {
      hudRef.current.counterEl.textContent = formatted;
    }
    if (hudRef.current?.barEl) {
      hudRef.current.barEl.style.transform = `scaleX(${clamped.toFixed(4)})`;
    }
  }, []);

  // Desktop mouse-parallax pointer listener
  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -((event.clientY / window.innerHeight) * 2 - 1);
      telemetry.current.pointerX = nx;
      telemetry.current.pointerY = ny;
    };

    const handlePointerLeave = () => {
      telemetry.current.pointerX = 0;
      telemetry.current.pointerY = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  // Lenis + GSAP ScrollTrigger binding
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      lerp: reducedMotion ? 1 : 0.085,
      smoothWheel: !reducedMotion,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTicker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Total page scroll progress (000% – 100%)
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          telemetry.current.pageProgress = self.progress;
          updateHudDom(self.progress);
        },
      });

      // Pinned Hero & Event Horizon Dive
      if (heroTriggerRef.current) {
        ScrollTrigger.create({
          trigger: heroTriggerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            telemetry.current.diveProgress = p;

            // Fade hero text out smoothly during the first half of the dive
            if (heroContentRef.current) {
              const textFade = Math.max(0, 1 - p / 0.48);
              const shiftY = -p * 56;
              heroContentRef.current.style.opacity = textFade.toFixed(3);
              heroContentRef.current.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
              heroContentRef.current.style.pointerEvents = textFade > 0.08 ? 'auto' : 'none';
            }

            // Brief white-to-black lens flash (opacity: 0.4 max) at the event horizon threshold
            if (flashOverlayRef.current) {
              const center = 0.87;
              const width = 0.095;
              const dist = Math.abs(p - center);
              const flash =
                !reducedMotion && dist < width ? Math.pow(1 - dist / width, 2) * 0.4 : 0;
              telemetry.current.flashOpacity = flash;
              flashOverlayRef.current.style.opacity = flash.toFixed(3);
            }
          },
        });
      }

      // Subtle, restrained reveals for interior sections inside the event horizon
      if (!reducedMotion) {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((section) => {
          gsap.fromTo(
            section,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: section,
                start: 'top 86%',
                once: true,
              },
            },
          );
        });
      }
    });

    // Initial HUD sync
    updateHudDom(0);

    return () => {
      ctx.revert();
      gsap.ticker.remove(onTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, updateHudDom]);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: reducedMotion ? 0 : 1.1 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion],
  );

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      {/* Fixed 3D Procedural Black Hole & Interior Particle Field */}
      <BlackHoleCanvas telemetry={telemetry} />

      {/* Event Horizon white-to-black lens flash overlay (capped at opacity 0.4) */}
      <div
        ref={flashOverlayRef}
        className="pointer-events-none fixed inset-0 z-30 bg-white opacity-0 will-change-[opacity]"
        aria-hidden="true"
      />

      {/* Minimal Top Bar */}
      <TopBar onNavigate={handleNavigate} />

      {/* Pinned Hero Section & Event Horizon Dive scroll runway */}
      <section
        id="hero"
        ref={heroTriggerRef}
        className="relative z-10 h-[195vh] w-full"
        aria-label="Hero introduction"
      >
        <div className="sticky top-0 flex h-screen w-full items-end overflow-hidden px-6 pb-16 sm:px-10 sm:pb-20 lg:px-14 lg:pb-24">
          <div ref={heroContentRef} className="max-w-[680px] will-change-[transform,opacity]">
            <h1 className="font-display text-[clamp(2.8rem,5.8vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.03em] text-white">
              {PROFILE.firstName}
              <br />
              {PROFILE.lastName}.
            </h1>
            <p className="mt-6 max-w-[56ch] text-[15px] leading-[1.65] text-[#8A8A8A] sm:text-[16px]">
              {PROFILE.heroSubtext}
            </p>
            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigate('projects')}
                className="group inline-flex items-center gap-3 border border-white/25 bg-[#050505]/75 px-5 py-3 font-mono-hud text-[11px] tracking-[0.2em] text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050505]"
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-white transition-colors group-hover:bg-[#050505]" />
                VIEW WORK
              </button>
              <span className="hidden font-mono-hud text-[10px] tracking-[0.24em] text-[#8A8A8A] sm:inline">
                SCROLL TO DIVE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interior portfolio sections inside the event horizon */}
      <InteriorSections />

      {/* Bottom-right live monospace scroll percentage counter */}
      <ScrollHud ref={hudRef} />
    </div>
  );
}

export default App;
