import React, { Suspense, lazy, useEffect, useState } from 'react';
import type { UnitSystem } from '../../types/layout';
import type { LocaleCode } from '../../lib/i18n/config';

const ConstructionScene = lazy(() =>
  import('../3d/ConstructionScene').then((m) => ({ default: m.ConstructionScene })),
);
const ConcreteSlab = lazy(() =>
  import('../3d/ConcreteSlab').then((m) => ({ default: m.ConcreteSlab })),
);

interface LazyHero3DCanvasProps {
  length: number;
  width: number;
  thickness: number;
  unit: UnitSystem;
  labelLocale: LocaleCode;
  loadingLabel: string;
}

/**
 * Defers Three.js / WebGL initialization until browser idle (or user pointer
 * interaction) so initial FCP, LCP, and TBT on mobile are not blocked by
 * downloading and compiling the 3D engine.
 */
export const LazyHero3DCanvas: React.FC<LazyHero3DCanvasProps> = ({
  length,
  width,
  thickness,
  unit,
  labelLocale,
  loadingLabel,
}) => {
  const [shouldMount3D, setShouldMount3D] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let cancelled = false;
    const activate = () => {
      if (!cancelled) setShouldMount3D(true);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(activate, { timeout: 1500 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timer = window.setTimeout(activate, 1200);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const fallback = (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-paper-100 to-paper-200 dark:from-charcoal-900 dark:to-charcoal-950 text-slate-500 dark:text-slate-400">
      <svg
        viewBox="0 0 240 150"
        className="w-48 h-32 opacity-80"
        aria-hidden="true"
      >
        <polygon
          points="120,24 212,68 120,112 28,68"
          className="fill-slate-300/80 dark:fill-charcoal-700 stroke-accent"
          strokeWidth="2"
        />
        <polygon
          points="28,68 120,112 120,130 28,86"
          className="fill-slate-400/70 dark:fill-charcoal-800 stroke-slate-500/60"
          strokeWidth="1.5"
        />
        <polygon
          points="212,68 120,112 120,130 212,86"
          className="fill-slate-500/60 dark:fill-charcoal-850 stroke-slate-500/60"
          strokeWidth="1.5"
        />
      </svg>
      <span className="mt-2 text-micro font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {loadingLabel}
      </span>
    </div>
  );

  return (
    <div
      className="w-full aspect-[4/3]"
      onPointerEnter={() => setShouldMount3D(true)}
      onTouchStart={() => setShouldMount3D(true)}
    >
      {shouldMount3D ? (
        <Suspense fallback={fallback}>
          <ConstructionScene cameraPosition={[7, 5.5, 8]} className="!h-full">
            <ConcreteSlab
              length={length}
              width={width}
              thickness={thickness}
              unit={unit}
              labelLocale={labelLocale}
            />
          </ConstructionScene>
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
};
