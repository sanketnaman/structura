import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Layers } from 'lucide-react';
import { useLocale } from '../../../lib/i18n/context';
import { localizePath } from '../../../lib/i18n/routing';
import type { LocaleCode } from '../../../lib/i18n/config';

export type ConcreteSuiteItemSlug =
  | 'concrete'
  | 'concrete-slab-calculator'
  | 'concrete-bag-calculator'
  | 'concrete-footing-calculator'
  | 'concrete-weight-calculator'
  | 'concrete-cost-calculator';

interface SuiteTab {
  slug: ConcreteSuiteItemSlug;
  path: string;
  has3D?: boolean;
  labels: Record<LocaleCode, string>;
}

const SUITE_TABS: SuiteTab[] = [
  {
    slug: 'concrete',
    path: '/calculators/concrete',
    labels: {
      en: 'Concrete Hub',
      es: 'Centro de concreto',
      pt: 'Central de concreto',
      fr: 'Pôle béton',
      de: 'Beton-Hub',
    },
  },
  {
    slug: 'concrete-slab-calculator',
    path: '/calculators/concrete-slab-calculator',
    has3D: true,
    labels: {
      en: 'Slab Volume',
      es: 'Volumen de losa',
      pt: 'Volume de laje',
      fr: 'Volume de dalle',
      de: 'Plattenvolumen',
    },
  },
  {
    slug: 'concrete-bag-calculator',
    path: '/calculators/concrete-bag-calculator',
    has3D: true,
    labels: {
      en: 'Bags Needed',
      es: 'Sacos',
      pt: 'Sacos',
      fr: 'Sacs',
      de: 'Betonsäcke',
    },
  },
  {
    slug: 'concrete-footing-calculator',
    path: '/calculators/concrete-footing-calculator',
    has3D: true,
    labels: {
      en: 'Footing & Sonotube',
      es: 'Zapatas',
      pt: 'Sapatas',
      fr: 'Semelles',
      de: 'Fundamente',
    },
  },
  {
    slug: 'concrete-weight-calculator',
    path: '/calculators/concrete-weight-calculator',
    has3D: true,
    labels: {
      en: 'Weight & Density',
      es: 'Peso',
      pt: 'Peso',
      fr: 'Poids',
      de: 'Gewicht',
    },
  },
  {
    slug: 'concrete-cost-calculator',
    path: '/calculators/concrete-cost-calculator',
    labels: {
      en: 'Cost Estimate',
      es: 'Costo',
      pt: 'Custo',
      fr: 'Coût',
      de: 'Kosten',
    },
  },
];

const SUITE_ARIA_LABEL: Record<LocaleCode, string> = {
  en: 'Concrete calculator suite navigation',
  es: 'Navegación de calculadoras de concreto',
  pt: 'Navegação das calculadoras de concreto',
  fr: 'Navigation des calculateurs béton',
  de: 'Navigation der Betonrechner',
};

const SUITE_KICKER: Record<LocaleCode, string> = {
  en: 'Concrete Suite',
  es: 'Suite Concreto',
  pt: 'Suite Concreto',
  fr: 'Suite Béton',
  de: 'Beton-Suite',
};

export interface ConcreteSuiteBarProps {
  activeSlug: ConcreteSuiteItemSlug;
}

/**
 * Shared switcher bar placed across the Concrete Hub and all five concrete
 * calculators so users can move between Slab, Bags, Footings, Weight, and
 * Cost workflows without leaving the concrete trade context.
 */
export const ConcreteSuiteBar: React.FC<ConcreteSuiteBarProps> = ({ activeSlug }) => {
  const { locale } = useLocale();

  return (
    <nav
      aria-label={SUITE_ARIA_LABEL[locale]}
      className="flex flex-wrap items-center gap-2 p-2.5 rounded-tech-lg bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750"
    >
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
        <Layers className="w-3.5 h-3.5 text-accent" />
        <span>{SUITE_KICKER[locale]}</span>
      </span>

      <div className="flex flex-wrap items-center gap-1.5">
        {SUITE_TABS.map((tab) => {
          const isActive = activeSlug === tab.slug;
          const isHub = tab.slug === 'concrete';
          return (
            <Link
              key={tab.slug}
              to={localizePath(locale, tab.path)}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-tech text-micro font-medium transition-colors ${
                isActive
                  ? 'bg-accent text-white font-semibold shadow-tech-subtle'
                  : 'bg-white dark:bg-charcoal-850 text-slate-700 dark:text-slate-300 border border-paper-300 dark:border-charcoal-750 hover:border-accent dark:hover:border-accent hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {isHub && <Box className="w-3.5 h-3.5 shrink-0" />}
              <span>{tab.labels[locale]}</span>
              {tab.has3D && (
                <span
                  className={`text-[10px] font-mono px-1 rounded ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  3D
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
