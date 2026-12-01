import { DEFAULT_LOCALE, type LocaleCode } from './i18n/config';

/**
 • Single source of truth for which (locale, basePath) combinations may be
 • indexed by search engines. Everything else stays live but is noindex,follow
 • and is excluded from sitemap.xml.
 */

/** Locales allowed in the index. fr/pt/de are machine-translated and stay out. */
export const INDEXABLE_LOCALES: readonly LocaleCode[] = ['en', 'es'];

/** Legal/boilerplate pages: only the English version is indexable. */
export const ENGLISH_ONLY_PATHS: readonly string[] = [
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/disclaimer',
  '/cookie-policy',
  '/advertising',
];

export function isIndexableRoute(locale: LocaleCode, basePath: string): boolean {
  if (!INDEXABLE_LOCALES.includes(locale)) return false;
  if (locale !== DEFAULT_LOCALE && ENGLISH_ONLY_PATHS.includes(basePath)) return false;
  return true;
}
