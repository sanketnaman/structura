import React, { Suspense, lazy, useState, useEffect, useId } from 'react';
import { Link } from 'react-router-dom';
import { ConstructionScene } from '../../3d/ConstructionScene';

const ConcreteSlab = lazy(() =>
  import('../../3d/ConcreteSlab').then((m) => ({ default: m.ConcreteSlab })),
);
import {
  calculateConcreteSlab,
  calculateConcreteCost,
  roundTo,
} from '../../../lib/calculators/quickCalculations';
import { formatNumber } from '../../../lib/calculators/common/math';
import type { UnitSystem } from '../../../types/layout';
import { useViewToPath } from '../../../lib/routes';
import { localizePath } from '../../../lib/i18n/routing';
import { AdSlot } from '../../common/AdSlot';
import { TechnicalDiagram } from '../../common/TechnicalDiagram';
import { useLocale } from '../../../lib/i18n/context';
import { ConcreteSuiteBar } from './ConcreteSuiteBar';
import {
  Box,
  Truck,
  Copy,
  Check,
  Share2,
  Printer,
  DollarSign,
  Info,
  Sliders,
  ArrowRight,
  ShieldCheck,
  Layers,
  PaintBucket,
  ChevronRight,
  AlertCircle,
  Home,
} from 'lucide-react';

interface ConcreteCalculatorWorkspaceProps {
  unitSystem: UnitSystem;
  onUnitSystemChange: (system: UnitSystem) => void;
}

type PresetType = 'walkway' | 'pad' | 'standard' | 'garage' | 'custom';

export const ConcreteCalculatorWorkspace: React.FC<ConcreteCalculatorWorkspaceProps> = ({
  unitSystem,
  onUnitSystemChange,
}) => {
  const isMetric = unitSystem === 'metric';
  const { t, locale } = useLocale();
  // Metric pages outside English drop US customary wording (yd³ drums, bag
  // yields, inch-based notes) in favour of the localized metric variants.
  const metricWording = isMetric && locale !== 'en';
  // Guide and FAQ content is always metric-first outside English, regardless
  // of the in-page unit toggle.
  const metricNative = locale !== 'en';
  const viewToPath = useViewToPath();

  // Form IDs for accessibility
  const lengthId = useId();
  const widthId = useId();
  const thicknessId = useId();
  const wasteId = useId();
  const priceId = useId();

  // Dimension States (Defaults: 20 ft x 10 ft x 4 in or 6m x 3m x 10cm)
  const [length, setLength] = useState<number>(isMetric ? 6 : 20);
  const [width, setWidth] = useState<number>(isMetric ? 3 : 10);
  const [thickness, setThickness] = useState<number>(isMetric ? 10 : 4);
  const [waste, setWaste] = useState<number>(10);
  const [activePreset, setActivePreset] = useState<PresetType>('standard');

  // Optional Cost Estimation State (User MUST explicitly provide price)
  const [enableCost, setEnableCost] = useState<boolean>(false);
  const [unitPrice, setUnitPrice] = useState<string>(''); // Empty by default, no invented price

  // Feedback Toasts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Restore state from URL query parameters if present
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const l = params.get('l');
      const w = params.get('w');
      const t = params.get('t');
      const wasteParam = params.get('waste');
      const priceParam = params.get('price');

      if (l) setLength(parseFloat(l) || length);
      if (w) setWidth(parseFloat(w) || width);
      if (t) setThickness(parseFloat(t) || thickness);
      if (wasteParam) setWaste(parseInt(wasteParam) || waste);
      if (priceParam) {
        setUnitPrice(priceParam);
        setEnableCost(true);
      }
      if (l || w || t) {
        setActivePreset('custom');
      }
    }
  }, []);

  // Sync unit switch defaults
  const handleUnitToggle = (newUnit: UnitSystem) => {
    onUnitSystemChange(newUnit);
    if (newUnit === 'metric' && !isMetric) {
      setLength(6);
      setWidth(3);
      setThickness(10);
      setActivePreset('standard');
    } else if (newUnit === 'imperial' && isMetric) {
      setLength(20);
      setWidth(10);
      setThickness(4);
      setActivePreset('standard');
    }
  };

  // Apply Presets
  const applyPreset = (preset: PresetType) => {
    setActivePreset(preset);
    if (preset === 'walkway') {
      setLength(isMetric ? 4 : 12);
      setWidth(isMetric ? 3 : 10);
      setThickness(isMetric ? 10 : 4);
    } else if (preset === 'pad') {
      setLength(isMetric ? 3 : 10);
      setWidth(isMetric ? 3 : 10);
      setThickness(isMetric ? 10 : 4);
    } else if (preset === 'standard') {
      setLength(isMetric ? 6 : 20);
      setWidth(isMetric ? 3 : 10);
      setThickness(isMetric ? 10 : 4);
    } else if (preset === 'garage') {
      setLength(isMetric ? 7 : 24);
      setWidth(isMetric ? 6 : 20);
      setThickness(isMetric ? 15 : 6);
    }
  };

  // Handle manual input change (switches preset to 'custom')
  const handleDimensionChange = (setter: (val: number) => void, val: number) => {
    setter(val);
    setActivePreset('custom');
  };

  // Calculations
  const result = calculateConcreteSlab(length, width, thickness, waste, isMetric);

  // Cost calculation
  const parsedPrice = parseFloat(unitPrice) || 0;
  const estimatedCost = enableCost
    ? calculateConcreteCost(
        isMetric ? result.totalVolumeM3 : result.totalCubicYards,
        parsedPrice
      )
    : 0;

  // Copy Estimate to Clipboard
  const handleCopyEstimate = () => {
    const unitText = isMetric ? 'm' : 'ft';
    const thickText = isMetric ? `${formatNumber(thickness, 2, locale)} cm` : `${thickness} in`;
    const primaryVolume = isMetric
      ? `${formatNumber(result.totalVolumeM3, 2, locale)} m³`
      : `${formatNumber(result.totalCubicYards, 2, locale)} yd³`;
    const baseVolume = isMetric
      ? `${formatNumber(result.baseVolumeM3, 2, locale)} m³`
      : `${formatNumber(result.baseVolumeCuFt, 2, locale)} ft³ (${formatNumber(result.baseVolumeYards, 2, locale)} yd³)`;

    const summary = [
      t('concrete.copy.header'),
      t('concrete.copy.separator'),
      t('concrete.copy.dimensions', { l: length, u: unitText, w: width, th: thickText }),
      t('concrete.copy.baseVolume', { v: baseVolume }),
      t('concrete.copy.waste', {
        pct: waste,
        v: isMetric
          ? `${formatNumber(result.wasteVolumeM3, 2, locale)} m³`
          : result.wasteVolumeCuFt + ' ft³',
      }),
      t('concrete.copy.finalQty', {
        v: primaryVolume,
        alt: isMetric
          ? `${formatNumber(result.totalVolumeM3, 2, locale)} m³`
          : `${formatNumber(result.totalCuFt, 2, locale)} ft³`,
      }),
      metricWording
        ? t('concrete.copy.bagsMetric', { b80: result.bags80lb, b60: result.bags60lb })
        : t('concrete.copy.bags', { b80: result.bags80lb, b60: result.bags60lb }),
      metricWording
        ? t('concrete.copy.trucksMetric', { count: result.truckLoads })
        : t('concrete.copy.trucks', { count: result.truckLoads }),
      enableCost && parsedPrice > 0
        ? t('concrete.copy.cost', {
            cost: formatNumber(estimatedCost, 2, locale, 2),
            price: formatNumber(parsedPrice, 2, locale, 2),
            unit: isMetric ? 'm³' : 'yd³',
          })
        : null,
      t('concrete.copy.separator'),
      t('common.copyGenerated', { date: new Date().toLocaleDateString() }),
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard.writeText(summary);
    showToast(t('common.copied'));
  };

  // Share via URL State
  const handleShare = () => {
    const params = new URLSearchParams({
      tool: 'concrete',
      unit: unitSystem,
      l: length.toString(),
      w: width.toString(),
      t: thickness.toString(),
      waste: waste.toString(),
    });
    if (enableCost && parsedPrice > 0) {
      params.set('price', parsedPrice.toString());
    }
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    navigator.clipboard.writeText(shareUrl);
    showToast(t('common.shared'));
  };

  // Print Action
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-12">
      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-tech bg-slate-900 dark:bg-charcoal-950 text-white border border-amber-500/60 shadow-tech-card flex items-center gap-2.5 text-body-sm font-mono animate-in fade-in slide-in-from-bottom-2"
        >
          <Check className="w-4 h-4 text-accent" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <nav aria-label={t('common.breadcrumb')} className="flex items-center gap-2 text-micro font-mono text-slate-500 flex-wrap">
        <Link
          to={viewToPath('overview')}
          className="hover:text-accent flex items-center gap-1"
        >
          <Home className="w-3.5 h-3.5" />
          <span>{t('common.home')}</span>
        </Link>
        <span>/</span>
        <Link
          to={viewToPath('calculators')}
          className="hover:text-accent"
        >
          {t('common.calculators')}
        </Link>
        <span>/</span>
        <Link
          to={localizePath(locale, '/calculators/concrete')}
          className="hover:text-accent"
        >
          {locale === 'es'
            ? 'Concreto'
            : locale === 'pt'
              ? 'Concreto'
              : locale === 'fr'
                ? 'Béton'
                : locale === 'de'
                  ? 'Beton'
                  : 'Concrete'}
        </Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-semibold" aria-current="page">
          {t('nav.concreteSlabCalculator')}
        </span>
      </nav>

      {/* Concrete Suite Switcher */}
      <ConcreteSuiteBar activeSlug="concrete-slab-calculator" />

      {/* 1. TITLE & WORKSPACE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-paper-300 dark:border-charcoal-750 pb-4">
        <div>
          <div className="flex items-center gap-2 text-micro font-mono text-accent uppercase tracking-wider mb-1">
            <span>{t('concrete.eyebrow1')}</span>
            <span aria-hidden="true">·</span>
            <span>{t('concrete.eyebrow2')}</span>
          </div>
          <h1 className="text-display font-bold text-slate-900 dark:text-white tracking-tight">
            {t('nav.concreteSlabCalculator')}
          </h1>
          <p className="text-body-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            {metricWording ? t('concrete.headerBodyMetric') : t('concrete.headerBody')}
          </p>
        </div>

        {/* Unit Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-micro font-mono text-slate-500 uppercase">{t('common.units')}</span>
          <div className="flex p-0.5 rounded-tech bg-paper-200 dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 text-micro font-medium">
            <button
              type="button"
              onClick={() => handleUnitToggle('imperial')}
              className={`px-3 py-1 rounded-tech transition-colors ${
                !isMetric
                  ? 'bg-white dark:bg-charcoal-700 text-slate-900 dark:text-white shadow-tech-subtle font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t('concrete.imperial')}
            </button>
            <button
              type="button"
              onClick={() => handleUnitToggle('metric')}
              className={`px-3 py-1 rounded-tech transition-colors ${
                isMetric
                  ? 'bg-white dark:bg-charcoal-700 text-slate-900 dark:text-white shadow-tech-subtle font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t('concrete.metric')}
            </button>
          </div>
        </div>
      </div>

      {/* 2. SPLIT WORKSPACE: INPUTS & 3D VISUALIZATION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Input Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 shadow-tech-subtle space-y-6">
            <div className="flex items-center justify-between border-b border-paper-200 dark:border-charcoal-800 pb-3">
              <span className="text-heading-sm font-semibold text-slate-900 dark:text-white">
                {t('concrete.slabDimensions')}
              </span>
              <span className="text-micro font-mono text-slate-500">
                {isMetric ? t('concrete.unitsMetric') : t('concrete.unitsImperial')}
              </span>
            </div>

            {/* PRESETS */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-micro text-slate-500 font-mono uppercase">
                  {t('concrete.presetsLabel')}
                </span>
                {activePreset === 'custom' && (
                  <span className="text-micro font-mono text-accent font-semibold">
                    {t('concrete.customActive')}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset('pad')}
                  className={`px-2.5 py-2 rounded-tech text-micro font-medium border transition-colors text-center ${
                    activePreset === 'pad'
                      ? 'bg-accent text-white border-accent font-semibold shadow-tech-subtle'
                      : 'bg-paper-100 dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border-paper-300 dark:border-charcoal-750 hover:bg-paper-200 dark:hover:bg-charcoal-800'
                  }`}
                >
                  {isMetric ? t('concrete.presetPadMetric') : t('concrete.presetPadImperial')}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('walkway')}
                  className={`px-2.5 py-2 rounded-tech text-micro font-medium border transition-colors text-center ${
                    activePreset === 'walkway'
                      ? 'bg-accent text-white border-accent font-semibold shadow-tech-subtle'
                      : 'bg-paper-100 dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border-paper-300 dark:border-charcoal-750 hover:bg-paper-200 dark:hover:bg-charcoal-800'
                  }`}
                >
                  {isMetric ? t('concrete.presetWalkwayMetric') : t('concrete.presetWalkwayImperial')}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('standard')}
                  className={`px-2.5 py-2 rounded-tech text-micro font-medium border transition-colors text-center ${
                    activePreset === 'standard'
                      ? 'bg-accent text-white border-accent font-semibold shadow-tech-subtle'
                      : 'bg-paper-100 dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border-paper-300 dark:border-charcoal-750 hover:bg-paper-200 dark:hover:bg-charcoal-800'
                  }`}
                >
                  {isMetric ? t('concrete.presetStandardMetric') : t('concrete.presetStandardImperial')}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('garage')}
                  className={`px-2.5 py-2 rounded-tech text-micro font-medium border transition-colors text-center ${
                    activePreset === 'garage'
                      ? 'bg-accent text-white border-accent font-semibold shadow-tech-subtle'
                      : 'bg-paper-100 dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border-paper-300 dark:border-charcoal-750 hover:bg-paper-200 dark:hover:bg-charcoal-800'
                  }`}
                >
                  {isMetric ? t('concrete.presetGarageMetric') : t('concrete.presetGarageImperial')}
                </button>
              </div>
            </div>

            {/* 1. LENGTH INPUT */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor={lengthId} className="text-body-sm font-medium text-slate-800 dark:text-slate-200">
                  {t('concrete.length')}
                </label>
                <span className="text-caption font-mono font-semibold text-accent">
                  {length} {isMetric ? 'm' : 'ft'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  aria-label={t('concrete.lengthSliderAria')}
                  min={isMetric ? 1 : 4}
                  max={isMetric ? 25 : 80}
                  step={isMetric ? 0.5 : 1}
                  value={length}
                  onChange={(e) => handleDimensionChange(setLength, parseFloat(e.target.value) || 1)}
                  className="flex-1 accent-accent cursor-pointer tech-focus"
                />
                <div className="relative w-28 shrink-0">
                  <input
                    id={lengthId}
                    type="number"
                    min={0.5}
                    max={500}
                    step="any"
                    value={length}
                    onChange={(e) => handleDimensionChange(setLength, Math.max(0.5, parseFloat(e.target.value) || 0))}
                    className="w-full px-2.5 py-1.5 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-700 text-slate-900 dark:text-white font-mono tabular-nums text-body-sm text-right pr-8 tech-focus"
                  />
                  <span className="absolute right-2.5 top-2 text-micro font-mono text-slate-400 pointer-events-none">
                    {isMetric ? 'm' : 'ft'}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. WIDTH INPUT */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor={widthId} className="text-body-sm font-medium text-slate-800 dark:text-slate-200">
                  {t('concrete.width')}
                </label>
                <span className="text-caption font-mono font-semibold text-accent">
                  {width} {isMetric ? 'm' : 'ft'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  aria-label={t('concrete.widthSliderAria')}
                  min={isMetric ? 1 : 3}
                  max={isMetric ? 15 : 50}
                  step={isMetric ? 0.5 : 1}
                  value={width}
                  onChange={(e) => handleDimensionChange(setWidth, parseFloat(e.target.value) || 1)}
                  className="flex-1 accent-accent cursor-pointer tech-focus"
                />
                <div className="relative w-28 shrink-0">
                  <input
                    id={widthId}
                    type="number"
                    min={0.5}
                    max={300}
                    step="any"
                    value={width}
                    onChange={(e) => handleDimensionChange(setWidth, Math.max(0.5, parseFloat(e.target.value) || 0))}
                    className="w-full px-2.5 py-1.5 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-700 text-slate-900 dark:text-white font-mono tabular-nums text-body-sm text-right pr-8 tech-focus"
                  />
                  <span className="absolute right-2.5 top-2 text-micro font-mono text-slate-400 pointer-events-none">
                    {isMetric ? 'm' : 'ft'}
                  </span>
                </div>
              </div>
            </div>

            {/* 3. THICKNESS INPUT */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <label htmlFor={thicknessId} className="text-body-sm font-medium text-slate-800 dark:text-slate-200">
                    {t('concrete.thickness')}
                  </label>
                  <span className="text-micro text-slate-500 block">
                    {thickness <= 4
                      ? t('concrete.thickHintSidewalk')
                      : thickness <= 6
                        ? t('concrete.thickHintDriveway')
                        : t('concrete.thickHintCommercial')}
                  </span>
                </div>
                <span className="text-caption font-mono font-semibold text-accent">
                  {thickness} {isMetric ? 'cm' : 'in'}
                </span>
              </div>

              {/* Fast thickness shortcut buttons */}
              <div className="flex gap-2">
                {isMetric ? (
                  [8, 10, 15, 20].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleDimensionChange(setThickness, t)}
                      className={`flex-1 py-1.5 rounded-tech text-micro font-mono font-medium border transition-colors ${
                        thickness === t
                          ? 'bg-accent text-white border-accent font-semibold'
                          : 'bg-paper-100 dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border-paper-300 dark:border-charcoal-750 hover:bg-paper-200 dark:hover:bg-charcoal-800'
                      }`}
                    >
                      {t} cm
                    </button>
                  ))
                ) : (
                  [3.5, 4, 6, 8].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleDimensionChange(setThickness, t)}
                      className={`flex-1 py-1.5 rounded-tech text-micro font-mono font-medium border transition-colors ${
                        thickness === t
                          ? 'bg-accent text-white border-accent font-semibold'
                          : 'bg-paper-100 dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border-paper-300 dark:border-charcoal-750 hover:bg-paper-200 dark:hover:bg-charcoal-800'
                      }`}
                    >
                      {t}"
                    </button>
                  ))
                )}
              </div>

              <div className="flex items-center gap-3 pt-1">
                <input
                  type="range"
                  aria-label={t('concrete.thicknessSliderAria')}
                  min={isMetric ? 5 : 2}
                  max={isMetric ? 40 : 16}
                  step={isMetric ? 1 : 0.5}
                  value={thickness}
                  onChange={(e) => handleDimensionChange(setThickness, parseFloat(e.target.value) || 2)}
                  className="flex-1 accent-accent cursor-pointer tech-focus"
                />
                <div className="relative w-28 shrink-0">
                  <input
                    id={thicknessId}
                    type="number"
                    min={0.5}
                    max={60}
                    step="any"
                    value={thickness}
                    onChange={(e) => handleDimensionChange(setThickness, Math.max(0.25, parseFloat(e.target.value) || 0))}
                    className="w-full px-2.5 py-1.5 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-700 text-slate-900 dark:text-white font-mono tabular-nums text-body-sm text-right pr-8 tech-focus"
                  />
                  <span className="absolute right-2.5 top-2 text-micro font-mono text-slate-400 pointer-events-none">
                    {isMetric ? 'cm' : 'in'}
                  </span>
                </div>
              </div>
            </div>

            {/* 4. WASTE / OVER-ORDER ALLOWANCE */}
            <div className="space-y-2 pt-2 border-t border-paper-200 dark:border-charcoal-800">
              <div className="flex items-center justify-between">
                <div>
                  <label htmlFor={wasteId} className="text-body-sm font-medium text-slate-800 dark:text-slate-200">
                    {t('concrete.wasteLabel')}
                  </label>
                  <span className="text-micro text-slate-500 block">
                    {t('concrete.wasteHint')}
                  </span>
                </div>
                <span className="text-caption font-mono font-semibold text-accent">
                  {waste}%
                </span>
              </div>
              <input
                id={wasteId}
                type="range"
                aria-label={t('concrete.wasteSliderAria')}
                min={0}
                max={25}
                step={1}
                value={waste}
                onChange={(e) => setWaste(parseInt(e.target.value) || 0)}
                className="w-full accent-accent cursor-pointer tech-focus"
              />
              <div className="flex justify-between text-micro text-slate-400 font-mono">
                <span>{t('concrete.wasteScale0')}</span>
                <span>{t('concrete.wasteScale10')}</span>
                <span>{t('concrete.wasteScale20')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 3D Visualization (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-caption text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {t('concrete.liveSlab')}
            </span>
            <span className="text-micro font-mono text-slate-500">
              {t('concrete.dimensionsMeta', {
                l: length,
                w: width,
                unit: isMetric ? 'm' : 'ft',
                th: thickness,
                thickUnit: isMetric ? 'cm' : 'in',
              })}
            </span>
          </div>

          {/* 3D Scene Viewport */}
          <div
            role="region"
            aria-label={t('concrete.regionAria')}
            className="w-full"
          >
            <ConstructionScene
              title={t('concrete.sceneTitle')}
              className="w-full h-[380px] sm:h-[440px] lg:h-[480px]"
              cameraPosition={[6.8, 5.2, 7.8]}
            >
              <Suspense fallback={null}>
                <ConcreteSlab
                  length={length}
                  width={width}
                  thickness={thickness}
                  unit={unitSystem}
                  showSubgrade
                  labelLocale={locale}
                />
              </Suspense>
            </ConstructionScene>
          </div>

          {/* Screen-reader accessible dimension summary */}
          <div className="sr-only" aria-live="polite">
            {t('concrete.srSummary', {
              length,
              lenUnit: isMetric ? t('concrete.unitMeters') : t('concrete.unitFeet'),
              width,
              widUnit: isMetric ? t('concrete.unitMeters') : t('concrete.unitFeet'),
              thickness,
              thickUnit: isMetric ? t('concrete.unitCentimeters') : t('concrete.unitInches'),
              volume: isMetric
                ? `${formatNumber(result.totalVolumeM3, 2, locale)} ${t('volumeUnit.m3')}`
                : `${formatNumber(result.totalCubicYards, 2, locale)} ${t('volumeUnit.yd3')}`,
            })}
          </div>

          <div className="p-3 rounded-tech bg-paper-200/60 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-800 text-micro text-slate-500 flex items-center justify-between">
            <span>{t('concrete.rotateHint')}</span>
            <span className="font-mono text-accent">{t('concrete.autoUpdate')}</span>
          </div>
        </div>
      </div>

      {/* 3. COMPLETE RESULTS SECTION */}
      <section aria-live="polite" className="space-y-6 pt-6 border-t border-paper-300 dark:border-charcoal-750">
        <div className="flex items-baseline justify-between border-b border-paper-200 dark:border-charcoal-800 pb-3">
          <div>
            <h2 className="text-heading-lg font-bold text-slate-900 dark:text-white">
              {t('concrete.resultsTitle')}
            </h2>
            <p className="text-caption text-slate-600 dark:text-slate-400">
              {t('concrete.resultsSubtitle')}
            </p>
          </div>
          <span className="text-micro font-mono text-slate-500">
            {t('concrete.astmLabel')}
          </span>
        </div>

        {/* Primary Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Primary Result - Concrete Required */}
          <div className="p-6 rounded-tech-lg bg-charcoal-900 text-white border-2 border-accent shadow-tech-elevated flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-micro font-mono uppercase tracking-wider text-accent font-bold">
                  {t('concrete.requiredLabel')}
                </span>
                <span className="text-micro font-mono px-2 py-0.5 rounded bg-accent/20 text-accent font-semibold">
                  {t('concrete.primaryTakeoff')}
                </span>
              </div>
              <div className="text-display-lg font-bold text-white font-mono tabular-nums tracking-tight my-3">
                {isMetric ? `${formatNumber(result.totalVolumeM3, 2, locale)} m³` : `${formatNumber(result.totalCubicYards, 2, locale)} yd³`}
              </div>
              <div className="space-y-1.5 pt-3 border-t border-charcoal-800 text-caption font-mono">
                <div className="flex justify-between text-slate-300">
                  <span>{t('concrete.baseVolumeLabel')}</span>
                  <span className="text-white font-semibold">{isMetric ? `${formatNumber(result.baseVolumeM3, 2, locale)} m³` : `${formatNumber(result.baseVolumeYards, 2, locale)} yd³`}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>{t('concrete.planningAllowance')}</span>
                  <span className="text-accent font-semibold">{waste}% (+{isMetric ? `${formatNumber(result.wasteVolumeM3, 2, locale)} m³` : `${formatNumber(result.wasteVolumeYards, 2, locale)} yd³`})</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>{t('concrete.orderingQuantity')}</span>
                  <span className="text-white font-bold">{isMetric ? `${formatNumber(result.totalVolumeM3, 2, locale)} m³` : `${formatNumber(result.totalCubicYards, 2, locale)} yd³`}</span>
                </div>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-charcoal-800 flex items-center justify-between text-caption font-mono">
              <span className="text-slate-400">{t('concrete.readyMixDeliveries')}</span>
              <span className="font-semibold text-accent">
                {metricWording
                  ? t('concrete.trucksMetric', { count: result.truckLoads })
                  : t('concrete.trucks', { count: result.truckLoads })}
              </span>
            </div>
          </div>

          {/* Card 2: Base Volume vs Allowance */}
          <div className="p-6 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 shadow-tech-subtle flex flex-col justify-between">
            <div>
              <span className="text-micro font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('concrete.baseGeoVolume')}
              </span>
              <div className="text-display font-bold text-slate-800 dark:text-slate-200 font-mono tabular-nums tracking-tight mt-2">
                {isMetric
                  ? `${formatNumber(result.baseVolumeM3, 2, locale)} m³`
                  : `${formatNumber(result.baseVolumeCuFt, 2, locale)} ft³`}
              </div>
              <div className="text-heading-sm text-slate-500 font-mono tabular-nums mt-1">
                {isMetric
                  ? metricWording
                    ? t('concrete.baseNetMetric', { v: result.baseVolumeM3 })
                    : `${formatNumber(result.baseVolumeYards, 2, locale)} yd³`
                  : t('concrete.yardsNet', { v: result.baseVolumeYards })}
              </div>
              <p className="text-caption text-slate-600 dark:text-slate-400 mt-2">
                {t('concrete.baseGeoBody')}
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-paper-200 dark:border-charcoal-800 flex items-center justify-between text-caption font-mono">
              <span className="text-slate-500">{t('concrete.overOrderAllowance', { pct: waste })}</span>
              <span className="font-semibold text-accent">
                +{isMetric ? `${formatNumber(result.wasteVolumeM3, 2, locale)} m³` : `${formatNumber(result.wasteVolumeCuFt, 2, locale)} ft³ (${formatNumber(result.wasteVolumeYards, 2, locale)} yd³)`}
              </span>
            </div>
          </div>

          {/* Card 3: Bagged Pre-Mix Alternative */}
          <div className="p-6 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 shadow-tech-subtle flex flex-col justify-between">
            <div>
              <span className="text-micro font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('concrete.preMixTitle')}
              </span>
              <div className="text-display font-bold text-slate-800 dark:text-slate-200 font-mono tabular-nums tracking-tight mt-2">
                {result.bags80lb}{' '}
                <span className="text-heading-sm font-normal text-slate-500">
                  {metricWording ? t('concrete.bags80Metric') : t('concrete.bags80')}
                </span>
              </div>
              <div className="text-heading-sm text-slate-500 font-mono tabular-nums mt-1">
                {metricWording
                  ? t('concrete.orBags60Metric', { count: result.bags60lb })
                  : t('concrete.orBags60', { count: result.bags60lb })}
              </div>
              <p className="text-caption text-slate-600 dark:text-slate-400 mt-2">
                {t('concrete.preMixBody')}
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-paper-200 dark:border-charcoal-800 flex items-center justify-between text-caption font-mono">
              <span className="text-slate-500">{t('concrete.yieldFactors')}</span>
              <span className="text-slate-600 dark:text-slate-400 text-micro">
                {metricWording ? t('concrete.yieldFactorsValueMetric') : t('concrete.yieldFactorsValue')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Workflow Diagram */}
      <TechnicalDiagram type="concrete" metricWording={metricWording} />

      {/* 4. CALCULATION BREAKDOWN & STEP-BY-STEP PROOF */}
      <section className="p-6 sm:p-8 rounded-tech-lg bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750 space-y-6">
        <div className="flex items-center gap-2 border-b border-paper-200 dark:border-charcoal-800 pb-3">
          <Info className="w-4 h-4 text-accent" />
          <h3 className="text-heading-sm font-semibold text-slate-900 dark:text-white">
            {t('concrete.breakdownTitle')}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-caption">
          {/* Step 1: Unit Conversion */}
          <div className="p-4 rounded-tech bg-white dark:bg-charcoal-950 border border-paper-300 dark:border-charcoal-800 space-y-2">
            <span className="text-micro font-mono uppercase text-accent font-bold">
              {t('concrete.step1Title')}
            </span>
            <div className="font-mono text-body-sm text-slate-900 dark:text-white font-semibold">
              {isMetric
                ? `${formatNumber(thickness, 2, locale)} cm ÷ 100 = ${formatNumber(result.thicknessInMeters, 3, locale)} m`
                : `${formatNumber(thickness, 2, locale)} in ÷ 12 = ${formatNumber(result.thicknessInFeet, 3, locale)} ft`}
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-micro leading-relaxed">
              {t('concrete.step1Note')}
            </p>
          </div>

          {/* Step 2: Base Geometric Volume */}
          <div className="p-4 rounded-tech bg-white dark:bg-charcoal-950 border border-paper-300 dark:border-charcoal-800 space-y-2">
            <span className="text-micro font-mono uppercase text-accent font-bold">
              {t('concrete.step2Title')}
            </span>
            <div className="font-mono text-body-sm text-slate-900 dark:text-white font-semibold">
              {isMetric
                ? `${formatNumber(length, 2, locale)} × ${formatNumber(width, 2, locale)} × ${formatNumber(result.thicknessInMeters, 3, locale)} = ${formatNumber(result.baseVolumeM3, 2, locale)} m³`
                : `${formatNumber(length, 2, locale)} × ${formatNumber(width, 2, locale)} × ${formatNumber(result.thicknessInFeet, 3, locale)} = ${formatNumber(result.baseVolumeCuFt, 2, locale)} ft³`}
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-micro leading-relaxed">
              {isMetric
                ? t('concrete.step2NoteMetric', {
                    v: result.baseVolumeM3,
                    y: result.baseVolumeYards,
                  })
                : t('concrete.step2NoteImperial', {
                    v: result.baseVolumeCuFt,
                    y: result.baseVolumeYards,
                  })}
            </p>
          </div>

          {/* Step 3: Allowance Addition */}
          <div className="p-4 rounded-tech bg-white dark:bg-charcoal-950 border border-paper-300 dark:border-charcoal-800 space-y-2">
            <span className="text-micro font-mono uppercase text-accent font-bold">
              {t('concrete.step3Title', { pct: waste })}
            </span>
            <div className="font-mono text-body-sm text-slate-900 dark:text-white font-semibold">
              {isMetric
                ? `${formatNumber(result.baseVolumeM3, 2, locale)} × ${formatNumber(1 + waste / 100, 2, locale, 2)} = ${formatNumber(result.totalVolumeM3, 2, locale)} m³`
                : `${formatNumber(result.baseVolumeCuFt, 2, locale)} × ${formatNumber(1 + waste / 100, 2, locale, 2)} = ${formatNumber(result.totalCuFt, 2, locale)} ft³`}
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-micro leading-relaxed">
              {isMetric
                ? t('concrete.step3NoteMetric', { v: result.totalVolumeM3 })
                : t('concrete.step3NoteImperial', {
                    v: result.totalCuFt,
                    y: result.totalCubicYards,
                  })}
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-paper-200 dark:border-charcoal-800 flex items-start gap-2.5 text-micro text-slate-600 dark:text-slate-400 leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
          <span>
            <strong>{t('concrete.fieldNoteLead')}</strong> {t('concrete.fieldNoteBody')}
          </span>
        </div>
      </section>

      {/* 5. OPTIONAL MATERIAL COST ESTIMATE SECTION */}
      <section className="p-6 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 shadow-tech-subtle space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-paper-200 dark:border-charcoal-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-accent" />
              <h3 className="text-heading-sm font-semibold text-slate-900 dark:text-white">
                {t('concrete.costTitle')}
              </h3>
            </div>
            <p className="text-caption text-slate-600 dark:text-slate-400">
              {t('concrete.costSubtitle')}
            </p>
          </div>

          <label className="flex items-center gap-2 cursor-pointer text-body-sm font-medium text-slate-800 dark:text-slate-200 select-none">
            <input
              type="checkbox"
              checked={enableCost}
              onChange={(e) => setEnableCost(e.target.checked)}
              className="rounded accent-accent w-4 h-4 cursor-pointer"
            />
            <span>{t('concrete.enableCost')}</span>
          </label>
        </div>

        {enableCost ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Price Input */}
            <div className="space-y-1.5">
              <label htmlFor={priceId} className="text-caption font-medium text-slate-700 dark:text-slate-300 block">
                {t('concrete.priceLabel', { unit: isMetric ? '$ / m³' : '$ / yd³' })}
              </label>
              <div className="relative max-w-xs">
                <span className="absolute left-3 top-2.5 text-caption font-mono text-slate-400 pointer-events-none">
                  $
                </span>
                <input
                  id={priceId}
                  type="number"
                  min={0}
                  step={5}
                  placeholder={
                    isMetric
                      ? t('concrete.pricePlaceholderMetric')
                      : t('concrete.pricePlaceholderImperial')
                  }
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(e.target.value)}
                  className="w-full pl-8 pr-16 py-2 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-700 text-slate-900 dark:text-white font-mono tabular-nums text-body-sm tech-focus"
                />
                <span className="absolute right-3 top-2.5 text-micro font-mono text-slate-400 pointer-events-none">
                  {isMetric ? '/ m³' : '/ yd³'}
                </span>
              </div>
              <span className="text-micro text-slate-500 block">
                {t('concrete.priceHint')}
              </span>
            </div>

            {/* Estimated Total */}
            <div className="p-4 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750 flex flex-col justify-between">
              <div>
                <span className="text-micro font-mono uppercase text-slate-500">
                  {t('concrete.estCostLabel')}
                </span>
                <div className="text-display font-bold font-mono text-slate-900 dark:text-white tabular-nums mt-1">
                  ${formatNumber(estimatedCost, 2, locale, 2)}
                </div>
              </div>
              <span className="text-micro text-slate-500 mt-2">
                {t('concrete.estCostNote')}
              </span>
            </div>
          </div>
        ) : (
          <p className="text-caption text-slate-500 dark:text-slate-400 italic">
            {t('concrete.costDisabledNote')}
          </p>
        )}
      </section>

      {/* 6. LIGHTWEIGHT UTILITY ACTIONS: COPY / SHARE / PRINT */}
      <section className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-tech-lg bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750 no-print">
        <div className="text-caption font-medium text-slate-700 dark:text-slate-300">
          {t('concrete.saveExport')}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEstimate}
            className="px-4 py-2 rounded-tech text-body-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-charcoal-800 hover:bg-paper-200 dark:hover:bg-charcoal-750 border border-paper-300 dark:border-charcoal-700 transition-colors flex items-center gap-1.5 shadow-tech-subtle"
          >
            <Copy className="w-3.5 h-3.5 text-accent" />
            <span>{t('common.copyEstimate')}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="px-4 py-2 rounded-tech text-body-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-charcoal-800 hover:bg-paper-200 dark:hover:bg-charcoal-750 border border-paper-300 dark:border-charcoal-700 transition-colors flex items-center gap-1.5 shadow-tech-subtle"
          >
            <Share2 className="w-3.5 h-3.5 text-accent" />
            <span>{t('common.shareProject')}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="px-4 py-2 rounded-tech text-body-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-charcoal-800 hover:bg-paper-200 dark:hover:bg-charcoal-750 border border-paper-300 dark:border-charcoal-700 transition-colors flex items-center gap-1.5 shadow-tech-subtle"
          >
            <Printer className="w-3.5 h-3.5 text-accent" />
            <span>{t('common.printSheet')}</span>
          </button>
        </div>
      </section>

      {/* Non-intrusive AdSlot */}
      <AdSlot slotId="concrete-calc-mid-ad" />

      {/* 7. STRUCTURED SEO CONTENT SPECIFICATION */}
      <article className="space-y-10 pt-8 border-t border-paper-300 dark:border-charcoal-750 text-slate-700 dark:text-slate-300">
        <header className="space-y-3">
          <h2 className="text-display font-bold text-slate-900 dark:text-white tracking-tight">
            {t('concrete.guide.title')}
          </h2>
          <p className="text-body text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
            {t('concrete.guide.intro')}
          </p>
        </header>

        {/* Section 1: How to Calculate */}
        <section className="space-y-3">
          <h2 className="text-heading-lg font-bold text-slate-900 dark:text-white">
            {t('concrete.guide.howTitle')}
          </h2>
          <p
            className="text-body-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t('concrete.guide.unitsPara') }}
          />
          <ol className="list-decimal list-inside space-y-1.5 text-body-sm pl-2">
            <li dangerouslySetInnerHTML={{ __html: t('concrete.guide.step1') }} />
            <li dangerouslySetInnerHTML={{ __html: t('concrete.guide.step2') }} />
            <li dangerouslySetInnerHTML={{ __html: t('concrete.guide.step3') }} />
            <li dangerouslySetInnerHTML={{ __html: t('concrete.guide.step4') }} />
            <li dangerouslySetInnerHTML={{ __html: t('concrete.guide.step5') }} />
            <li dangerouslySetInnerHTML={{ __html: t('concrete.guide.step6') }} />
          </ol>
        </section>

        {/* Section 2: Concrete Volume Formula */}
        <section className="space-y-4">
          <h2 className="text-heading-lg font-bold text-slate-900 dark:text-white">
            {t('concrete.guide.formulaTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metricNative && (
              <div className="p-4 rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 space-y-2">
                <span className="text-micro font-mono uppercase text-accent font-bold">
                  {t('concrete.guide.formulaMetricLabel')}
                </span>
                <div className="p-3 rounded bg-paper-100 dark:bg-charcoal-950 font-mono text-body-sm text-slate-900 dark:text-white">
                  {t('concrete.guide.formulaMetric')}
                </div>
              </div>
            )}
            <div className="p-4 rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 space-y-2">
              <span className="text-micro font-mono uppercase text-accent font-bold">
                {t('concrete.guide.formulaImperialLabel')}
              </span>
              <div className="p-3 rounded bg-paper-100 dark:bg-charcoal-950 font-mono text-body-sm text-slate-900 dark:text-white">
                {t('concrete.guide.formulaImperial')}
              </div>
            </div>
            {!metricNative && (
              <div className="p-4 rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 space-y-2">
                <span className="text-micro font-mono uppercase text-accent font-bold">
                  {t('concrete.guide.formulaMetricLabel')}
                </span>
                <div className="p-3 rounded bg-paper-100 dark:bg-charcoal-950 font-mono text-body-sm text-slate-900 dark:text-white">
                  {t('concrete.guide.formulaMetric')}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Worked Example */}
        <section className="space-y-3">
          <h2 className="text-heading-lg font-bold text-slate-900 dark:text-white">
            {t('concrete.guide.exampleTitle')}
          </h2>
          <div className="p-5 rounded-tech-lg bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750 space-y-3">
            <p
              className="text-body-sm leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: metricNative
                  ? t('concrete.guide.exampleIntroMetric')
                  : t('concrete.guide.exampleIntro'),
              }}
            />
            <div className="font-mono text-body-sm p-4 rounded bg-white dark:bg-charcoal-950 border border-paper-300 dark:border-charcoal-800 space-y-1">
              <div>
                {metricNative
                  ? t('concrete.guide.exampleStep1Metric')
                  : t('concrete.guide.exampleStep1')}
              </div>
              <div>
                {metricNative
                  ? t('concrete.guide.exampleStep2Metric')
                  : t('concrete.guide.exampleStep2')}
              </div>
              <div>
                {metricNative
                  ? t('concrete.guide.exampleStep3Metric')
                  : t('concrete.guide.exampleStep3')}
              </div>
              <div>
                {metricNative
                  ? t('concrete.guide.exampleStep4Metric')
                  : t('concrete.guide.exampleStep4')}
              </div>
            </div>
            <p className="text-micro text-slate-500">
              {metricNative
                ? t('concrete.guide.exampleNoteMetric')
                : t('concrete.guide.exampleNote')}
            </p>
          </div>
        </section>

        {/* Section 4: How Much Extra Concrete Should I Order? */}
        <section className="space-y-3">
          <h2 className="text-heading-lg font-bold text-slate-900 dark:text-white">
            {t('concrete.guide.extraTitle')}
          </h2>
          <p className="text-body-sm leading-relaxed">{t('concrete.guide.extraIntro')}</p>
          <ul className="list-disc list-inside space-y-1.5 text-body-sm pl-2">
            <li dangerouslySetInnerHTML={{ __html: t('concrete.guide.extraLi1') }} />
            <li dangerouslySetInnerHTML={{ __html: t('concrete.guide.extraLi2') }} />
            <li dangerouslySetInnerHTML={{ __html: t('concrete.guide.extraLi3') }} />
          </ul>
        </section>

        {/* Section 5: Important Considerations */}
        <section className="space-y-3">
          <h2 className="text-heading-lg font-bold text-slate-900 dark:text-white">
            {t('concrete.guide.considerationsTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-body-sm">
            <div className="p-4 rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 space-y-1.5">
              <h4 className="font-semibold text-slate-900 dark:text-white">
                {t('concrete.guide.surchargeTitle')}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-caption leading-relaxed">
                {t('concrete.guide.surchargeBody')}
              </p>
            </div>
            <div className="p-4 rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 space-y-1.5">
              <h4 className="font-semibold text-slate-900 dark:text-white">
                {t('concrete.guide.subgradeTitle')}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-caption leading-relaxed">
                {t('concrete.guide.subgradeBody')}
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: FAQ */}
        <section className="space-y-4">
          <h2 className="text-heading-lg font-bold text-slate-900 dark:text-white">
            {t('common.faqTitle')}
          </h2>
          <div className="divide-y divide-paper-200 dark:divide-charcoal-800">
            <div className="py-3.5 space-y-1">
              <h4 className="font-semibold text-slate-900 dark:text-white text-body-sm">
                {t(metricNative ? 'concrete.faqQ1Metric' : 'concrete.faqQ1')}
              </h4>
              <p className="text-caption text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(metricNative ? 'concrete.faqA1Metric' : 'concrete.faqA1')}
              </p>
            </div>
            <div className="py-3.5 space-y-1">
              <h4 className="font-semibold text-slate-900 dark:text-white text-body-sm">
                {t('concrete.faqQ2')}
              </h4>
              <p className="text-caption text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(metricNative ? 'concrete.faqA2Metric' : 'concrete.faqA2')}
              </p>
            </div>
            <div className="py-3.5 space-y-1">
              <h4 className="font-semibold text-slate-900 dark:text-white text-body-sm">
                {t(metricNative ? 'concrete.faqQ3Metric' : 'concrete.faqQ3')}
              </h4>
              <p className="text-caption text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(metricNative ? 'concrete.faqA3Metric' : 'concrete.faqA3')}
              </p>
            </div>
          </div>
        </section>

        {/* Section 6.5: Concrete Pad & Cost Planning + Related Guides */}
        <section className="space-y-4 p-5 rounded-tech-lg bg-paper-100/70 dark:bg-charcoal-900/70 border border-paper-300 dark:border-charcoal-750">
          <h2 className="text-heading-md font-bold text-slate-900 dark:text-white">
            {t('concrete.costGuideTitle')}
          </h2>
          <p className="text-caption text-slate-600 dark:text-slate-400 leading-relaxed">
            {t('concrete.costGuideBody')}
          </p>
          <div className="pt-2 space-y-2">
            <h3 className="text-micro font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('concrete.relatedGuidesTitle')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-caption">
              <Link
                to={localizePath(locale, '/blog/how-to-calculate-yards-of-concrete')}
                className="text-accent hover:underline font-medium"
              >
                → {t('concrete.guideYardsTitle')}
              </Link>
              <Link
                to={localizePath(locale, '/blog/how-many-bags-of-concrete-for-a-fence-post')}
                className="text-accent hover:underline font-medium"
              >
                → {t('concrete.guidePostsTitle')}
              </Link>
              <Link
                to={localizePath(locale, '/blog/concrete-mix-ratio-calculator-guide')}
                className="text-accent hover:underline font-medium"
              >
                → {t('concrete.guideMixTitle')}
              </Link>
              <Link
                to={localizePath(locale, '/blog/how-much-concrete-do-i-need-for-a-10x10-slab')}
                className="text-accent hover:underline font-medium"
              >
                → {t('concrete.guide10x10Title')}
              </Link>
              <Link
                to={localizePath(locale, '/blog/concrete-slab-and-driveway-cost-guide')}
                className="text-accent hover:underline font-medium"
              >
                → {t('concrete.guideCostTitle')}
              </Link>
              <Link
                to={localizePath(locale, '/blog/sonotube-and-concrete-footing-calculator-guide')}
                className="text-accent hover:underline font-medium"
              >
                → {t('concrete.guideSonotubeTitle')}
              </Link>
              <Link
                to={localizePath(locale, '/blog/how-to-calculate-concrete-for-steps-and-stairs')}
                className="text-accent hover:underline font-medium"
              >
                → {t('concrete.guideStepsTitle')}
              </Link>
            </div>
          </div>
        </section>

        {/* Section 7: Related Calculators */}
        <section className="space-y-4 pt-4 border-t border-paper-300 dark:border-charcoal-750">
          <h2 className="text-heading-lg font-bold text-slate-900 dark:text-white">
            {t('common.relatedCalculators')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to={viewToPath('brick-mortar-calculator')}
              className="p-4 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 hover:border-accent dark:hover:border-accent text-left transition-colors flex items-center justify-between group shadow-tech-subtle"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-amber-50 dark:bg-amber-950/40 text-accent flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-body-sm font-semibold text-slate-900 dark:text-white block group-hover:text-accent transition-colors">
                    {t('tool.brick-mortar-calculator.name')}
                  </span>
                  <span className="text-micro text-slate-500">
                    {t('concrete.relatedBrickSub')}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-accent transition-colors" />
            </Link>

            <Link
              to={viewToPath('paint-calculator')}
              className="p-4 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 hover:border-accent dark:hover:border-accent text-left transition-colors flex items-center justify-between group shadow-tech-subtle"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-amber-50 dark:bg-amber-950/40 text-accent flex items-center justify-center">
                  <PaintBucket className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-body-sm font-semibold text-slate-900 dark:text-white block group-hover:text-accent transition-colors">
                    {t('tool.paint-calculator.name')}
                  </span>
                  <span className="text-micro text-slate-500">
                    {t('concrete.relatedPaintSub')}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-accent transition-colors" />
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
};
