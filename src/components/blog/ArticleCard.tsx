import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useLocale } from '../../lib/i18n/context';
import { localizePath } from '../../lib/i18n/routing';
import type { LocaleCode } from '../../lib/i18n/config';
import { articleBasePath } from '../../lib/blog/registry';
import type { ArticleDefinition } from '../../lib/blog/types';
import { CATEGORY_LABEL_KEYS } from './CategoryFilter';

/**
 * Month names and field order are held explicitly instead of going through
 * `Intl.DateTimeFormat`, so a Node build and a browser always render the same
 * string for the same date — no ICU-version drift between prerendered HTML and
 * hydrated output.
 */
const MONTHS: Record<LocaleCode, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  de: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'],
};

/** Day-first ordering for every locale except English. */
const DAY_FIRST: Record<LocaleCode, boolean> = {
  en: false,
  es: true,
  pt: true,
  fr: true,
  de: true,
};

/** Deterministic localized rendering of an ISO `YYYY-MM-DD` date. */
export function formatArticleDate(iso: string, locale: LocaleCode): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;

  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const month = MONTHS[locale]?.[monthIndex] ?? MONTHS.en[monthIndex];
  const dayText = String(day);

  return DAY_FIRST[locale] ? `${dayText} ${month} ${year}` : `${month} ${dayText}, ${year}`;
}

interface ArticleCardProps {
  article: ArticleDefinition;
  /** Renders the wide lead treatment used at the top of the listing. */
  featured?: boolean;
}

/** Listing card for one article: image, category, date, excerpt and link. */
export const ArticleCard: React.FC<ArticleCardProps> = ({ article, featured = false }) => {
  const { t, locale } = useLocale();
  const href = localizePath(locale, articleBasePath(article.slug));
  const published = formatArticleDate(article.publishedAt, locale);

  if (featured) {
    return (
      <article className="group grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] overflow-hidden rounded-tech-lg border border-paper-300 dark:border-charcoal-750 bg-white dark:bg-charcoal-850 shadow-tech-card transition-all hover:border-accent/60 hover:shadow-md">
        <Link
          to={href}
          tabIndex={-1}
          aria-hidden="true"
          className="relative flex items-center justify-center overflow-hidden bg-paper-100 dark:bg-charcoal-900 aspect-[3/2] border-b lg:border-b-0 lg:border-r border-paper-200 dark:border-charcoal-750"
        >
          <img
            src={article.image.src}
            alt=""
            width={article.image.width}
            height={article.image.height}
            loading="eager"
            decoding="async"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-center gap-3 p-6 lg:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-micro font-mono uppercase tracking-wider">
            <span className="inline-flex items-center rounded-tech bg-accent/10 px-2 py-0.5 text-accent font-semibold">
              {t(CATEGORY_LABEL_KEYS[article.category])}
            </span>
            <span className="text-slate-500 dark:text-slate-400">{published}</span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Clock className="w-3 h-3" />
              {t('blog.readingTime', { minutes: article.readingTimeMinutes })}
            </span>
          </div>

          <h2 className="text-heading-lg font-bold text-slate-900 dark:text-white leading-snug">
            <Link to={href} className="hover:text-accent transition-colors">
              {article.title}
            </Link>
          </h2>

          <p className="text-caption text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>

          <Link
            to={href}
            className="mt-2 inline-flex items-center gap-1.5 text-caption font-mono font-medium text-accent hover:underline"
          >
            {t('blog.readArticle')} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-tech-lg border border-paper-300 dark:border-charcoal-750 bg-white dark:bg-charcoal-850 shadow-tech-card transition-all hover:border-accent/60 hover:shadow-md">
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative flex items-center justify-center overflow-hidden bg-paper-100 dark:bg-charcoal-900 aspect-[3/2] border-b border-paper-200 dark:border-charcoal-750"
      >
        <img
          src={article.image.src}
          alt=""
          width={article.image.width}
          height={article.image.height}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-micro font-mono uppercase tracking-wider">
          <span className="text-accent font-semibold">{t(CATEGORY_LABEL_KEYS[article.category])}</span>
          <span className="text-slate-500 dark:text-slate-400">{published}</span>
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Clock className="w-3 h-3" />
            {t('blog.readingTime', { minutes: article.readingTimeMinutes })}
          </span>
        </div>

        <h2 className="text-heading-md font-bold text-slate-900 dark:text-white leading-snug">
          <Link to={href} className="hover:text-accent transition-colors">
            {article.title}
          </Link>
        </h2>

        <p className="text-caption text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>

        <Link
          to={href}
          className="mt-auto inline-flex items-center gap-1.5 pt-2 text-caption font-mono font-medium text-accent hover:underline"
        >
          {t('blog.readArticle')} <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
};
