import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TOOL_REGISTRY, CATEGORIES, type ToolDefinition } from '../../lib/tools/registry';
import { useViewToPath } from '../../lib/routes';
import { localizePath } from '../../lib/i18n/routing';
import type { LocaleCode } from '../../lib/i18n/config';
import {
  Box,
  Layers,
  PaintBucket,
  ArrowRight,
  Calculator,
  Search,
  CheckCircle2,
} from 'lucide-react';
import { AdSlot } from '../common/AdSlot';
import { useLocale } from '../../lib/i18n/context';
import { useToolText, categoryKey } from '../../lib/i18n/toolText';

const CONCRETE_SLUGS = new Set([
  'concrete-slab-calculator',
  'concrete-bag-calculator',
  'concrete-footing-calculator',
  'concrete-weight-calculator',
  'concrete-cost-calculator',
]);

const GROUP_LABELS: Record<
  LocaleCode,
  {
    concreteSuiteTitle: string;
    concreteSuiteSubtitle: string;
    concreteHubCta: string;
    otherTradesTitle: string;
    otherTradesSubtitle: string;
    toolsLabel: string;
  }
> = {
  en: {
    concreteSuiteTitle: 'Concrete Calculators Hub',
    concreteSuiteSubtitle: 'Slabs, premix bags, Sonotube & trench footings, weight density, and pour costs.',
    concreteHubCta: 'Open Concrete Hub',
    otherTradesTitle: 'Masonry, Paint & Surface Finishes',
    otherTradesSubtitle: 'Brick & mortar coursing takeoffs and room painting calculators.',
    toolsLabel: 'tools',
  },
  es: {
    concreteSuiteTitle: 'Centro de Calculadoras de Concreto',
    concreteSuiteSubtitle: 'Losas, sacos, zapatas y sonotubos, peso por m³ y presupuesto de obra.',
    concreteHubCta: 'Abrir centro de concreto',
    otherTradesTitle: 'Albañilería, Pintura y Acabados',
    otherTradesSubtitle: 'Calculadoras de ladrillo y mortero y estimador de pintura interior.',
    toolsLabel: 'herramientas',
  },
  pt: {
    concreteSuiteTitle: 'Central de Calculadoras de Concreto',
    concreteSuiteSubtitle: 'Lajes, sacos prontos, sapatas e tubos, peso específico e custo da obra.',
    concreteHubCta: 'Abrir central de concreto',
    otherTradesTitle: 'Alvenaria, Pintura e Acabamentos',
    otherTradesSubtitle: 'Calculadoras de alvenaria com argamassa e pintura de interiores.',
    toolsLabel: 'ferramentas',
  },
  fr: {
    concreteSuiteTitle: 'Pôle Calculateurs Béton',
    concreteSuiteSubtitle: 'Dalles, sacs prêts à l’emploi, semelles et tubes, poids et estimation des coûts.',
    concreteHubCta: 'Ouvrir le pôle béton',
    otherTradesTitle: 'Maçonnerie, Peinture et Finitions',
    otherTradesSubtitle: 'Calculateurs de briques avec mortier et estimation de peinture intérieure.',
    toolsLabel: 'outils',
  },
  de: {
    concreteSuiteTitle: 'Beton-Rechner Hub',
    concreteSuiteSubtitle: 'Platten, Betonsäcke, Fundamente, Betongewicht und Kostenkalkulation.',
    concreteHubCta: 'Zum Beton-Hub',
    otherTradesTitle: 'Mauerwerk, Farbe & Oberflächen',
    otherTradesSubtitle: 'Ziegel- und Mörtelrechner sowie Innenwand-Farbrechner.',
    toolsLabel: 'Rechner',
  },
};

export const CalculatorsDirectoryPage: React.FC = () => {
  const { t, locale } = useLocale();
  const viewToPath = useViewToPath();
  const toolText = useToolText();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Show ONLY production-ready implemented calculators
  const implementedTools = TOOL_REGISTRY.filter((tool) => tool.implemented);
  const activeCategories = CATEGORIES.filter((cat) =>
    implementedTools.some((tool) => tool.category === cat.id),
  );

  const filteredTools = implementedTools.filter((tool) => {
    const matchesCategory =
      selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      toolText(tool.slug, 'name', tool.name).toLowerCase().includes(searchQuery.toLowerCase()) ||
      toolText(tool.slug, 'description', tool.description)
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      tool.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const isGroupedView = selectedCategory === 'all' && searchQuery.trim() === '';
  const concreteGroupTools = implementedTools.filter((tool) => CONCRETE_SLUGS.has(tool.slug));
  const otherGroupTools = implementedTools.filter((tool) => !CONCRETE_SLUGS.has(tool.slug));
  const groupText = GROUP_LABELS[locale];

  const renderToolCard = (tool: ToolDefinition) => (
    <Link
      key={tool.slug}
      to={viewToPath(tool.slug)}
      className="group rounded-tech-lg overflow-hidden bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 hover:border-accent dark:hover:border-accent shadow-tech-card hover:-translate-y-0.5 cursor-pointer transition-all duration-200 flex flex-col justify-between"
    >
      {tool.image && (
        <div className="relative h-36 bg-paper-200 dark:bg-charcoal-900 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/45 via-transparent to-transparent z-10" />
          <img
            src={tool.image}
            alt={toolText(tool.slug, 'imageAlt', tool.imageAlt ?? tool.name)}
            width={900}
            height={600}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-tech bg-amber-50 dark:bg-amber-950/50 text-accent flex items-center justify-center border border-amber-200/50 dark:border-amber-800/40">
              {tool.iconName === 'Box' && <Box className="w-5 h-5" />}
              {tool.iconName === 'Layers' && <Layers className="w-5 h-5" />}
              {tool.iconName === 'PaintBucket' && <PaintBucket className="w-5 h-5" />}
              {tool.iconName !== 'Box' &&
                tool.iconName !== 'Layers' &&
                tool.iconName !== 'PaintBucket' && <Calculator className="w-5 h-5" />}
            </div>

            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>{t('directory.productionReady')}</span>
            </span>
          </div>

          <div className="text-micro font-mono text-accent uppercase tracking-wider mb-1">
            {toolText(tool.slug, 'categoryLabel', tool.categoryLabel)}
          </div>
          <h2 className="text-heading-md font-bold text-slate-900 dark:text-white mb-2">
            {toolText(tool.slug, 'name', tool.name)}
          </h2>
          <p className="text-caption text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {toolText(tool.slug, 'description', tool.description)}
          </p>
        </div>

        <div className="pt-4 border-t border-paper-200 dark:border-charcoal-800 flex items-center justify-between text-caption font-medium">
          <span className="text-micro font-mono text-slate-500 uppercase">
            {t(`viz.${tool.visualizationType}` as Parameters<typeof t>[0])}
          </span>
          <span className="text-accent flex items-center gap-1 font-semibold">
            {t('directory.launchWorkspace')} <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="space-y-12 py-2">
      {/* Header */}
      <div className="border-b border-paper-300 dark:border-charcoal-750 pb-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-micro font-mono text-accent uppercase tracking-wider">
              <Calculator className="w-4 h-4" />
              <span>{t('directory.eyebrow')}</span>
            </div>
            <h1 className="text-display sm:text-display-md font-bold text-slate-900 dark:text-white">
              {t('directory.title')}
            </h1>
            <p className="text-body text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {t('directory.body')}
            </p>
          </div>

          <Link
            to={localizePath(locale, '/calculators/concrete')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-tech bg-accent text-white text-body-sm font-semibold hover:opacity-90 transition-opacity shadow-tech-subtle shrink-0 self-start md:self-auto"
          >
            <Layers className="w-4 h-4" />
            <span>{groupText.concreteHubCta} (5)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 text-micro font-medium">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2 rounded-tech transition-colors ${
              selectedCategory === 'all'
                ? 'bg-accent text-white font-semibold'
                : 'bg-paper-200 dark:bg-charcoal-800 text-slate-700 dark:text-slate-300 hover:bg-paper-300 dark:hover:bg-charcoal-700'
            }`}
          >
            {t('directory.allCalculators', { count: implementedTools.length })}
          </button>
          {activeCategories.map((cat) => {
            const count = implementedTools.filter((item) => item.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-tech transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-accent text-white font-semibold'
                    : 'bg-paper-200 dark:bg-charcoal-800 text-slate-700 dark:text-slate-300 hover:bg-paper-300 dark:hover:bg-charcoal-700'
                }`}
              >
                {t(categoryKey(cat.id, 'label'))} ({count})
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative sm:w-72">
          <input
            type="text"
            placeholder={t('directory.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-tech bg-white dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-700 text-slate-900 dark:text-white text-body-sm tech-focus"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
        </div>
      </div>

      {/* Grouped Trade Hubs on default unfiltered view; flat filtered results when filtering */}
      {isGroupedView ? (
        <div className="space-y-12">
          {/* Trade Hub 1: Concrete Suite (5 Calculators) */}
          <section aria-labelledby="directory-concrete-hub-heading" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 p-5 rounded-tech-lg bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-accent" />
                  <h2
                    id="directory-concrete-hub-heading"
                    className="text-heading-md font-bold text-slate-900 dark:text-white"
                  >
                    {groupText.concreteSuiteTitle}
                  </h2>
                  <span className="text-micro font-mono px-2 py-0.5 rounded bg-amber-500/10 text-accent font-semibold">
                    {concreteGroupTools.length}
                  </span>
                </div>
                <p className="text-body-sm text-slate-600 dark:text-slate-400">
                  {groupText.concreteSuiteSubtitle}
                </p>
              </div>
              <Link
                to={localizePath(locale, '/calculators/concrete')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-tech bg-accent text-white text-caption font-semibold hover:opacity-90 transition-opacity shrink-0"
              >
                <span>{groupText.concreteHubCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {concreteGroupTools.map(renderToolCard)}
            </div>
          </section>

          {/* Trade Hub 2: Masonry & Surface Finishes */}
          <section aria-labelledby="directory-other-trades-heading" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-paper-300 dark:border-charcoal-750 pb-3">
              <div>
                <h2
                  id="directory-other-trades-heading"
                  className="text-heading-md font-bold text-slate-900 dark:text-white"
                >
                  {groupText.otherTradesTitle}
                </h2>
                <p className="text-body-sm text-slate-600 dark:text-slate-400">
                  {groupText.otherTradesSubtitle}
                </p>
              </div>
              <span className="text-micro font-mono text-slate-500">
                {otherGroupTools.length} {groupText.toolsLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherGroupTools.map(renderToolCard)}
            </div>
          </section>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map(renderToolCard)}
        </div>
      )}

      {/* Non-intrusive AdSlot */}
      <AdSlot slotId="directory-footer-ad" />
    </div>
  );
};
