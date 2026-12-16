import { describe, it, expect } from 'vitest';
import {
  ENGLISH_ONLY_PATHS,
  INDEXABLE_LOCALES,
  isIndexableRoute,
} from '../src/lib/indexing';
import { buildSeoHeadSpec, getRouteSEO } from '../src/lib/seo';
import { allRouteEntries, sitemapEntries } from '../src/lib/sitemap';

/**
 * Indexability policy (en + es only, legal pages English-only).
 *
 * Everything stays prerendered and reachable, but only indexable routes are
 * `index, follow`, carry an hreflang cluster and appear in sitemap.xml.
 */

const NON_INDEXABLE_LOCALES = ['pt', 'fr', 'de'] as const;
const INDEXABLE_BASE_PATHS = ['/', '/calculators', '/guides', '/blog'] as const;

describe('isIndexableRoute', () => {
  it('allows only en and es, with legal/boilerplate pages English-only', () => {
    expect(INDEXABLE_LOCALES).toEqual(['en', 'es']);

    for (const basePath of INDEXABLE_BASE_PATHS) {
      expect(isIndexableRoute('en', basePath), basePath).toBe(true);
      expect(isIndexableRoute('es', basePath), basePath).toBe(true);
      for (const locale of NON_INDEXABLE_LOCALES) {
        expect(isIndexableRoute(locale, basePath), `${locale} ${basePath}`).toBe(false);
      }
    }

    for (const basePath of ENGLISH_ONLY_PATHS) {
      expect(isIndexableRoute('en', basePath), basePath).toBe(true);
      expect(isIndexableRoute('es', basePath), basePath).toBe(false);
      for (const locale of NON_INDEXABLE_LOCALES) {
        expect(isIndexableRoute(locale, basePath), `${locale} ${basePath}`).toBe(false);
      }
    }
  });
});

describe('robots directives follow the policy', () => {
  it('marks indexable routes index, follow and non-indexable ones noindex, follow', () => {
    expect(buildSeoHeadSpec(getRouteSEO('/')).robots).toBe('index, follow');
    expect(buildSeoHeadSpec(getRouteSEO('/es/blog')).robots).toBe('index, follow');

    expect(buildSeoHeadSpec(getRouteSEO('/pt/privacy')).robots).toBe('noindex, follow');
    expect(buildSeoHeadSpec(getRouteSEO('/es/privacy')).robots).toBe('noindex, follow');
    expect(buildSeoHeadSpec(getRouteSEO('/de/calculators')).robots).toBe('noindex, follow');
    expect(buildSeoHeadSpec(getRouteSEO('/fr/blog')).robots).toBe('noindex, follow');
  });
});

describe('hreflang follows the policy', () => {
  it('advertises the en/es/x-default cluster on an indexable route', () => {
    const hreflangs = buildSeoHeadSpec(getRouteSEO('/')).hreflangs;

    expect(hreflangs.map((entry) => entry.hreflang)).toEqual(['en', 'es', 'x-default']);
    expect(hreflangs.map((entry) => entry.href)).toEqual([
      'https://mixtally.com/',
      'https://mixtally.com/es/',
      'https://mixtally.com/',
    ]);
  });

  it('advertises no hreflang at all on non-indexable routes', () => {
    const paths = [
      '/pt/privacy',
      '/es/privacy',
      '/pt/calculators',
      '/de/blog',
      '/fr/guides',
    ];
    for (const path of paths) {
      expect(getRouteSEO(path).alternates, path).toEqual([]);
      expect(buildSeoHeadSpec(getRouteSEO(path)).hreflangs, path).toEqual([]);
    }
  });
});

describe('the 404 stays out of the index entirely', () => {
  it('uses noindex, nofollow with no canonical and no hreflang', () => {
    const spec = buildSeoHeadSpec(getRouteSEO('/definitely-not-a-page'));

    expect(spec.robots).toBe('noindex, nofollow');
    expect(spec.canonicalUrl).toBeUndefined();
    expect(spec.hreflangs).toEqual([]);
  });
});

describe('sitemap vs prerender route sets', () => {
  it('publishes exactly the indexable routes in the sitemap while prerender keeps all of them', () => {
    const entries = sitemapEntries();
    const all = allRouteEntries();

    expect(all).toHaveLength(146);
    expect(entries).toHaveLength(52);
    expect(entries.every((entry) => isIndexableRoute(entry.locale, entry.basePath))).toBe(true);
    expect(new Set(entries.map((entry) => `${entry.locale}:${entry.basePath}`))).toEqual(
      new Set(
        all
          .filter((entry) => isIndexableRoute(entry.locale, entry.basePath))
          .map((entry) => `${entry.locale}:${entry.basePath}`),
      ),
    );
  });

  it('keeps every non-indexable locale home and legal path out of the sitemap URLs', () => {
    const urls = sitemapEntries().map((entry) => entry.url);

    expect(urls).toContain('https://mixtally.com/');
    expect(urls).toContain('https://mixtally.com/es/');
    expect(urls).not.toContain('https://mixtally.com/pt/');
    expect(urls).not.toContain('https://mixtally.com/fr/');
    expect(urls).not.toContain('https://mixtally.com/de/');
    expect(urls).not.toContain('https://mixtally.com/es/privacy');
    for (const url of urls) {
      expect(url, url).not.toMatch(/\/(pt|fr|de)(\/|$)/);
    }
  });
});
