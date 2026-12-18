import React, { Suspense, lazy, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Copy,
  Home,
  Info,
  Lightbulb,
  Printer,
} from 'lucide-react';
import type { UnitSystem } from '../../../types/layout';
import { useLocale } from '../../../lib/i18n/context';
import { localizePath } from '../../../lib/i18n/routing';
import { getArticleBySlug, resolveArticleForLocale } from '../../../lib/blog/registry';
import { ConstructionScene } from '../../3d/ConstructionScene';
import { ConcreteSuiteBar } from './ConcreteSuiteBar';

const ConcreteBagStack = lazy(() =>
  import('../../3d/ConcreteBagStack').then((m) => ({ default: m.ConcreteBagStack })),
);

const ConcreteFootingScene = lazy(() =>
  import('../../3d/ConcreteFootingScene').then((m) => ({ default: m.ConcreteFootingScene })),
);

const ConcreteWeightVisual = lazy(() =>
  import('../../3d/ConcreteWeightVisual').then((m) => ({ default: m.ConcreteWeightVisual })),
);
import {
  CONCRETE_TOOL_CONTENT,
  getConcreteToolCopy,
  getConcreteToolLabels,
  type ConcreteToolSlug,
} from '../../../lib/tools/concreteTools';
import { getConcreteToolExtras } from '../../../lib/tools/concreteToolExtras';
import {
  bagsForVolume,
  concreteCostEstimate,
  concreteWeight,
  footingVolume,
  slabVolume,
  type ConcreteBagSize,
  type ConcreteMixType,
  type FootingMode,
} from '../../../lib/calculators/concrete/tools';
import type { LocaleCode } from '../../../lib/i18n/config';

interface ConcreteToolWorkspaceProps {
  slug: ConcreteToolSlug;
  unitSystem: UnitSystem;
  onUnitSystemChange: (system: UnitSystem) => void;
}

const NUMBER_LOCALES: Record<LocaleCode, string> = {
  en: 'en-US',
  es: 'es-ES',
  pt: 'pt-BR',
  fr: 'fr-FR',
  de: 'de-DE',
};

/**
 * Locale-aware number formatting for the concrete utility pages. English uses
 * usual grouping; other locales disable digit grouping so large values never
 * render with dot thousands separators that clash with the decimal comma.
 */
function fmt(value: number, decimals: number, locale: LocaleCode): string {
  if (!Number.isFinite(value)) return '0';
  const rounded = Number(value.toFixed(decimals));
  return rounded.toLocaleString(NUMBER_LOCALES[locale], {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
    useGrouping: locale === 'en',
  });
}

function round(value: number, decimals = 2): number {
  return Number.isFinite(value) ? Number(value.toFixed(decimals)) : 0;
}

const RELATED_TOOLS: Record<ConcreteToolSlug, string[]> = {
  'concrete-bag-calculator': [
    'concrete-slab-calculator',
    'concrete-cost-calculator',
    'concrete-footing-calculator',
  ],
  'concrete-cost-calculator': [
    'concrete-slab-calculator',
    'concrete-bag-calculator',
    'concrete-weight-calculator',
  ],
  'concrete-footing-calculator': [
    'concrete-slab-calculator',
    'concrete-bag-calculator',
    'concrete-cost-calculator',
  ],
  'concrete-weight-calculator': [
    'concrete-slab-calculator',
    'concrete-bag-calculator',
    'concrete-cost-calculator',
  ],
};

const RELATED_GUIDES: Record<ConcreteToolSlug, string[]> = {
  'concrete-bag-calculator': [
    'how-many-bags-of-concrete-do-i-need',
    'how-to-calculate-yards-of-concrete',
    'how-many-bags-of-concrete-for-a-fence-post',
  ],
  'concrete-cost-calculator': [
    'how-much-does-concrete-cost-per-cubic-yard',
    'concrete-slab-and-driveway-cost-guide',
  ],
  'concrete-footing-calculator': [
    'concrete-footing-depth-and-bags-guide',
    'sonotube-and-concrete-footing-calculator-guide',
  ],
  'concrete-weight-calculator': [
    'how-much-does-concrete-weigh-per-cubic-yard',
    'how-to-calculate-concrete-volume-for-a-slab',
  ],
};

/** Shared numeric input with label, unit suffix and consistent styling. */
const Field: React.FC<{
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit: string;
  min?: number;
  max?: number;
  step?: number;
}> = ({ id, label, value, onChange, unit, min = 0, max, step = 'any' }) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="text-caption font-medium text-slate-700 dark:text-slate-300 block">
      {label}
    </label>
    <div className="relative">
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(value) ? value : ''}
        onChange={(event) => onChange(parseFloat(event.target.value) || 0)}
        className="w-full pl-3 pr-14 py-2 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-700 text-slate-900 dark:text-white font-mono tabular-nums text-body-sm tech-focus"
      />
      <span className="absolute right-3 top-2.5 text-micro font-mono text-slate-400 pointer-events-none">
        {unit}
      </span>
    </div>
  </div>
);

const SelectField: React.FC<{
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}> = ({ id, label, value, onChange, options }) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="text-caption font-medium text-slate-700 dark:text-slate-300 block">
      {label}
    </label>
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full px-3 py-2 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-700 text-slate-900 dark:text-white text-body-sm tech-focus"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

const ResultCard: React.FC<{
  label: string;
  value: string;
  sub?: string;
  primary?: boolean;
}> = ({ label, value, sub, primary }) => (
  <div
    className={
      primary
        ? 'p-6 rounded-tech-lg bg-charcoal-900 text-white border-2 border-accent shadow-tech-elevated'
        : 'p-5 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 shadow-tech-subtle'
    }
  >
    <span
      className={`text-micro font-mono uppercase tracking-wider ${
        primary ? 'text-accent font-bold' : 'text-slate-500 dark:text-slate-400'
      }`}
    >
      {label}
    </span>
    <div
      className={`text-display font-bold font-mono tabular-nums mt-2 ${
        primary ? 'text-white' : 'text-slate-900 dark:text-white'
      }`}
    >
      {value}
    </div>
    {sub && (
      <div className={`text-caption font-mono mt-1 ${primary ? 'text-slate-300' : 'text-slate-500'}`}>
        {sub}
      </div>
    )}
  </div>
);

/** Shared page shell: breadcrumb, heading, unit toggle, FAQ, related links. */
const ToolShell: React.FC<{
  slug: ConcreteToolSlug;
  isMetric: boolean;
  onUnitToggle: (system: UnitSystem) => void;
  summary: string;
  breakdown: string[];
  children: React.ReactNode;
}> = ({ slug, isMetric, onUnitToggle, summary, breakdown, children }) => {
  const { t, locale } = useLocale();
  const copy = getConcreteToolCopy(slug, locale);
  const labels = getConcreteToolLabels(locale);
  const extras = getConcreteToolExtras(slug, locale);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(summary);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const relatedGuides = RELATED_GUIDES[slug]
    .map((guideSlug) => getArticleBySlug(guideSlug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
    .map((article) => resolveArticleForLocale(article, locale));

  return (
    <div className="space-y-10">
      <nav aria-label={t('common.breadcrumb')} className="flex items-center gap-2 text-micro font-mono text-slate-500 flex-wrap">
        <Link to={localizePath(locale, '/')} className="hover:text-accent flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
          <span>{t('common.home')}</span>
        </Link>
        <span>/</span>
        <Link to={localizePath(locale, '/calculators')} className="hover:text-accent">
          {t('common.calculators')}
        </Link>
        <span>/</span>
        <Link to={localizePath(locale, '/calculators/concrete')} className="hover:text-accent">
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
          {copy.name}
        </span>
      </nav>

      <ConcreteSuiteBar activeSlug={slug} />

      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-paper-300 dark:border-charcoal-750 pb-4">
        <div>
          <div className="flex items-center gap-2 text-micro font-mono text-accent uppercase tracking-wider mb-1">
            <span>{copy.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>MixTally</span>
          </div>
          <h1 className="text-display font-bold text-slate-900 dark:text-white tracking-tight">
            {copy.name}
          </h1>
          <p className="text-body-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl">
            {copy.headerBody}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-micro font-mono text-slate-500 uppercase">{t('common.units')}</span>
          <div className="flex p-0.5 rounded-tech bg-paper-200 dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 text-micro font-medium">
            <button
              type="button"
              onClick={() => onUnitToggle('imperial')}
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
              onClick={() => onUnitToggle('metric')}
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

      {children}

      <section className="p-6 rounded-tech-lg bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750 space-y-4">
        <div className="flex items-center gap-2 border-b border-paper-200 dark:border-charcoal-800 pb-3">
          <Info className="w-4 h-4 text-accent" />
          <h2 className="text-heading-sm font-semibold text-slate-900 dark:text-white">
            {labels.breakdownTitle}
          </h2>
        </div>
        <ul className="space-y-2 text-caption font-mono text-slate-700 dark:text-slate-300">
          {breakdown.map((line, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-accent">›</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <p className="text-micro text-slate-500 dark:text-slate-400 border-t border-paper-200 dark:border-charcoal-800 pt-3">
          {labels.estimateNote}
        </p>
      </section>

      <section className="p-6 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 space-y-3">
        <div className="flex items-center gap-2 border-b border-paper-200 dark:border-charcoal-800 pb-3">
          <Lightbulb className="w-4 h-4 text-accent" />
          <h2 className="text-heading-sm font-semibold text-slate-900 dark:text-white">
            {extras.tipsTitle}
          </h2>
        </div>
        <ul className="space-y-2 text-caption text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
          {extras.tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-tech-lg bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750 no-print">
        <span className="text-caption font-medium text-slate-700 dark:text-slate-300">
          {t('concrete.saveExport')}
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-4 py-2 rounded-tech text-body-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-charcoal-800 hover:bg-paper-200 dark:hover:bg-charcoal-750 border border-paper-300 dark:border-charcoal-700 transition-colors flex items-center gap-1.5 shadow-tech-subtle"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5 text-accent" />}
            <span>{copied ? t('common.copied') : t('common.copyEstimate')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') window.print();
            }}
            className="px-4 py-2 rounded-tech text-body-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-charcoal-800 hover:bg-paper-200 dark:hover:bg-charcoal-750 border border-paper-300 dark:border-charcoal-700 transition-colors flex items-center gap-1.5 shadow-tech-subtle"
          >
            <Printer className="w-3.5 h-3.5 text-accent" />
            <span>{t('common.printSheet')}</span>
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-heading-md font-bold text-slate-900 dark:text-white">
          {t('common.faqTitle')}
        </h2>
        <div className="space-y-2">
          {copy.faq.map((item, index) => (
            <details
              key={index}
              className="rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 p-4"
            >
              <summary className="text-body-sm font-semibold text-slate-900 dark:text-white cursor-pointer">
                {item.question}
              </summary>
              <p className="text-caption text-slate-600 dark:text-slate-400 leading-relaxed mt-2">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-heading-sm font-semibold text-slate-900 dark:text-white">
            {labels.relatedTools}
          </h2>
          <div className="flex flex-wrap gap-2">
            {RELATED_TOOLS[slug].map((target) => {
              const label =
                target === 'concrete-slab-calculator'
                  ? t('nav.concreteSlabCalculator')
                  : CONCRETE_TOOL_CONTENT[target as ConcreteToolSlug]?.[locale]?.name ?? target;
              return (
                <Link
                  key={target}
                  to={localizePath(locale, `/calculators/${target}`)}
                  className="inline-flex items-center gap-1.5 rounded-tech border border-paper-300 dark:border-charcoal-750 bg-white dark:bg-charcoal-850 px-4 py-2 text-caption font-medium text-slate-700 dark:text-slate-300 hover:border-accent hover:text-accent transition-colors"
                >
                  {label}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              );
            })}
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-heading-sm font-semibold text-slate-900 dark:text-white">
            {labels.relatedGuides}
          </h2>
          <div className="flex flex-col gap-2">
            {relatedGuides.map((article) => (
              <Link
                key={article.slug}
                to={localizePath(locale, `/blog/${article.slug}`)}
                className="inline-flex items-start gap-1.5 text-caption font-medium text-slate-700 dark:text-slate-300 hover:text-accent transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" />
                <span>{article.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const BagCalculator: React.FC<{
  isMetric: boolean;
  onUnitToggle: (system: UnitSystem) => void;
}> = ({ isMetric, onUnitToggle }) => {
  const { t, locale } = useLocale();
  const labels = getConcreteToolLabels(locale);
  const ids = { length: useId(), width: useId(), thickness: useId(), waste: useId(), bag: useId() };

  const [length, setLength] = useState(isMetric ? 3 : 10);
  const [width, setWidth] = useState(isMetric ? 3 : 10);
  const [thickness, setThickness] = useState(isMetric ? 10 : 4);
  const [waste, setWaste] = useState(10);
  const [bagSize, setBagSize] = useState<ConcreteBagSize>(isMetric ? '25' : '80');

  const volume = slabVolume(length, width, thickness, waste, isMetric);
  const sizing = isMetric
    ? (['20', '25', '30'] as const).map((size) => ({ size, label: `${size} kg` }))
    : (['40', '60', '80'] as const).map((size) => ({ size, label: `${size} lb` }));
  const activeSize = sizing.some((option) => option.size === bagSize)
    ? bagSize
    : isMetric
      ? '25'
      : '80';
  const bags = bagsForVolume(volume.totalFt3, volume.totalM3, isMetric, activeSize);
  const equivalents = sizing
    .filter((option) => option.size !== activeSize)
    .map((option) => ({
      label: option.label,
      count: bagsForVolume(volume.totalFt3, volume.totalM3, isMetric, option.size),
    }));
  const yieldValue = isMetric
    ? { '20': 0.009, '25': 0.011, '30': 0.013 }[activeSize as '20' | '25' | '30']
    : { '40': 0.3, '60': 0.45, '80': 0.6 }[activeSize as '40' | '60' | '80'];

  const primaryVolume = isMetric
    ? `${fmt(volume.totalM3, 2, locale)} m³`
    : `${fmt(volume.totalYd3, 2, locale)} yd³`;
  const altVolume = isMetric
    ? `${fmt(volume.totalM3 * 35.3147, 1, locale)} ft³`
    : `${fmt(volume.totalFt3, 1, locale)} ft³`;
  const summary = [
    `${getConcreteToolCopy('concrete-bag-calculator', locale).name}`,
    `${labels.volumeLabel}: ${primaryVolume} (${altVolume})`,
    `${labels.bagsNeeded}: ${bags} × ${activeSize} ${isMetric ? 'kg' : 'lb'}`,
    equivalents.map((item) => `${item.count} × ${item.label}`).join(' · '),
  ].join('\n');

  return (
    <ToolShell
      slug="concrete-bag-calculator"
      isMetric={isMetric}
      onUnitToggle={onUnitToggle}
      summary={summary}
      breakdown={[
        isMetric
          ? `${fmt(length, 2, locale)} m × ${fmt(width, 2, locale)} m × ${fmt(thickness, 2, locale)} cm = ${fmt(volume.baseM3, 2, locale)} m³`
          : `${fmt(length, 2, locale)} ft × ${fmt(width, 2, locale)} ft × ${fmt(thickness, 2, locale)} in ÷ 12 = ${fmt(volume.baseFt3, 2, locale)} ft³`,
        `${primaryVolume} · ${waste}% ${t('concrete.wasteLabel')}`,
        `${fmt(isMetric ? volume.totalM3 : volume.totalFt3, 2, locale)} ${isMetric ? 'm³' : 'ft³'} ÷ ${fmt(yieldValue, isMetric ? 3 : 2, locale)} ${isMetric ? 'm³' : 'ft³'} = ${bags} × ${activeSize} ${isMetric ? 'kg' : 'lb'}`,
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 p-6 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 shadow-tech-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-paper-200 dark:border-charcoal-800 pb-3">
            <span className="text-heading-sm font-semibold text-slate-900 dark:text-white">
              {labels.dimensionsTitle}
            </span>
            <span className="text-micro font-mono text-slate-500">
              {isMetric ? 'm / cm' : 'ft / in'}
            </span>
          </div>
          <Field id={ids.length} label={t('concrete.length')} value={length} onChange={setLength} unit={isMetric ? 'm' : 'ft'} min={0.1} />
          <Field id={ids.width} label={t('concrete.width')} value={width} onChange={setWidth} unit={isMetric ? 'm' : 'ft'} min={0.1} />
          <Field id={ids.thickness} label={t('concrete.thickness')} value={thickness} onChange={setThickness} unit={isMetric ? 'cm' : 'in'} min={0.5} />
          <Field id={ids.waste} label={`${t('concrete.wasteLabel')} (%)`} value={waste} onChange={setWaste} unit="%" min={0} max={50} />
          <SelectField
            id={ids.bag}
            label={labels.bagSize}
            value={activeSize}
            onChange={(value) => setBagSize(value as ConcreteBagSize)}
            options={sizing.map((option) => ({ value: option.size, label: option.label }))}
          />
        </div>

        <div className="lg:col-span-7 space-y-4" aria-live="polite">
          <h2 className="text-heading-md font-bold text-slate-900 dark:text-white">
            {t('concrete.resultsTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ResultCard
              primary
              label={labels.bagsNeeded}
              value={`${bags}`}
              sub={`${activeSize} ${isMetric ? 'kg' : 'lb'}`}
            />
            <ResultCard
              label={labels.volumeLabel}
              value={primaryVolume}
              sub={`${altVolume} · ${waste}% ${t('concrete.wasteLabel')}`}
            />
          </div>
          <div className="p-4 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750">
            <span className="text-micro font-mono uppercase tracking-wider text-slate-500">
              {labels.equivalentLabel}
            </span>
            <div className="flex flex-wrap gap-3 mt-2 text-body-sm font-mono text-slate-800 dark:text-slate-200">
              {equivalents.map((item) => (
                <span key={item.label} className="px-2.5 py-1 rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750">
                  {item.count} × {item.label}
                </span>
              ))}
            </div>
          </div>
          <ConstructionScene
            title={t('concrete.sceneTitle')}
            className="w-full h-[360px] sm:h-[420px]"
            cameraPosition={[6.6, 4.8, 7.6]}
          >
            <Suspense fallback={null}>
              <ConcreteBagStack
                length={length}
                width={width}
                thickness={thickness}
                bagCount={bags}
                bagSize={activeSize}
                unit={isMetric ? 'metric' : 'imperial'}
                labelLocale={locale}
              />
            </Suspense>
          </ConstructionScene>
        </div>
      </div>
    </ToolShell>
  );
};

const CostCalculator: React.FC<{
  isMetric: boolean;
  onUnitToggle: (system: UnitSystem) => void;
}> = ({ isMetric, onUnitToggle }) => {
  const { t, locale } = useLocale();
  const labels = getConcreteToolLabels(locale);
  const ids = {
    length: useId(),
    width: useId(),
    thickness: useId(),
    waste: useId(),
    supply: useId(),
    bag: useId(),
    price: useId(),
    labor: useId(),
  };

  const [length, setLength] = useState(isMetric ? 6 : 20);
  const [width, setWidth] = useState(isMetric ? 3 : 10);
  const [thickness, setThickness] = useState(isMetric ? 10 : 4);
  const [waste, setWaste] = useState(10);
  const [supply, setSupply] = useState<'ready-mix' | 'bags'>('ready-mix');
  const [bagSize, setBagSize] = useState<ConcreteBagSize>(isMetric ? '25' : '80');
  const [unitPrice, setUnitPrice] = useState(isMetric ? 150 : 145);
  const [bagPrice, setBagPrice] = useState(isMetric ? 8 : 7);
  const [labor, setLabor] = useState(0);

  const volume = slabVolume(length, width, thickness, waste, isMetric);
  const price = supply === 'ready-mix' ? unitPrice : bagPrice;
  const cost = concreteCostEstimate({
    volumeFt3: volume.totalFt3,
    volumeYd3: volume.totalYd3,
    volumeM3: volume.totalM3,
    areaFt2: volume.areaFt2,
    areaM2: volume.areaM2,
    isMetric,
    supply,
    unitPrice: price,
    bagSize,
    laborPerArea: labor,
  });
  const bags = bagsForVolume(volume.totalFt3, volume.totalM3, isMetric, bagSize);
  const area = isMetric ? volume.areaM2 : volume.areaFt2;
  const bagOptions = isMetric
    ? (['20', '25', '30'] as const).map((size) => ({ value: size, label: `${size} kg` }))
    : (['40', '60', '80'] as const).map((size) => ({ value: size, label: `${size} lb` }));

  const volumeText = isMetric
    ? `${fmt(volume.totalM3, 2, locale)} m³`
    : `${fmt(volume.totalYd3, 2, locale)} yd³`;
  const summary = [
    getConcreteToolCopy('concrete-cost-calculator', locale).name,
    `${labels.volumeLabel}: ${volumeText}`,
    `${labels.materialCost}: $${fmt(cost.materialCost, 2, locale)}`,
    `${labels.laborCost}: $${fmt(cost.laborCost, 2, locale)}`,
    `${labels.totalCost}: $${fmt(cost.totalCost, 2, locale)}`,
  ].join('\n');

  return (
    <ToolShell
      slug="concrete-cost-calculator"
      isMetric={isMetric}
      onUnitToggle={onUnitToggle}
      summary={summary}
      breakdown={[
        `${fmt(length, 2, locale)} × ${fmt(width, 2, locale)} × ${fmt(thickness, 2, locale)} → ${volumeText}`,
        supply === 'ready-mix'
          ? `${volumeText} × $${fmt(price, 2, locale)} = $${fmt(cost.materialCost, 2, locale)}`
          : `${bags} × $${fmt(price, 2, locale)} = $${fmt(cost.materialCost, 2, locale)}`,
        `${fmt(area, 2, locale)} ${isMetric ? 'm²' : 'ft²'} × $${fmt(labor, 2, locale)} = $${fmt(cost.laborCost, 2, locale)}`,
        `$${fmt(cost.materialCost, 2, locale)} + $${fmt(cost.laborCost, 2, locale)} = $${fmt(cost.totalCost, 2, locale)}`,
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 p-6 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 shadow-tech-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-paper-200 dark:border-charcoal-800 pb-3">
            <span className="text-heading-sm font-semibold text-slate-900 dark:text-white">
              {labels.dimensionsTitle}
            </span>
            <span className="text-micro font-mono text-slate-500">
              {isMetric ? 'm / cm' : 'ft / in'}
            </span>
          </div>
          <Field id={ids.length} label={t('concrete.length')} value={length} onChange={setLength} unit={isMetric ? 'm' : 'ft'} min={0.1} />
          <Field id={ids.width} label={t('concrete.width')} value={width} onChange={setWidth} unit={isMetric ? 'm' : 'ft'} min={0.1} />
          <Field id={ids.thickness} label={t('concrete.thickness')} value={thickness} onChange={setThickness} unit={isMetric ? 'cm' : 'in'} min={0.5} />
          <Field id={ids.waste} label={`${t('concrete.wasteLabel')} (%)`} value={waste} onChange={setWaste} unit="%" min={0} max={50} />
          <SelectField
            id={ids.supply}
            label={labels.supplyMode}
            value={supply}
            onChange={(value) => setSupply(value as 'ready-mix' | 'bags')}
            options={[
              { value: 'ready-mix', label: labels.readyMix },
              { value: 'bags', label: labels.baggedMix },
            ]}
          />
          {supply === 'bags' && (
            <SelectField
              id={ids.bag}
              label={labels.bagSize}
              value={bagSize}
              onChange={(value) => setBagSize(value as ConcreteBagSize)}
              options={bagOptions}
            />
          )}
          <Field
            id={ids.price}
            label={supply === 'ready-mix' ? `${labels.pricePerUnit} ($/${isMetric ? 'm³' : 'yd³'})` : labels.pricePerBag}
            value={supply === 'ready-mix' ? unitPrice : bagPrice}
            onChange={supply === 'ready-mix' ? setUnitPrice : setBagPrice}
            unit="$"
            min={0}
            step={0.5}
          />
          <Field
            id={ids.labor}
            label={`${labels.laborPerArea} ($/${isMetric ? 'm²' : 'ft²'})`}
            value={labor}
            onChange={setLabor}
            unit="$"
            min={0}
            step={0.5}
          />
        </div>

        <div className="lg:col-span-7 space-y-4" aria-live="polite">
          <h2 className="text-heading-md font-bold text-slate-900 dark:text-white">
            {t('concrete.resultsTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ResultCard
              primary
              label={labels.totalCost}
              value={`$${fmt(cost.totalCost, 2, locale)}`}
              sub={`$${fmt(cost.costPerArea, 2, locale)} / ${isMetric ? 'm²' : 'ft²'}`}
            />
            <ResultCard label={labels.volumeLabel} value={volumeText} sub={supply === 'bags' ? `${bags} × ${bagSize} ${isMetric ? 'kg' : 'lb'}` : undefined} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <ResultCard label={labels.materialCost} value={`$${fmt(cost.materialCost, 2, locale)}`} />
            <ResultCard label={labels.laborCost} value={`$${fmt(cost.laborCost, 2, locale)}`} />
            <ResultCard label={labels.areaLabel} value={`${fmt(area, 2, locale)} ${isMetric ? 'm²' : 'ft²'}`} />
          </div>
          <p className="text-micro text-slate-500 dark:text-slate-400">
            {t('concrete.estCostNote')}
          </p>
        </div>
      </div>
    </ToolShell>
  );
};

const FootingCalculator: React.FC<{
  isMetric: boolean;
  onUnitToggle: (system: UnitSystem) => void;
}> = ({ isMetric, onUnitToggle }) => {
  const { t, locale } = useLocale();
  const labels = getConcreteToolLabels(locale);
  const ids = {
    mode: useId(),
    diameter: useId(),
    depth: useId(),
    length: useId(),
    width: useId(),
    trenchDepth: useId(),
    units: useId(),
    waste: useId(),
  };

  const [mode, setMode] = useState<FootingMode>('sonotube');
  const [diameter, setDiameter] = useState(isMetric ? 25 : 10);
  const [pierDepth, setPierDepth] = useState(isMetric ? 1.2 : 4);
  const [length, setLength] = useState(isMetric ? 6 : 20);
  const [width, setWidth] = useState(isMetric ? 45 : 18);
  const [trenchDepth, setTrenchDepth] = useState(isMetric ? 30 : 12);
  const [units, setUnits] = useState(mode === 'sonotube' ? 4 : 1);
  const [waste, setWaste] = useState(10);

  const result = footingVolume({
    mode,
    isMetric,
    length,
    width,
    depth: mode === 'sonotube' ? pierDepth : trenchDepth,
    diameter,
    units,
    wastePercent: waste,
  });

  const bagSizes: ConcreteBagSize[] = isMetric ? ['25', '20'] : ['80', '60'];
  const bags = bagSizes.map((size) => ({
    size,
    label: `${size} ${isMetric ? 'kg' : 'lb'}`,
    count: bagsForVolume(result.totalFt3, result.totalM3, isMetric, size),
  }));

  const totalText = isMetric
    ? `${fmt(result.totalM3, 2, locale)} m³`
    : `${fmt(result.totalYd3, 2, locale)} yd³`;
  const summary = [
    getConcreteToolCopy('concrete-footing-calculator', locale).name,
    `${labels.totalUnits}: ${totalText}`,
    bags.map((item) => `${item.count} × ${item.label}`).join(' · '),
  ].join('\n');

  return (
    <ToolShell
      slug="concrete-footing-calculator"
      isMetric={isMetric}
      onUnitToggle={onUnitToggle}
      summary={summary}
      breakdown={[
        mode === 'sonotube'
          ? `π/4 × ${fmt(diameter, 1, locale)} ${isMetric ? 'cm' : 'in'}² × ${fmt(pierDepth, 2, locale)} ${isMetric ? 'm' : 'ft'} = ${isMetric ? `${fmt(result.perUnitM3, 3, locale)} m³` : `${fmt(result.perUnitFt3, 2, locale)} ft³`}`
          : isMetric
            ? `${fmt(length, 2, locale)} m × ${fmt(width, 1, locale)} cm × ${fmt(trenchDepth, 1, locale)} cm = ${fmt(result.perUnitM3, 3, locale)} m³`
            : `${fmt(length, 2, locale)} ft × ${fmt(width, 1, locale)} in × ${fmt(trenchDepth, 1, locale)} in = ${fmt(result.perUnitFt3, 2, locale)} ft³`,
        `${isMetric ? `${fmt(result.perUnitM3, 3, locale)} m³` : `${fmt(result.perUnitFt3, 2, locale)} ft³`} × ${result.units} × ${fmt(1 + waste / 100, 2, locale)} = ${isMetric ? `${fmt(result.totalM3, 2, locale)} m³` : `${fmt(result.totalFt3, 2, locale)} ft³`}`,
        isMetric
          ? `${fmt(result.totalM3, 2, locale)} m³ = ${fmt(result.totalYd3, 2, locale)} yd³`
          : `${fmt(result.totalFt3, 2, locale)} ft³ ÷ 27 = ${fmt(result.totalYd3, 2, locale)} yd³ = ${fmt(result.totalM3, 2, locale)} m³`,
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 p-6 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 shadow-tech-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-paper-200 dark:border-charcoal-800 pb-3">
            <span className="text-heading-sm font-semibold text-slate-900 dark:text-white">
              {labels.dimensionsTitle}
            </span>
            <span className="text-micro font-mono text-slate-500">
              {isMetric ? 'm / cm' : 'ft / in'}
            </span>
          </div>

          <SelectField
            id={ids.mode}
            label={labels.modeLabel}
            value={mode}
            onChange={(value) => {
              const next = value as FootingMode;
              setMode(next);
              setUnits(next === 'sonotube' ? 4 : 1);
            }}
            options={[
              { value: 'sonotube', label: labels.modeSonotube },
              { value: 'trench', label: labels.modeTrench },
            ]}
          />

          {mode === 'sonotube' ? (
            <>
              <Field id={ids.diameter} label={labels.diameter} value={diameter} onChange={setDiameter} unit={isMetric ? 'cm' : 'in'} min={5} />
              <Field id={ids.depth} label={labels.depth} value={pierDepth} onChange={setPierDepth} unit={isMetric ? 'm' : 'ft'} min={0.2} />
            </>
          ) : (
            <>
              <Field id={ids.length} label={t('concrete.length')} value={length} onChange={setLength} unit={isMetric ? 'm' : 'ft'} min={0.2} />
              <Field id={ids.width} label={t('concrete.width')} value={width} onChange={setWidth} unit={isMetric ? 'cm' : 'in'} min={5} />
              <Field id={ids.trenchDepth} label={labels.depth} value={trenchDepth} onChange={setTrenchDepth} unit={isMetric ? 'cm' : 'in'} min={5} />
            </>
          )}

          <Field id={ids.units} label={labels.quantity} value={units} onChange={(value) => setUnits(Math.max(1, Math.round(value)))} unit="×" min={1} step={1} />
          <Field id={ids.waste} label={`${t('concrete.wasteLabel')} (%)`} value={waste} onChange={setWaste} unit="%" min={0} max={50} />
        </div>

        <div className="lg:col-span-7 space-y-4" aria-live="polite">
          <h2 className="text-heading-md font-bold text-slate-900 dark:text-white">
            {t('concrete.resultsTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ResultCard
              primary
              label={labels.totalUnits}
              value={totalText}
              sub={isMetric ? `${fmt(result.totalM3, 2, locale)} m³ · ${result.units} ×` : `${fmt(result.totalFt3, 1, locale)} ft³ · ${result.units} ×`}
            />
            <ResultCard
              label={labels.perUnitVolume}
              value={isMetric ? `${fmt(result.perUnitM3, 3, locale)} m³` : `${fmt(result.perUnitFt3, 2, locale)} ft³`}
            />
          </div>
          <div className="p-4 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750">
            <span className="text-micro font-mono uppercase tracking-wider text-slate-500">
              {labels.bagsNeeded}
            </span>
            <div className="flex flex-wrap gap-3 mt-2 text-body-sm font-mono text-slate-800 dark:text-slate-200">
              {bags.map((item) => (
                <span key={item.size} className="px-2.5 py-1 rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750">
                  {item.count} × {item.label}
                </span>
              ))}
            </div>
          </div>
          <ConstructionScene
            title={t('concrete.sceneTitle')}
            className="w-full h-[360px] sm:h-[420px]"
            cameraPosition={[5.8, 4.4, 6.8]}
          >
            <Suspense fallback={null}>
              <ConcreteFootingScene
                mode={mode}
                diameter={diameter}
                pierDepth={pierDepth}
                length={length}
                width={width}
                trenchDepth={trenchDepth}
                units={result.units}
                totalVolume={isMetric ? result.totalM3 : result.totalYd3}
                unit={isMetric ? 'metric' : 'imperial'}
                labelLocale={locale}
              />
            </Suspense>
          </ConstructionScene>
        </div>
      </div>
    </ToolShell>
  );
};

const WeightCalculator: React.FC<{
  isMetric: boolean;
  onUnitToggle: (system: UnitSystem) => void;
}> = ({ isMetric, onUnitToggle }) => {
  const { t, locale } = useLocale();
  const labels = getConcreteToolLabels(locale);
  const ids = { length: useId(), width: useId(), thickness: useId(), mix: useId() };

  const [length, setLength] = useState(isMetric ? 3 : 10);
  const [width, setWidth] = useState(isMetric ? 3 : 10);
  const [thickness, setThickness] = useState(isMetric ? 10 : 4);
  const [mix, setMix] = useState<ConcreteMixType>('normal');

  const volume = slabVolume(length, width, thickness, 0, isMetric);
  const weight = concreteWeight({ volumeFt3: volume.baseFt3, mix });

  const primaryWeight = isMetric
    ? `${fmt(weight.weightKg, 0, locale)} kg`
    : `${fmt(weight.weightLb, 0, locale)} lb`;
  const secondaryWeight = isMetric
    ? `${fmt(weight.weightTonnes, 2, locale)} ${labels.metricTonne}`
    : `${fmt(weight.weightShortTons, 2, locale)} ${labels.shortTon}`;
  const volumeText = isMetric
    ? `${fmt(weight.volumeM3, 2, locale)} m³`
    : `${fmt(weight.volumeYd3, 2, locale)} yd³`;
  const summary = [
    getConcreteToolCopy('concrete-weight-calculator', locale).name,
    `${labels.volumeLabel}: ${volumeText}`,
    `${labels.weightLabel}: ${primaryWeight} (${secondaryWeight})`,
  ].join('\n');

  return (
    <ToolShell
      slug="concrete-weight-calculator"
      isMetric={isMetric}
      onUnitToggle={onUnitToggle}
      summary={summary}
      breakdown={[
        isMetric
          ? `${fmt(length, 2, locale)} m × ${fmt(width, 2, locale)} m × ${fmt(thickness, 2, locale)} cm = ${fmt(weight.volumeM3, 2, locale)} m³`
          : `${fmt(length, 2, locale)} ft × ${fmt(width, 2, locale)} ft × ${fmt(thickness, 2, locale)} in ÷ 12 = ${fmt(weight.volumeFt3, 2, locale)} ft³`,
        isMetric
          ? `${fmt(weight.volumeM3, 2, locale)} m³ × ${fmt(weight.densityKgM3, 0, locale)} kg/m³ = ${fmt(weight.weightKg, 0, locale)} kg`
          : `${fmt(weight.volumeFt3, 2, locale)} ft³ × ${fmt(weight.densityLbFt3, 0, locale)} lb/ft³ = ${fmt(weight.weightLb, 0, locale)} lb`,
        isMetric
          ? `${fmt(weight.weightKg, 0, locale)} kg ÷ 1000 = ${fmt(weight.weightTonnes, 2, locale)} ${labels.metricTonne}`
          : `${fmt(weight.weightLb, 0, locale)} lb ÷ 2000 = ${fmt(weight.weightShortTons, 2, locale)} ${labels.shortTon}`,
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 p-6 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 shadow-tech-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-paper-200 dark:border-charcoal-800 pb-3">
            <span className="text-heading-sm font-semibold text-slate-900 dark:text-white">
              {labels.dimensionsTitle}
            </span>
            <span className="text-micro font-mono text-slate-500">
              {isMetric ? 'm / cm' : 'ft / in'}
            </span>
          </div>
          <Field id={ids.length} label={t('concrete.length')} value={length} onChange={setLength} unit={isMetric ? 'm' : 'ft'} min={0.1} />
          <Field id={ids.width} label={t('concrete.width')} value={width} onChange={setWidth} unit={isMetric ? 'm' : 'ft'} min={0.1} />
          <Field id={ids.thickness} label={t('concrete.thickness')} value={thickness} onChange={setThickness} unit={isMetric ? 'cm' : 'in'} min={0.5} />
          <SelectField
            id={ids.mix}
            label={labels.concreteType}
            value={mix}
            onChange={(value) => setMix(value as ConcreteMixType)}
            options={[
              { value: 'normal', label: labels.typeNormal },
              { value: 'reinforced', label: labels.typeReinforced },
              { value: 'lightweight', label: labels.typeLightweight },
            ]}
          />
        </div>

        <div className="lg:col-span-7 space-y-4" aria-live="polite">
          <h2 className="text-heading-md font-bold text-slate-900 dark:text-white">
            {t('concrete.resultsTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ResultCard primary label={labels.weightLabel} value={primaryWeight} sub={secondaryWeight} />
            <ResultCard
              label={labels.volumeLabel}
              value={volumeText}
              sub={isMetric ? `${fmt(weight.volumeFt3, 1, locale)} ft³` : `${fmt(weight.volumeM3, 2, locale)} m³`}
            />
          </div>
          <div className="p-4 rounded-tech bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750">
            <span className="text-micro font-mono uppercase tracking-wider text-slate-500">
              {labels.perVolumeWeight}
            </span>
            <div className="text-body-sm font-mono text-slate-800 dark:text-slate-200 mt-1">
              {isMetric
                ? `${fmt(weight.densityKgM3, 0, locale)} kg/m³`
                : `${fmt(weight.densityLbFt3, 0, locale)} lb/ft³`}
            </div>
          </div>
          <ConstructionScene
            title={t('concrete.sceneTitle')}
            className="w-full h-[360px] sm:h-[420px]"
            cameraPosition={[6.2, 4.4, 7.2]}
          >
            <Suspense fallback={null}>
              <ConcreteWeightVisual
                length={length}
                width={width}
                thickness={thickness}
                mix={mix}
                weightPrimary={isMetric ? weight.weightKg : weight.weightLb}
                weightSecondary={isMetric ? weight.weightTonnes : weight.weightShortTons}
                secondaryUnitLabel={isMetric ? labels.metricTonne : labels.shortTon}
                density={isMetric ? weight.densityKgM3 : weight.densityLbFt3}
                unit={isMetric ? 'metric' : 'imperial'}
                labelLocale={locale}
              />
            </Suspense>
          </ConstructionScene>
        </div>
      </div>
    </ToolShell>
  );
};

export const ConcreteToolWorkspace: React.FC<ConcreteToolWorkspaceProps> = ({
  slug,
  unitSystem,
  onUnitSystemChange,
}) => {
  const isMetric = unitSystem === 'metric';
  const handleUnitToggle = (system: UnitSystem) => onUnitSystemChange(system);

  if (slug === 'concrete-bag-calculator') {
    return <BagCalculator isMetric={isMetric} onUnitToggle={handleUnitToggle} />;
  }
  if (slug === 'concrete-cost-calculator') {
    return <CostCalculator isMetric={isMetric} onUnitToggle={handleUnitToggle} />;
  }
  if (slug === 'concrete-footing-calculator') {
    return <FootingCalculator isMetric={isMetric} onUnitToggle={handleUnitToggle} />;
  }
  return <WeightCalculator isMetric={isMetric} onUnitToggle={handleUnitToggle} />;
};
