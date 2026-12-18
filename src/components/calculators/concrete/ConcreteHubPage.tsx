import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Box,
  Calculator,
  CheckCircle2,
  Home,
  Layers,
} from 'lucide-react';
import { TOOL_REGISTRY, type ToolDefinition } from '../../../lib/tools/registry';
import { useLocale } from '../../../lib/i18n/context';
import { localizePath } from '../../../lib/i18n/routing';
import type { LocaleCode } from '../../../lib/i18n/config';
import { useToolText } from '../../../lib/i18n/toolText';
import { getArticleBySlug, resolveArticleForLocale } from '../../../lib/blog/registry';
import { AdSlot } from '../../common/AdSlot';
import { ConcreteSuiteBar } from './ConcreteSuiteBar';

const CONCRETE_HUB_SLUGS = [
  'concrete-slab-calculator',
  'concrete-bag-calculator',
  'concrete-footing-calculator',
  'concrete-weight-calculator',
  'concrete-cost-calculator',
] as const;

const CONCRETE_GUIDE_SLUGS = [
  'how-to-calculate-yards-of-concrete',
  'how-many-bags-of-concrete-do-i-need',
  'how-much-does-concrete-cost-per-cubic-yard',
  'concrete-footing-depth-and-bags-guide',
  'how-much-does-concrete-weigh-per-cubic-yard',
  'concrete-slab-and-driveway-cost-guide',
  'sonotube-and-concrete-footing-calculator-guide',
] as const;

interface HubCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  toolsHeading: string;
  cheatSheetHeading: string;
  guidesHeading: string;
  openCalculator: string;
  toolCountUnit: string;
  workflowHeading: string;
  workflow: string[];
  faqHeading: string;
  faqs: Array<{ question: string; answer: string }>;
  specs: Array<{ label: string; value: string; note: string }>;
}

const HUB_COPY: Record<LocaleCode, HubCopy> = {
  en: {
    eyebrow: 'Trade Hub · Concrete Suite',
    title: 'Concrete Calculators Hub',
    subtitle:
      'All five MixTally concrete calculators in one workspace — switch between slab volume, premix bag counts, Sonotube and trench footings, concrete weight, and ready-mix cost estimates without hunting through directories.',
    toolsHeading: 'Choose a Concrete Calculator',
    cheatSheetHeading: 'Concrete Field Quick Reference',
    guidesHeading: 'Concrete Estimating Guides',
    openCalculator: 'Open calculator',
    toolCountUnit: 'tools',
    workflowHeading: 'Recommended order for a concrete project',
    workflow: [
      'Start with the Slab Calculator to get the volume in cubic feet or cubic meters, including waste.',
      'Use that volume in the Bag Calculator for pre-mix sacks or the Cost Calculator for ready-mix pricing and labor.',
      'Check the Footing Calculator for piers and trenches, and the Weight Calculator before placing concrete on a deck or floor.',
    ],
    faqHeading: 'Concrete calculator questions',
    faqs: [
      {
        question: 'Which concrete calculator should I use first?',
        answer:
          'Start with the Slab Calculator to find the pour volume, then move to the Bags, Cost, Footing or Weight calculator depending on what you need to buy or check.',
      },
      {
        question: 'How much extra concrete should I order?',
        answer:
          'Add 5 to 10 percent waste for slabs and pads, and slightly more for rough trenches or footings. Enter the waste percentage in the calculator so the volume and cost already include it.',
      },
      {
        question: 'Are the concrete calculators free to use?',
        answer:
          'Yes. All five calculators run in your browser for free, with no sign-up, and you can copy or print each estimate for your supplier.',
      },
    ],
    specs: [
      {
        label: '1 Cubic Yard',
        value: '27 ft³ · 0.765 m³',
        note: 'Standard ready-mix ordering unit (~81 sq ft at 4 in thickness)',
      },
      {
        label: 'Pre-Mix Bag Yields',
        value: '40 lb = 0.30 ft³ · 60 lb = 0.45 ft³ · 80 lb = 0.60 ft³',
        note: '45 × 80 lb bags or 60 × 60 lb bags equal roughly 1 cubic yard',
      },
      {
        label: 'Concrete Weight',
        value: '145 lb/ft³ normal · 150 lb/ft³ reinforced',
        note: 'Lightweight structural concrete averages ~110 lb/ft³ (1,760 kg/m³)',
      },
    ],
  },
  es: {
    eyebrow: 'Centro de oficio · Suite Concreto',
    title: 'Centro de Calculadoras de Concreto',
    subtitle:
      'Todas las calculadoras de concreto de MixTally en un solo lugar: volumen para losas, número de sacos, zapatas y sonotubos, peso por m³ y presupuesto de obra con vistas 3D interactivas.',
    toolsHeading: 'Elige una calculadora de concreto',
    cheatSheetHeading: 'Referencia rápida de concreto',
    guidesHeading: 'Guías técnicas de concreto',
    openCalculator: 'Abrir calculadora',
    toolCountUnit: 'calculadoras',
    workflowHeading: 'Orden recomendado para un proyecto de concreto',
    workflow: [
      'Empieza con la Calculadora de losa para obtener el volumen en metros cúbicos con la merma incluida.',
      'Usa ese volumen en la Calculadora de sacos para mezcla seca o en la Calculadora de costo para precio premezclado y mano de obra.',
      'Revisa la Calculadora de zapatas para pilares y zanjas, y la Calculadora de peso antes de colocar concreto sobre una terraza o piso.',
    ],
    faqHeading: 'Preguntas sobre las calculadoras de concreto',
    faqs: [
      {
        question: '¿Con qué calculadora de concreto empiezo?',
        answer:
          'Empieza con la Calculadora de losa para hallar el volumen del vaciado y luego pasa a la de sacos, costo, zapatas o peso según lo que necesites comprar o revisar.',
      },
      {
        question: '¿Cuánto concreto extra debo pedir?',
        answer:
          'Agrega entre 5 y 10 % de merma para losas y patios, y un poco más para zanjas o zapatas irregulares. Ingresa ese porcentaje en la calculadora para que el volumen y el costo ya lo incluyan.',
      },
      {
        question: '¿Las calculadoras de concreto son gratis?',
        answer:
          'Sí. Las cinco calculadoras funcionan en tu navegador sin registro y puedes copiar o imprimir cada estimación para tu proveedor.',
      },
    ],
    specs: [
      {
        label: '1 Metro Cúbico (m³)',
        value: '1000 L · 35,31 ft³ · 1,31 yd³',
        note: 'Cubre 10 m² de superficie con 10 cm de espesor nominal',
      },
      {
        label: 'Rendimiento por saco',
        value: '20 kg ≈ 0,009 m³ · 25 kg ≈ 0,011 m³ · 30 kg ≈ 0,013 m³',
        note: 'Incluye 5–10 % de reserva para variaciones de nivelación',
      },
      {
        label: 'Peso específico',
        value: '2320 kg/m³ normal · 2400 kg/m³ reforzado',
        note: 'El concreto aligerado ronda los 1760 kg/m³ en obra',
      },
    ],
  },
  pt: {
    eyebrow: 'Central de especialidade · Concreto',
    title: 'Central de Calculadoras de Concreto',
    subtitle:
      'Todas as cinco calculadoras de concreto da MixTally em um só lugar — alterne entre volume de lajes, sacos prontos, sapatas e tubos, peso por m³ e custo da concretagem com visualização 3D.',
    toolsHeading: 'Escolha uma calculadora de concreto',
    cheatSheetHeading: 'Referência rápida de concreto',
    guidesHeading: 'Guias práticos de concreto',
    openCalculator: 'Abrir calculadora',
    toolCountUnit: 'calculadoras',
    workflowHeading: 'Ordem recomendada para um projeto de concreto',
    workflow: [
      'Comece pela Calculadora de laje para obter o volume em metros cúbicos com a perda incluída.',
      'Use esse volume na Calculadora de sacos para mistura seca ou na Calculadora de custo para concreto usinado e mão de obra.',
      'Confira a Calculadora de sapatas para pilares e valas, e a Calculadora de peso antes de colocar concreto sobre pátio elevado ou piso.',
    ],
    faqHeading: 'Perguntas sobre as calculadoras de concreto',
    faqs: [
      {
        question: 'Por qual calculadora de concreto começo?',
        answer:
          'Comece pela Calculadora de laje para achar o volume do lançamento e depois use a de sacos, custo, sapatas ou peso conforme o que precisar comprar ou conferir.',
      },
      {
        question: 'Quanto concreto extra devo pedir?',
        answer:
          'Acrescente de 5 a 10 % de perda para lajes e pátios, e um pouco mais em valas ou sapatas irregulares. Informe essa porcentagem na calculadora para que volume e custo já incluam a sobra.',
      },
      {
        question: 'As calculadoras de concreto são gratuitas?',
        answer:
          'Sim. As cinco calculadoras funcionam no navegador sem cadastro, e você pode copiar ou imprimir cada estimativa para o fornecedor.',
      },
    ],
    specs: [
      {
        label: '1 Metro Cúbico (m³)',
        value: '1000 L · 35,31 ft³ · 1,31 yd³',
        note: 'Cobre 10 m² de área com 10 cm de espessura de concreto',
      },
      {
        label: 'Rendimento por saco',
        value: '20 kg ≈ 0,009 m³ · 25 kg ≈ 0,011 m³ · 30 kg ≈ 0,013 m³',
        note: 'Adicione 5–10 % de margem para perdas de nivelamento',
      },
      {
        label: 'Peso específico',
        value: '2320 kg/m³ normal · 2400 kg/m³ armado',
        note: 'Concreto leve estrutural tem cerca de 1760 kg/m³',
      },
    ],
  },
  fr: {
    eyebrow: 'Pôle métier · Suite Béton',
    title: 'Pôle Calculateurs Béton',
    subtitle:
      'Les cinq calculateurs béton MixTally réunis au même endroit : volume de dalle, nombre de sacs prêts à l’emploi, semelles et tubes, poids au m³ et coût du chantier avec aperçu 3D.',
    toolsHeading: 'Choisir un calculateur béton',
    cheatSheetHeading: 'Repères pratiques béton',
    guidesHeading: 'Guides béton et dosage',
    openCalculator: 'Ouvrir le calculateur',
    toolCountUnit: 'calculateurs',
    workflowHeading: 'Ordre conseillé pour un projet béton',
    workflow: [
      'Commencez par le Calculateur de dalle pour obtenir le volume en mètres cubes, marge comprise.',
      'Utilisez ce volume dans le Calculateur de sacs pour le béton prêt à gâcher ou dans le Calculateur de coût pour le béton livré et la main-d’œuvre.',
      'Vérifiez le Calculateur de semelles pour les poteaux et tranchées, puis le Calculateur de poids avant de poser du béton sur une terrasse ou un plancher.',
    ],
    faqHeading: 'Questions sur les calculateurs béton',
    faqs: [
      {
        question: 'Par quel calculateur béton commencer ?',
        answer:
          'Commencez par le Calculateur de dalle pour trouver le volume à couler, puis passez aux sacs, au coût, aux semelles ou au poids selon ce que vous devez acheter ou vérifier.',
      },
      {
        question: 'Quelle quantité de béton en plus commander ?',
        answer:
          'Ajoutez 5 à 10 % de marge pour les dalles et terrasses, et un peu plus pour les tranchées ou semelles irrégulières. Saisissez ce pourcentage dans le calculateur pour inclure la marge dans le volume et le coût.',
      },
      {
        question: 'Les calculateurs béton sont-ils gratuits ?',
        answer:
          'Oui. Les cinq calculateurs fonctionnent dans votre navigateur sans inscription, et vous pouvez copier ou imprimer chaque estimation pour votre fournisseur.',
      },
    ],
    specs: [
      {
        label: '1 Mètre Cube (m³)',
        value: '1000 L · 35,31 ft³ · 1,31 yd³',
        note: 'Couvre 10 m² pour une dalle de 10 cm d’épaisseur',
      },
      {
        label: 'Rendement par sac',
        value: '20 kg ≈ 0,009 m³ · 25 kg ≈ 0,011 m³ · 30 kg ≈ 0,013 m³',
        note: 'Prévoyez 5–10 % de marge pour les écarts de coffrage',
      },
      {
        label: 'Masse volumique',
        value: '2320 kg/m³ courant · 2400 kg/m³ armé',
        note: 'Le béton léger affiche environ 1760 kg/m³',
      },
    ],
  },
  de: {
    eyebrow: 'Fachbereich · Beton-Suite',
    title: 'Beton-Rechner Hub',
    subtitle:
      'Alle fünf Betonrechner von MixTally gebündelt an einem Ort — wechseln Sie nahtlos zwischen Plattenvolumen, Betonsäcken, Fundamenten, Betongewicht und Kostenabschätzung mit 3D-Vorschau.',
    toolsHeading: 'Betonrechner auswählen',
    cheatSheetHeading: 'Beton-Kurzreferenz',
    guidesHeading: 'Beton-Ratgeber & Formeln',
    openCalculator: 'Rechner öffnen',
    toolCountUnit: 'Rechner',
    workflowHeading: 'Empfohlene Reihenfolge für ein Betonprojekt',
    workflow: [
      'Beginnen Sie mit dem Plattenrechner, um das Volumen in Kubikmetern inklusive Reserve zu ermitteln.',
      'Nutzen Sie dieses Volumen im Sackrechner für Trockenbeton oder im Kostenrechner für Fertigbeton und Lohnkosten.',
      'Prüfen Sie den Fundamentrechner für Pfosten und Gräben und den Gewichtsrechner, bevor Beton auf eine Terrasse oder Decke kommt.',
    ],
    faqHeading: 'Fragen zu den Betonrechnern',
    faqs: [
      {
        question: 'Mit welchem Betonrechner fange ich an?',
        answer:
          'Beginnen Sie mit dem Plattenrechner, um das Einbauvolumen zu finden, und wechseln Sie dann je nach Bedarf zu Säcken, Kosten, Fundamenten oder Gewicht.',
      },
      {
        question: 'Wie viel zusätzlichen Beton sollte ich bestellen?',
        answer:
          'Planen Sie 5 bis 10 % Reserve für Platten und Flächen und etwas mehr für unebene Gräben oder Fundamente. Geben Sie den Prozentsatz im Rechner ein, damit Volumen und Kosten die Reserve enthalten.',
      },
      {
        question: 'Sind die Betonrechner kostenlos?',
        answer:
          'Ja. Alle fünf Rechner laufen kostenlos im Browser ohne Anmeldung, und Sie können jede Schätzung für Ihren Lieferanten kopieren oder drucken.',
      },
    ],
    specs: [
      {
        label: '1 Kubikmeter (m³)',
        value: '1000 L · 35,31 ft³ · 1,31 yd³',
        note: 'Reicht für 10 m² Fläche bei 10 cm Plattenstärke',
      },
      {
        label: 'Sack-Ergiebigkeit',
        value: '20 kg ≈ 0,009 m³ · 25 kg ≈ 0,011 m³ · 30 kg ≈ 0,013 m³',
        note: '5–10 % Reserve für Untergrund-Toleranzen einplanen',
      },
      {
        label: 'Betongewicht',
        value: '2320 kg/m³ normal · 2400 kg/m³ bewehrt',
        note: 'Leichtbeton liegt im Schnitt bei 1760 kg/m³',
      },
    ],
  },
};

/** Dedicated Concrete Trade Hub uniting all five concrete calculators cleanly. */
export const ConcreteHubPage: React.FC = () => {
  const { t, locale } = useLocale();
  const toolText = useToolText();
  const copy = HUB_COPY[locale];

  const concreteTools = CONCRETE_HUB_SLUGS.map((slug) =>
    TOOL_REGISTRY.find((tool) => tool.slug === slug),
  ).filter((tool): tool is ToolDefinition => Boolean(tool));

  const guides = CONCRETE_GUIDE_SLUGS.map((slug) => getArticleBySlug(slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
    .map((article) => resolveArticleForLocale(article, locale));

  return (
    <div className="space-y-12 py-2">
      {/* Breadcrumb */}
      <nav
        aria-label={t('common.breadcrumb')}
        className="flex items-center gap-2 text-micro font-mono text-slate-500 flex-wrap"
      >
        <Link to={localizePath(locale, '/')} className="hover:text-accent flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
          <span>{t('common.home')}</span>
        </Link>
        <span>/</span>
        <Link to={localizePath(locale, '/calculators')} className="hover:text-accent">
          {t('common.calculators')}
        </Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-semibold" aria-current="page">
          {copy.title}
        </span>
      </nav>

      {/* Suite Switcher */}
      <ConcreteSuiteBar activeSlug="concrete" />

      {/* Header */}
      <header className="border-b border-paper-300 dark:border-charcoal-750 pb-6 space-y-3">
        <div className="flex items-center gap-2 text-micro font-mono text-accent uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>{copy.eyebrow}</span>
        </div>
        <h1 className="text-display sm:text-display-md font-bold text-slate-900 dark:text-white">
          {copy.title}
        </h1>
        <p className="text-body text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          {copy.subtitle}
        </p>
      </header>

      {/* Concrete Calculators Grid */}
      <section aria-labelledby="concrete-hub-tools-heading" className="space-y-6">
        <div className="flex items-center justify-between">
          <h2
            id="concrete-hub-tools-heading"
            className="text-heading-lg font-bold text-slate-900 dark:text-white flex items-center gap-2"
          >
            <Calculator className="w-5 h-5 text-accent" />
            <span>{copy.toolsHeading}</span>
          </h2>
          <span className="text-micro font-mono text-slate-500">
            {concreteTools.length} {copy.toolCountUnit}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {concreteTools.map((tool) => (
            <Link
              key={tool.slug}
              to={localizePath(locale, `/calculators/${tool.slug}`)}
              className="group rounded-tech-lg overflow-hidden bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 hover:border-accent dark:hover:border-accent shadow-tech-card hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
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
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-tech bg-amber-50 dark:bg-amber-950/50 text-accent flex items-center justify-center border border-amber-200/50 dark:border-amber-800/40">
                      <Box className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>
                        {t(`viz.${tool.visualizationType}` as Parameters<typeof t>[0])}
                      </span>
                    </span>
                  </div>

                  <h3 className="text-heading-md font-bold text-slate-900 dark:text-white mb-2">
                    {toolText(tool.slug, 'name', tool.name)}
                  </h3>
                  <p className="text-caption text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {toolText(tool.slug, 'description', tool.description)}
                  </p>
                </div>

                <div className="pt-4 border-t border-paper-200 dark:border-charcoal-800 flex items-center justify-between text-caption font-semibold text-accent">
                  <span>{copy.openCalculator}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Field Quick Reference Specs */}
      <section
        aria-labelledby="concrete-hub-specs-heading"
        className="p-6 sm:p-8 rounded-tech-lg bg-paper-100 dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-750 space-y-5"
      >
        <h2
          id="concrete-hub-specs-heading"
          className="text-heading-md font-bold text-slate-900 dark:text-white"
        >
          {copy.cheatSheetHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {copy.specs.map((spec) => (
            <div
              key={spec.label}
              className="p-4 rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 space-y-1.5"
            >
              <div className="text-micro font-mono uppercase tracking-wider text-accent font-semibold">
                {spec.label}
              </div>
              <div className="text-body-sm font-mono font-bold text-slate-900 dark:text-white">
                {spec.value}
              </div>
              <p className="text-caption text-slate-600 dark:text-slate-400">{spec.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended workflow */}
      <section
        aria-labelledby="concrete-hub-workflow-heading"
        className="p-6 sm:p-8 rounded-tech-lg bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 space-y-4"
      >
        <h2
          id="concrete-hub-workflow-heading"
          className="text-heading-md font-bold text-slate-900 dark:text-white"
        >
          {copy.workflowHeading}
        </h2>
        <ol className="space-y-2 text-body-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal pl-5">
          {copy.workflow.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>

      {/* Related Concrete Guides */}
      {guides.length > 0 && (
        <section aria-labelledby="concrete-hub-guides-heading" className="space-y-4">
          <h2
            id="concrete-hub-guides-heading"
            className="text-heading-md font-bold text-slate-900 dark:text-white flex items-center gap-2"
          >
            <BookOpen className="w-5 h-5 text-accent" />
            <span>{copy.guidesHeading}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                to={localizePath(locale, `/blog/${guide.slug}`)}
                className="p-4 rounded-tech bg-white dark:bg-charcoal-850 border border-paper-300 dark:border-charcoal-750 hover:border-accent transition-colors flex flex-col justify-between gap-2"
              >
                <div className="text-body-sm font-semibold text-slate-900 dark:text-white leading-snug">
                  {guide.title}
                </div>
                <span className="text-micro font-mono text-accent flex items-center gap-1">
                  <span>{t('blog.readArticle')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Concrete Hub FAQ */}
      <section aria-labelledby="concrete-hub-faq-heading" className="space-y-3">
        <h2
          id="concrete-hub-faq-heading"
          className="text-heading-md font-bold text-slate-900 dark:text-white"
        >
          {copy.faqHeading}
        </h2>
        <div className="space-y-2">
          {copy.faqs.map((item, index) => (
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

      <AdSlot slotId="concrete-hub-footer-ad" />
    </div>
  );
};
