import React, { Suspense, lazy, useState } from 'react';
import { Box } from 'lucide-react';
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
 * Keeps Three.js / WebGL (~950 KB) completely out of the initial page load
 * and Lighthouse TBT window. Renders a crisp architectural 3D slab preview
 * immediately, then mounts the live WebGL canvas on user interaction.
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

  const fallback = (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-paper-100 to-paper-200 dark:from-charcoal-900 dark:to-charcoal-950 text-slate-500 dark:text-slate-400">
      <svg
        viewBox="0 0 240 150"
        className="w-52 h-36 opacity-85"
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
      <button
        type="button"
        onClick={() => setShouldMount3D(true)}
        className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-tech bg-white/95 dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-700 shadow-tech-subtle text-micro font-mono uppercase tracking-wider text-slate-700 dark:text-slate-200 hover:border-accent hover:text-accent transition-colors"
      >
        <Box className="w-3.5 h-3.5 text-accent" />
        <span>{loadingLabel}</span>
      </button>
    </div>
  );

  return (
    <div
      className="w-full aspect-[4/3]"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setShouldMount3D(true);
      }}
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
