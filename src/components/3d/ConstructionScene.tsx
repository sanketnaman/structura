import React, { useRef, Suspense, lazy, useEffect, useState } from 'react';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { RotateCcw, Eye } from 'lucide-react';
import { useLocale } from '../../lib/i18n/context';

const ConstructionCanvas = lazy(() =>
  import('./ConstructionCanvas').then((m) => ({ default: m.ConstructionCanvas })),
);

interface ConstructionSceneProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  title?: string;
  className?: string;
  showGrid?: boolean;
}

export const ConstructionScene: React.FC<ConstructionSceneProps> = ({
  children,
  cameraPosition = [7, 5.5, 8],
  title,
  className = '',
  showGrid = true,
}) => {
  const { t } = useLocale();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [isClient, setIsClient] = useState(false);
  const sceneTitle = title ?? t('scene.interactiveModel');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div
      className={`relative w-full h-[360px] sm:h-[420px] md:h-[480px] rounded-tech-lg overflow-hidden bg-gradient-to-b from-paper-100 to-paper-200 dark:from-charcoal-900 dark:to-charcoal-950 border border-paper-300 dark:border-charcoal-750 shadow-tech-card select-none ${className}`}
    >
      {/* 2D HUD Header Overlay */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-white/90 dark:bg-charcoal-900/90 backdrop-blur-xs border border-paper-300 dark:border-charcoal-700 shadow-tech-subtle pointer-events-auto">
          <Eye className="w-3.5 h-3.5 text-accent" />
          <span className="text-micro font-mono uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {sceneTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={handleResetCamera}
          title={t('scene.resetCamera')}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/90 dark:bg-charcoal-900/90 hover:bg-white dark:hover:bg-charcoal-800 backdrop-blur-xs border border-paper-300 dark:border-charcoal-700 shadow-tech-subtle text-micro font-medium text-slate-700 dark:text-slate-300 hover:text-accent transition-colors pointer-events-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t('scene.resetView')}</span>
        </button>
      </div>

      {/* 2D HUD Helper Footer */}
      <div className="absolute bottom-2.5 left-3 right-3 z-10 flex items-center justify-between pointer-events-none text-micro font-mono text-slate-400 dark:text-slate-500">
        <span>{t('scene.orbitHint')}</span>
        <span>{t('scene.zoomHint')}</span>
      </div>

      {/* Canvas Scene (client-only lazy WebGL so SSR keeps 2D HUD and main bundle stays light) */}
      {isClient && (
        <Suspense fallback={null}>
          <ConstructionCanvas
            cameraPosition={cameraPosition}
            showGrid={showGrid}
            controlsRef={controlsRef}
          >
            {children}
          </ConstructionCanvas>
        </Suspense>
      )}
    </div>
  );
};
