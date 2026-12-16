import React, { useEffect, useRef } from 'react';

interface AdSlotProps {
  slotId?: string;
  format?: 'rectangle' | 'leaderboard' | 'horizontal-responsive';
  className?: string;
  label?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const ADSENSE_SCRIPT_ID = 'mixtally-adsense-loader';
const ADSENSE_SCRIPT_SRC = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';

/**
 * Loads the AdSense tag once per page. Resolves even when the script fails so
 * a blocked or offline request can never leave a pending promise or an error.
 */
function loadAdSenseScript(publisherId: string): Promise<void> {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return Promise.resolve();
  }
  if (window.adsbygoogle && document.getElementById(ADSENSE_SCRIPT_ID)) {
    return Promise.resolve();
  }
  if (document.getElementById(ADSENSE_SCRIPT_ID)) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.id = ADSENSE_SCRIPT_ID;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `${ADSENSE_SCRIPT_SRC}?client=${encodeURIComponent(publisherId)}`;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });
}

/**
 * AdSlot Component
 *
 * Complies with Google AdSense Policies:
 * - Renders nothing unless live AdSense is configured via environment variables
 *   (VITE_ENABLE_ADS=true and VITE_ADSENSE_CLIENT_ID=ca-pub-...)
 * - Loads the AdSense tag and pushes the unit on mount once enabled
 * - Stable, reserved height preventing Layout Shifts (CLS) once an ad is live
 * - Clear, non-deceptive boundary distinctly labeled "ADVERTISEMENT"
 * - Does not overlap interactive controls, forms, or 3D viewports
 */
export const AdSlot: React.FC<AdSlotProps> = ({
  slotId,
  format = 'horizontal-responsive',
  className = '',
  label = 'Advertisement',
}) => {
  // Check if live AdSense is enabled via environment variables
  const isAdsEnabled = typeof import.meta !== 'undefined' && import.meta.env?.VITE_ENABLE_ADS === 'true';
  const publisherId = typeof import.meta !== 'undefined' && import.meta.env?.VITE_ADSENSE_CLIENT_ID;

  const pushed = useRef(false);

  useEffect(() => {
    if (!isAdsEnabled || !publisherId || pushed.current) return;
    let cancelled = false;

    loadAdSenseScript(publisherId).then(() => {
      if (cancelled || pushed.current) return;
      pushed.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // AdSense tag unavailable (blocked or offline): leave the slot empty.
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isAdsEnabled, publisherId]);

  // No ad configured: render nothing (no placeholder card, no empty gap)
  if (!isAdsEnabled || !publisherId) {
    return null;
  }

  // Reserved height classes based on standard IAB sizes to eliminate CLS
  const formatClasses = {
    rectangle: 'min-h-[250px] max-w-[300px]',
    leaderboard: 'min-h-[90px] max-w-[728px]',
    'horizontal-responsive': 'min-h-[100px] w-full max-w-4xl',
  }[format];

  return (
    <div
      className={`mx-auto my-8 flex flex-col items-center justify-center p-3 rounded-tech bg-paper-100/60 dark:bg-charcoal-900/60 border border-dashed border-paper-300 dark:border-charcoal-750 transition-colors ${formatClasses} ${className}`}
      aria-label={label}
      role="complementary"
    >
      {/* Policy requirement: Must clearly identify ad space */}
      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2 select-none">
        {label}
      </span>

      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block' }}
        data-ad-client={publisherId}
        data-ad-slot={slotId || '0000000000'}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
};
