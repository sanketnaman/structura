import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDocument,
  defaultPrerenderPaths,
  outputPathFor,
  prerender,
  resolveOutputPath,
  unescapeHtml,
  type PrerenderResult,
} from '../scripts/prerender';
import { render } from '../src/entry-server';
import { sitemapEntries, allRouteEntries } from '../src/lib/sitemap';
import { isIndexableRoute } from '../src/lib/indexing';
import { buildSeoHeadSpec, getRouteSEO } from '../src/lib/seo';
import { buildStructuredDataSchemas } from '../src/lib/structuredData';
import { getLocaleDefinition } from '../src/lib/i18n/config';
import { parseLocalePath } from '../src/lib/i18n/routing';
import { translate } from '../src/lib/i18n/translate';
import {
  ARTICLE_REGISTRY,
  getArticleBySlug,
  hasArticleTranslation,
  hasFullArticleTranslationSet,
  resolveArticleForLocale,
} from '../src/lib/blog/registry';
import { BRICK_FAQ_QUESTION_KEYS } from '../src/lib/calculators/brick/faq';

/**
 * Phase 4H-2 — static prerendering of every route.
 *
 * Generates the full output twice into OS temp directories (never the
 * repo), then validates every generated document: exact file set and
 * paths, localized head metadata, hreflang/robots/canonical, og/twitter
 * image tags, JSON-LD, real body content, no SPA shells, no /en/, no dev
 * URLs, no duplicate tags, and byte-identical determinism across repeated
 * generation.
 *
 * The path list is every registered route: 14 page routes plus the 4
 * articles (3 full translations + 1 Spanish-only), each across the 5
 * locales. The Spanish-only article only produces `/es/blog/...`, so
 * 85 + 1 = 86. Prerender keeps all of them even though sitemap.xml now
 * lists only the indexable en/es subset.
 */

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Template shaped exactly like a built dist/index.html (hashed assets). */
function makeFixtureTemplate(): string {
  const source = readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
  const fixture = source
    .replace(
      '<script type="module" src="/src/main.tsx"></script>',
      '<script type="module" crossorigin src="/assets/index-fixture.js"></script>',
    )
    .replace(
      '</head>',
      '    <link rel="stylesheet" crossorigin href="/assets/index-fixture.css">\n  </head>',
    );
  if (fixture.includes('/src/main.tsx') || !fixture.includes('/assets/index-fixture.js')) {
    throw new Error('Fixture template failed: index.html structure changed unexpectedly');
  }
  return fixture;
}

function listHtmlFiles(dir: string, prefix = ''): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(path.join(dir, prefix), { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...listHtmlFiles(dir, rel));
    else if (entry.name.endsWith('.html')) out.push(rel);
  }
  return out.sort();
}

function countMatches(value: string, regex: RegExp): number {
  return (value.match(regex) ?? []).length;
}

function extract(html: string, regex: RegExp): string | null {
  const match = html.match(regex);
  return match ? match[1] : null;
}

function extractMeta(html: string, attr: 'name' | 'property', key: string): string | null {
  const raw = extract(html, new RegExp(`<meta\\s+${attr}="${key}"\\s+content="([^"]*)"`));
  return raw === null ? null : unescapeHtml(raw);
}

function extractTitle(html: string): string | null {
  const raw = extract(html, /<title>([\s\S]*?)<\/title>/);
  return raw === null ? null : unescapeHtml(raw);
}

function extractHreflangs(html: string): { hreflang: string; href: string }[] {
  const out: { hreflang: string; href: string }[] = [];
  const regex = /<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/g;
  for (const match of html.matchAll(regex)) {
    out.push({ hreflang: match[1], href: unescapeHtml(match[2]) });
  }
  return out;
}

function extractRootContent(html: string): string {
  const start = html.indexOf('<div id="root">');
  const end = html.indexOf('</body>');
  if (start === -1 || end === -1) throw new Error('Document is missing root div or </body>');
  return html.slice(start, end);
}

function extractTaggedJsonLd(html: string): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [];
  const regex = /<script type="application\/ld\+json" data-mixtally-ld="true">([\s\S]*?)<\/script>/g;
  for (const match of html.matchAll(regex)) {
    out.push(JSON.parse(match[1]) as Record<string, unknown>);
  }
  return out;
}

const fixtureTemplate = makeFixtureTemplate();
const urlPaths = defaultPrerenderPaths();

interface Expectation {
  urlPath: string;
  outputPath: string;
  htmlLang: string;
  title: string;
  description: string;
  robots: string;
  canonicalUrl?: string;
  hreflangs: { hreflang: string; href: string }[];
  taggedSchemas: number;
  /** og:title/description/type/site_name[/url] plus 4 image tags when present. */
  ogCount: number;
  /** twitter:card/title/description plus 2 image tags when present. */
  twitterCount: number;
  /** True for `/blog/<slug>` documents in any locale. */
  isArticle: boolean;
  /** True for `/blog` listing documents. */
  isListing: boolean;
}

const ARTICLE_PATH_PATTERN = /\/blog\/[^/]+$/;

const expectations: Expectation[] = urlPaths.map((urlPath) => {
  const seo = getRouteSEO(urlPath);
  const spec = buildSeoHeadSpec(seo);
  const hasImage = spec.og.image !== undefined;
  return {
    urlPath,
    outputPath: outputPathFor(urlPath),
    htmlLang: spec.htmlLang,
    title: spec.title,
    description: spec.description,
    robots: spec.robots,
    canonicalUrl: spec.canonicalUrl,
    hreflangs: spec.hreflangs,
    taggedSchemas: buildStructuredDataSchemas(urlPath).length,
    ogCount: (spec.og.url !== undefined ? 5 : 4) + (hasImage ? 4 : 0),
    twitterCount: 3 + (hasImage ? 2 : 0),
    isArticle: ARTICLE_PATH_PATTERN.test(urlPath),
    isListing: /\/blog\/?$/.test(urlPath),
  };
});

let outDirA: string;
let outDirB: string;
let resultA: PrerenderResult;

const documents = new Map<string, string>();
function docFor(urlPath: string): string {
  const cached = documents.get(urlPath);
  if (cached !== undefined) return cached;
  const rel = outputPathFor(urlPath);
  const content = readFileSync(path.join(outDirA, ...rel.split('/')), 'utf8');
  documents.set(urlPath, content);
  return content;
}

beforeAll(() => {
  outDirA = mkdtempSync(path.join(tmpdir(), 'mixtally-prerender-a-'));
  outDirB = mkdtempSync(path.join(tmpdir(), 'mixtally-prerender-b-'));
  resultA = prerender({ templateHtml: fixtureTemplate, outDir: outDirA, render });
  for (const expectation of expectations) {
    documents.set(expectation.urlPath, readFileSync(
      path.join(outDirA, ...expectation.outputPath.split('/')),
      'utf8',
    ));
  }
}, 240_000);

afterAll(() => {
  rmSync(outDirA, { recursive: true, force: true });
  rmSync(outDirB, { recursive: true, force: true });
});

describe('route enumeration and output paths', () => {
  it('enumerates all 86 prerender routes with unique output paths (85 + 1 new es-only blog post)', () => {
    // Prerender builds every route; only the indexable subset reaches the sitemap.
    expect(allRouteEntries()).toHaveLength(86);
    expect(sitemapEntries()).toHaveLength(28);
    expect(urlPaths).toHaveLength(86);
    expect(new Set(urlPaths).size).toBe(86);
    expect(new Set(expectations.map((e) => e.outputPath)).size).toBe(86);
    expect(resultA.count).toBe(86);
    expect(expectations.filter((e) => e.isArticle)).toHaveLength(16);
    expect(expectations.filter((e) => e.isListing)).toHaveLength(5);
  });

  it('maps every spec example to its exact output path', () => {
    expect(outputPathFor('/')).toBe('index.html');
    expect(outputPathFor('/calculators')).toBe('calculators.html');
    expect(outputPathFor('/es/')).toBe('es/index.html');
    expect(outputPathFor('/es')).toBe('es/index.html');
    expect(outputPathFor('/es/calculators/concrete-slab-calculator')).toBe(
      'es/calculators/concrete-slab-calculator.html',
    );
    expect(outputPathFor('/pt/privacy')).toBe('pt/privacy.html');
    expect(outputPathFor('/de/calculators/paint-calculator')).toBe(
      'de/calculators/paint-calculator.html',
    );
  });

  it('generates exactly those files on disk, nothing missing or extra', () => {
    const onDisk = listHtmlFiles(outDirA);
    const expectedSet = [...expectations.map((e) => e.outputPath), '404.html'].sort();
    expect(onDisk).toEqual(expectedSet);
    expect(resultA.notFoundFile).toBe('404.html');
    expect(existsSync(path.join(outDirA, 'index.html'))).toBe(true);
    expect(existsSync(path.join(outDirA, '404.html'))).toBe(true);
    expect(existsSync(path.join(outDirA, 'es', 'index.html'))).toBe(true);
    expect(existsSync(path.join(outDirA, 'pt', 'privacy.html'))).toBe(true);
    expect(existsSync(path.join(outDirA, 'de', 'calculators', 'paint-calculator.html'))).toBe(true);
    expect(existsSync(path.join(outDirA, 'es', 'calculators', 'concrete-slab-calculator.html'))).toBe(true);
  });

  it('never generates /en/ output', () => {
    for (const rel of listHtmlFiles(outDirA)) {
      expect(rel.startsWith('en/') || rel.includes('/en/')).toBe(false);
    }
    expect(() => outputPathFor('/en/privacy')).toThrow(/\/en\//);
    expect(() => outputPathFor('/en')).toThrow(/\/en\//);
  });

  it('rejects every path that could escape dist', () => {
    expect(() => outputPathFor('../secret')).toThrow(/absolute/);
    expect(() => outputPathFor('/pt/../../etc/passwd')).toThrow(/Unsafe/);
    expect(() => outputPathFor('/pt/./privacy')).toThrow(/Unsafe/);
    expect(() => outputPathFor('/pt/privacy/..')).toThrow(/Unsafe/);
    expect(() => resolveOutputPath(outDirA, '../escape.html')).toThrow(/escapes/);
    expect(resolveOutputPath(outDirA, 'a/b.html')).toBe(
      path.resolve(outDirA, 'a', 'b.html'),
    );
  });
});

describe('head validation for all 86 documents', () => {
  it('matches the pure builders: lang, title, description, robots, canonical, hreflang', () => {
    const failures: string[] = [];
    for (const expectation of expectations) {
      const html = docFor(expectation.urlPath);
      const lang = extract(html, /<html lang="([^"]*)">/);
      const canonical = extract(html, /<link\s+rel="canonical"\s+href="([^"]*)"/);

      if (lang !== expectation.htmlLang) {
        failures.push(`${expectation.urlPath}: lang ${lang} !== ${expectation.htmlLang}`);
      }
      if (extractTitle(html) !== expectation.title) {
        failures.push(`${expectation.urlPath}: title mismatch (${extractTitle(html)})`);
      }
      if (extractMeta(html, 'name', 'description') !== expectation.description) {
        failures.push(`${expectation.urlPath}: description mismatch`);
      }
      if (extractMeta(html, 'name', 'robots') !== expectation.robots) {
        failures.push(`${expectation.urlPath}: robots mismatch`);
      }
      if (canonical !== (expectation.canonicalUrl ? unescapeHtml(expectation.canonicalUrl) : null)) {
        failures.push(`${expectation.urlPath}: canonical ${canonical} !== ${expectation.canonicalUrl}`);
      }
      const hreflangs = extractHreflangs(html);
      if (JSON.stringify(hreflangs) !== JSON.stringify(expectation.hreflangs)) {
        failures.push(`${expectation.urlPath}: hreflang set mismatch (${hreflangs.length} entries)`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('has exactly one of every managed tag per document (no duplicates, none missing)', () => {
    const failures: string[] = [];
    for (const expectation of expectations) {
      const html = docFor(expectation.urlPath);
      const checks: [string, number, number][] = [
        ['<title>', countMatches(html, /<title>/g), 1],
        ['meta description', countMatches(html, /<meta\s+name="description"\s+content=/g), 1],
        ['meta robots', countMatches(html, /<meta\s+name="robots"\s+content=/g), 1],
        ['canonical', countMatches(html, /<link\s+rel="canonical"\s+href=/g), 1],
        ['og:* total', countMatches(html, /<meta\s+property="og:/g), expectation.ogCount],
        ['og:url', countMatches(html, /<meta\s+property="og:url"\s+content=/g), 1],
        [
          'twitter:* total',
          countMatches(html, /<meta\s+name="twitter:/g),
          expectation.twitterCount,
        ],
        [
          'hreflang',
          countMatches(html, /<link\s+rel="alternate"\s+hreflang=/g),
          expectation.hreflangs.length,
        ],
        ['site-level JSON-LD', countMatches(html, /<script type="application\/ld\+json">/g), 1],
        [
          'route JSON-LD',
          countMatches(html, /<script type="application\/ld\+json" data-mixtally-ld="true">/g),
          expectation.taggedSchemas,
        ],
      ];
      for (const [label, actual, wanted] of checks) {
        if (actual !== wanted) {
          failures.push(`${expectation.urlPath}: ${label} count ${actual} !== ${wanted}`);
        }
      }
      const htmlLangCount = countMatches(html, /<html lang=/g);
      if (htmlLangCount !== 1) failures.push(`${expectation.urlPath}: <html lang> count ${htmlLangCount}`);
    }
    expect(failures).toEqual([]);
  });

  it('advertises only the indexable hreflang cluster on every document', () => {
    const failures: string[] = [];
    for (const expectation of expectations) {
      const html = docFor(expectation.urlPath);
      const hreflangs = extractHreflangs(html);
      const { locale, basePath } = parseLocalePath(expectation.urlPath);

      // Cluster members are the indexable locales (en, es) that actually
      // exist for this path; fewer than two survivors means no cluster.
      // A cluster is published only when the document's own route is
      // indexable — noindex documents never advertise hreflang.
      const members = (['en', 'es'] as const).filter((code) => {
        if (!isIndexableRoute(code, basePath)) return false;
        if (!expectation.isArticle) return true;
        const article = getArticleBySlug(basePath.slice('/blog/'.length));
        return article !== undefined && hasArticleTranslation(article, code);
      });
      const localeIsMember = members.some((code) => code === locale);
      const clusterPublished =
        isIndexableRoute(locale, basePath) && members.length >= 2;
      const expectedHreflangCount = clusterPublished ? members.length + 1 : 0;

      if (hreflangs.length !== expectedHreflangCount) {
        failures.push(`${expectation.urlPath}: ${hreflangs.length} hreflang entries (expected ${expectedHreflangCount})`);
      }
      const self = hreflangs.find(
        (entry) => entry.hreflang === getLocaleDefinition(locale).hreflang,
      );
      if (expectedHreflangCount > 0) {
        if (localeIsMember && self?.href !== expectation.canonicalUrl) {
          failures.push(`${expectation.urlPath}: self alternate ${self?.href} !== canonical`);
        }
        if (!localeIsMember && self !== undefined) {
          failures.push(`${expectation.urlPath}: ${locale} claims a self alternate while noindex`);
        }
        const xDefault = hreflangs.find((entry) => entry.hreflang === 'x-default')?.href;
        if (xDefault !== `https://mixtally.com${basePath}`) {
          failures.push(`${expectation.urlPath}: x-default ${xDefault}`);
        }
      }
      for (const entry of hreflangs) {
        if (entry.href.includes('/en/')) {
          failures.push(`${expectation.urlPath}: /en/ leaked into ${entry.hreflang}`);
        }
      }
      if (expectation.isArticle && expectedHreflangCount > 0) {
        const bodyLang = getLocaleDefinition(locale).htmlLang;
        if (!html.includes(`<article lang="${bodyLang}"`)) {
          failures.push(`${expectation.urlPath}: article body is not marked lang="${bodyLang}"`);
        }
      }
    }
    expect(failures).toEqual([]);
  });

  it('emits og/twitter image tags on every article and on no other route', () => {
    const failures: string[] = [];
    for (const expectation of expectations) {
      const html = docFor(expectation.urlPath);
      const ogImage = extractMeta(html, 'property', 'og:image');
      const twitterImage = extractMeta(html, 'name', 'twitter:image');

      if (expectation.isArticle) {
        const article = ARTICLE_REGISTRY.find((entry) =>
          expectation.urlPath.endsWith(`/blog/${entry.slug}`),
        );
        if (!article) {
          failures.push(`${expectation.urlPath}: no registry entry for the article`);
          continue;
        }
        if (ogImage !== `https://mixtally.com${article.ogImage.src}`) {
          failures.push(`${expectation.urlPath}: og:image ${ogImage}`);
        }
        if (extractMeta(html, 'property', 'og:image:width') !== String(article.ogImage.width)) {
          failures.push(`${expectation.urlPath}: og:image:width wrong`);
        }
        if (extractMeta(html, 'property', 'og:image:height') !== String(article.ogImage.height)) {
          failures.push(`${expectation.urlPath}: og:image:height wrong`);
        }
        if (extractMeta(html, 'property', 'og:type') !== 'article') {
          failures.push(`${expectation.urlPath}: og:type is not article`);
        }
        if (twitterImage !== ogImage) {
          failures.push(`${expectation.urlPath}: twitter:image ${twitterImage}`);
        }
      } else if (ogImage !== null || twitterImage !== null) {
        failures.push(`${expectation.urlPath}: unexpected social image`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('contains no localhost, Worker dev, port or Vite dev URLs', () => {
    // The port pattern only matches a port that follows a URL scheme, so a
    // four-digit number inside JSON-LD (e.g. an og:image width) never trips it.
    const forbidden = /localhost|127\.0\.0\.1|:\/\/[^"'\s]*:\d{4}\b|workers\.dev|\/src\//;
    const failures: string[] = [];
    for (const expectation of expectations) {
      const html = docFor(expectation.urlPath);
      const match = html.match(forbidden);
      if (match) failures.push(`${expectation.urlPath}: forbidden URL fragment "${match[0]}"`);
    }
    expect(failures).toEqual([]);
  });

  it('contains no /en/ links and no empty SPA root shell in any document', () => {
    const failures: string[] = [];
    for (const expectation of expectations) {
      const html = docFor(expectation.urlPath);
      const root = extractRootContent(html);
      const anchors = countMatches(root, /<a\s[^>]*href=/g);

      if (html.includes('href="/en/')) failures.push(`${expectation.urlPath}: /en/ link present`);
      if (!root.includes('<h1')) failures.push(`${expectation.urlPath}: no <h1> in body`);
      if (root.length < 3_000) {
        failures.push(`${expectation.urlPath}: root body only ${root.length} chars (SPA shell?)`);
      }
      if (anchors < 10) {
        failures.push(`${expectation.urlPath}: only ${anchors} internal anchors`);
      }
    }
    expect(failures).toEqual([]);
  });
});

describe('JSON-LD content for all 86 documents', () => {
  it('emits exactly the builder schemas, parseable and with correct localized URLs', () => {
    const failures: string[] = [];
    for (const expectation of expectations) {
      const html = docFor(expectation.urlPath);
      let schemas: Record<string, unknown>[];
      try {
        schemas = extractTaggedJsonLd(html);
      } catch (error) {
        failures.push(`${expectation.urlPath}: unparseable JSON-LD (${(error as Error).message})`);
        continue;
      }
      const wanted = buildStructuredDataSchemas(expectation.urlPath);
      if (schemas.length !== wanted.length) {
        failures.push(`${expectation.urlPath}: ${schemas.length} JSON-LD scripts !== ${wanted.length}`);
        continue;
      }
      if (JSON.stringify(schemas) !== JSON.stringify(wanted)) {
        failures.push(`${expectation.urlPath}: JSON-LD content differs from builder output`);
      }
      const { locale } = parseLocalePath(expectation.urlPath);
      const app = schemas.find((s) => s['@type'] === 'WebApplication');
      if (app && typeof app.url === 'string' && locale !== 'en' && app.url.includes('/en/')) {
        failures.push(`${expectation.urlPath}: localized JSON-LD URL contains /en/`);
      }
    }
    expect(failures).toEqual([]);
  });
});

describe('representative routes (all five locales)', () => {
  it('/ — English home', () => {
    const html = docFor('/');
    expect(extractTitle(html)).toBe('MixTally — Construction Calculators & 3D Estimation Tools');
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('en');
    expect(extractRootContent(html)).toContain(translate('en', 'hero.titleLine1'));
    expect(extractRootContent(html)).toContain('href="/privacy"');
    const schemas = extractTaggedJsonLd(html);
    expect(schemas).toHaveLength(1);
    expect(schemas[0]['@type']).toBe('WebSite');
    expect(schemas[0].url).toBe('https://mixtally.com/');
  });

  it('/es/ — Spanish home', () => {
    const html = docFor('/es');
    expect(extractTitle(html)).toBe(
      'MixTally — Calculadoras de construcción 3D',
    );
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('es');
    expect(extractRootContent(html)).toContain(translate('es', 'hero.titleLine1'));
    expect(extractRootContent(html)).toContain('href="/es/privacy"');
    expect(html).not.toContain('href="/en/');
    expect(extractMeta(html, 'property', 'og:url')).toBe('https://mixtally.com/es/');
  });

  it('/pt/privacy — Portuguese legal page', () => {
    const html = docFor('/pt/privacy');
    expect(extractTitle(html)).toBe('Política de privacidade — MixTally');
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('pt-BR');
    // English-only legal page: the Portuguese copy stays live but out of the index.
    expect(extractMeta(html, 'name', 'robots')).toBe('noindex, follow');
    expect(extractRootContent(html)).toContain(translate('pt', 'privacy.title'));
    expect(extractRootContent(html)).toContain('href="/pt/');
    expect(extractRootContent(html)).not.toContain('href="/privacy"');
    expect(extractTaggedJsonLd(html)).toHaveLength(0);
    // Fewer than two indexable locales survive for /privacy: no cluster.
    expect(extractHreflangs(html)).toEqual([]);
  });

  it('/fr/calculators/paint-calculator — French calculator', () => {
    const html = docFor('/fr/calculators/paint-calculator');
    expect(extractTitle(html)).toBe(
      'Calcul de peinture par m² : litres | MixTally',
    );
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('fr');
    const root = extractRootContent(html);
    expect(root).toContain(translate('fr', 'nav.paintCalculator'));
    expect(root).toContain(translate('fr', 'scene.resetView'));
    expect(root).toContain('href="/fr/');
    const schemas = extractTaggedJsonLd(html);
    expect(schemas.map((s) => s['@type'])).toEqual(['WebApplication', 'BreadcrumbList']);
    expect(schemas[0].url).toBe('https://mixtally.com/fr/calculators/paint-calculator');
  });

  it('/de/calculators/concrete-slab-calculator — German 3D calculator', () => {
    const html = docFor('/de/calculators/concrete-slab-calculator');
    expect(extractTitle(html)).toBe(
      'Betonbedarf berechnen: Platte in m³ & Säcke | MixTally',
    );
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('de');
    const root = extractRootContent(html);
    expect(root).toContain(translate('de', 'nav.concreteSlabCalculator'));
    expect(root).toContain(translate('de', 'scene.resetView'));
    expect(root).toContain('href="/de/');
    const schemas = extractTaggedJsonLd(html);
    expect(schemas.map((s) => s['@type'])).toEqual([
      'WebApplication',
      'BreadcrumbList',
      'FAQPage',
    ]);
    const faq = schemas[2] as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(3);
    const breadcrumb = schemas[1] as { itemListElement: { item: string }[] };
    expect(breadcrumb.itemListElement[2].item).toBe(
      'https://mixtally.com/de/calculators/concrete-slab-calculator',
    );
  });

  it('/calculators/brick-mortar-calculator — English 3D calculator', () => {
    const html = docFor('/calculators/brick-mortar-calculator');
    expect(extractTitle(html)).toBe('Brick Calculator — Bricks & Mortar Estimate | MixTally');
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('en');
    const root = extractRootContent(html);
    expect(root).toContain(translate('en', 'brick.h1'));
    expect(root).toContain(translate('en', 'scene.resetView'));
    expect(root).toContain('href="/privacy"');
    const schemas = extractTaggedJsonLd(html);
    expect(schemas.map((s) => s['@type'])).toEqual([
      'WebApplication',
      'BreadcrumbList',
      'FAQPage',
    ]);
    const faq = schemas[2] as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(BRICK_FAQ_QUESTION_KEYS.length);
  });
});

describe('blog documents (listing, localized listing, English article, localized article)', () => {
  const article = ARTICLE_REGISTRY[0];
  const articlePath = `/blog/${article.slug}`;

  it('/blog — English listing with crawlable category anchors', () => {
    const html = docFor('/blog');
    expect(extractTitle(html)).toBe('Construction Blog — MixTally');
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('en');
    expect(extractMeta(html, 'name', 'robots')).toBe('index, follow');
    expect(extractHreflangs(html)).toHaveLength(3);

    const root = extractRootContent(html);
    expect(root).toContain(translate('en', 'blog.title'));
    expect(root).toContain(`href="/blog?category=concrete"`);
    expect(root).toContain(`href="${articlePath}"`);

    expect(extractTaggedJsonLd(html).map((schema) => schema['@type'])).toEqual([
      'BreadcrumbList',
    ]);
  });

  it('/es/blog — localized listing chrome, English-path canonical, full hreflang', () => {
    const html = docFor('/es/blog');
    expect(extractTitle(html)).toBe('Blog de construcción — MixTally');
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('es');
    expect(unescapeHtml(extract(html, /<link\s+rel="canonical"\s+href="([^"]*)"/) ?? '')).toBe(
      'https://mixtally.com/es/blog',
    );
    expect(extractHreflangs(html)).toHaveLength(3);
    expect(extractRootContent(html)).toContain(translate('es', 'blog.title'));
  });

  it(`${articlePath} — English article with Article JSON-LD and full hreflang`, () => {
    const html = docFor(articlePath);
    expect(extractTitle(html)).toBe(`${article.title} — MixTally`);
    expect(extractMeta(html, 'name', 'robots')).toBe('index, follow');
    expect(extractMeta(html, 'property', 'og:type')).toBe('article');
    expect(unescapeHtml(extract(html, /<link\s+rel="canonical"\s+href="([^"]*)"/) ?? '')).toBe(
      `https://mixtally.com${articlePath}`,
    );
    expect(extractHreflangs(html)).toHaveLength(3);

    const root = extractRootContent(html);
    expect(root).toContain('<article lang="en"');
    expect(root).toContain(article.title);
    expect(root).toContain('id="volume-formula"');

    expect(extractTaggedJsonLd(html).map((schema) => schema['@type'])).toEqual([
      'Article',
      'BreadcrumbList',
    ]);
  });

  it(`/de${articlePath} — localized article with its own canonical, body and hreflang`, () => {
    const html = docFor(`/de${articlePath}`);
    const localized = resolveArticleForLocale(article, 'de');

    expect(extractTitle(html)).toBe(`${localized.title} — MixTally`);
    expect(extractMeta(html, 'name', 'description')).toBe(localized.description);
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('de');
    expect(unescapeHtml(extract(html, /<link\s+rel="canonical"\s+href="([^"]*)"/) ?? '')).toBe(
      `https://mixtally.com/de${articlePath}`,
    );
    // de is out of the index, so the localized article advertises no cluster.
    expect(extractHreflangs(html)).toHaveLength(0);

    const root = extractRootContent(html);
    expect(root).toContain('<article lang="de"');
    expect(root).toContain(localized.title);
    expect(root).toContain('id="volume-formula"');
    expect(root).toContain(translate('de', 'blog.backToListing'));
    expect(root).toContain('href="/de/blog"');

    const schemas = extractTaggedJsonLd(html);
    expect(schemas.map((schema) => schema['@type'])).toEqual(['Article', 'BreadcrumbList']);
    expect(schemas[0]['headline']).toBe(localized.title);
  });
});

describe('locale-home documents use the trailing-slash URL everywhere', () => {
  const HOMES = ['es', 'pt', 'fr', 'de'] as const;

  it('matches canonical, og:url, hreflang and sitemap for every locale home document', () => {
    const sitemapUrls = new Set(sitemapEntries().map((entry) => entry.url));
    const failures: string[] = [];
    for (const locale of HOMES) {
      const html = docFor(`/${locale}`);
      const canonical = unescapeHtml(
        extract(html, /<link\s+rel="canonical"\s+href="([^"]*)"/) ?? '',
      );
      const ogUrl = unescapeHtml(extractMeta(html, 'property', 'og:url') ?? '');
      const expected = `https://mixtally.com/${locale}/`;
      const selfAlternate = extractHreflangs(html).find((h) => h.hreflang === locale)?.href;

      if (canonical !== expected) failures.push(`${locale}: canonical ${canonical}`);
      if (ogUrl !== expected) failures.push(`${locale}: og:url ${ogUrl}`);
      if (canonical.includes(`/en/`)) failures.push(`${locale}: /en/ leaked`);

      // Only indexable locale homes carry a self alternate and a sitemap entry.
      if (isIndexableRoute(locale, '/')) {
        if (selfAlternate !== expected) failures.push(`${locale}: hreflang ${selfAlternate}`);
        if (!sitemapUrls.has(expected)) failures.push(`${locale}: sitemap missing ${expected}`);
      } else {
        if (selfAlternate !== undefined) {
          failures.push(`${locale}: unexpected self alternate ${selfAlternate}`);
        }
        if (sitemapUrls.has(expected)) {
          failures.push(`${locale}: non-indexable home listed in sitemap`);
        }
      }
    }
    // English root stays slash-only; its sitemap entry matches too.
    const enHtml = docFor('/');
    const enCanonical = unescapeHtml(extract(enHtml, /<link\s+rel="canonical"\s+href="([^"]*)"/) ?? '');
    if (enCanonical !== 'https://mixtally.com/') failures.push(`en: canonical ${enCanonical}`);
    if (!sitemapUrls.has('https://mixtally.com/')) failures.push('en: sitemap missing root');
    expect(failures).toEqual([]);
  });

  it('keeps non-home localized URLs slash-free in generated documents', () => {
    const html = docFor('/es/privacy');
    expect(unescapeHtml(extract(html, /<link\s+rel="canonical"\s+href="([^"]*)"/) ?? '')).toBe(
      'https://mixtally.com/es/privacy',
    );
    expect(extractMeta(html, 'property', 'og:url')).toBe('https://mixtally.com/es/privacy');
  });
});

describe('non-indexable documents are prerendered but never indexable', () => {
  const NON_INDEXABLE_DOCUMENTS = [
    '/de/privacy',
    '/pt/',
    '/fr/calculators/paint-calculator',
    '/fr/blog/how-much-paint-do-i-need-for-a-room',
    '/de/blog/how-to-calculate-concrete-volume-for-a-slab',
  ] as const;

  it('ships noindex, follow, a self canonical and zero hreflang on each of them', () => {
    const sitemapUrls = new Set(sitemapEntries().map((entry) => entry.url));

    for (const urlPath of NON_INDEXABLE_DOCUMENTS) {
      const html = docFor(urlPath);

      expect(extractMeta(html, 'name', 'robots'), urlPath).toBe('noindex, follow');
      expect(extractHreflangs(html), urlPath).toEqual([]);
      expect(
        unescapeHtml(extract(html, /<link\s+rel="canonical"\s+href="([^"]*)"/) ?? ''),
        urlPath,
      ).toBe(`https://mixtally.com${urlPath}`);
      expect(sitemapUrls.has(`https://mixtally.com${urlPath}`), urlPath).toBe(false);
    }
  });
});

describe('genuine 404 document (404.html)', () => {
  const notFoundHtml = () => readFileSync(path.join(outDirA, '404.html'), 'utf8');

  it('carries the noindex 404 SEO entry with no canonical, hreflang or og:url', () => {
    const html = notFoundHtml();
    expect(extractTitle(html)).toBe('Page Not Found — MixTally');
    expect(extract(html, /<html lang="([^"]*)">/)).toBe('en');
    expect(extractMeta(html, 'name', 'robots')).toBe('noindex, nofollow');
    expect(extract(html, /<link\s+rel="canonical"\s+href="([^"]*)"/)).toBeNull();
    expect(extractMeta(html, 'property', 'og:url')).toBeNull();
    expect(extractHreflangs(html)).toEqual([]);
    expect(countMatches(html, /<title>/g)).toBe(1);
    expect(countMatches(html, /<meta\s+name="description"\s+content=/g)).toBe(1);
    expect(countMatches(html, /<meta\s+name="robots"\s+content=/g)).toBe(1);
    expect(countMatches(html, /<meta\s+property="og:/g)).toBe(4);
    expect(countMatches(html, /<meta\s+name="twitter:/g)).toBe(3);
    expect(
      countMatches(html, /<script type="application\/ld\+json" data-mixtally-ld="true">/g),
    ).toBe(0);
  });

  it('preserves the application boot script and a real NotFound body', () => {
    const html = notFoundHtml();
    expect(html).toMatch(/<script type="module"[^>]*src="\/assets\/index-[^"]+\.js"/);
    expect(html).toMatch(/<link rel="stylesheet"[^>]*href="\/assets\/index-[^"]+\.css"/);
    const root = extractRootContent(html);
    expect(root).toContain('<h1');
    expect(root.length).toBeGreaterThan(1_000);
  });

  it('is byte-identical across repeated generation', () => {
    const tmp = mkdtempSync(path.join(tmpdir(), 'mixtally-404-'));
    try {
      // urlPaths: [] renders only the 404 document — a fast, isolated repeat.
      prerender({ templateHtml: fixtureTemplate, outDir: tmp, render, urlPaths: [] });
      const a = readFileSync(path.join(outDirA, '404.html'));
      const b = readFileSync(path.join(tmp, '404.html'));
      expect(a.equals(b)).toBe(true);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe('deterministic generation', () => {
  it('produces byte-identical files across repeated generation', () => {
    const second = prerender({ templateHtml: fixtureTemplate, outDir: outDirB, render });
    expect(second.count).toBe(86);
    expect(second.notFoundFile).toBe('404.html');

    const failures: string[] = [];
    for (const expectation of expectations) {
      const a = readFileSync(path.join(outDirA, ...expectation.outputPath.split('/')));
      const b = readFileSync(path.join(outDirB, ...expectation.outputPath.split('/')));
      if (!a.equals(b)) failures.push(`${expectation.urlPath}: bytes differ between runs`);
    }
    expect(failures).toEqual([]);
  }, 240_000);
});

describe('locale number style in every non-English document (digit-dot scan)', () => {
  /**
   * es/pt/fr/de write decimals with a comma, so a `\d+\.\d+` token in
   * visible copy is an English-style leak. The only permitted dots are
   * the locale thousands separators baked into the guide dictionaries
   * (es/pt/de write 1.463 for one thousand four hundred sixty-three).
   */
  const ALLOWED_DOT_NUMBERS = new Set(['1.463', '1.581', '1.610', '2.407']);

  /** Full document text with scripts, styles and tags (attributes) removed. */
  function visibleText(html: string): string {
    return unescapeHtml(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' '),
    ).replace(/\s+/g, ' ');
  }

  it('renders only locale-correct numbers, an ungrouped copyright year included', () => {
    const failures: string[] = [];
    const year = String(new Date().getFullYear());
    for (const expectation of expectations) {
      const { locale } = parseLocalePath(expectation.urlPath);
      if (locale === 'en') continue;
      const html = docFor(expectation.urlPath);
      const body = visibleText(html);
      const texts: [string, string][] = [
        ['document text', body],
        ['meta description', extractMeta(html, 'name', 'description') ?? ''],
      ];
      for (const [where, text] of texts) {
        for (const match of text.matchAll(/\d+\.\d+/g)) {
          if (ALLOWED_DOT_NUMBERS.has(match[0])) continue;
          const index = match.index ?? 0;
          failures.push(
            `${expectation.urlPath} (${where}): "${match[0]}" in ...${text.slice(
              Math.max(0, index - 40),
              index + match[0].length + 24,
            )}...`,
          );
        }
      }
      if (!body.includes(`© ${year} MixTally`)) {
        failures.push(
          `${expectation.urlPath}: copyright year missing or locale-grouped (want "© ${year} MixTally")`,
        );
      }
    }
    expect(failures).toEqual([]);
  });
});

describe('single-route document builder', () => {
  it('is deterministic for repeated calls', () => {
    const body = render('/pt/privacy');
    const one = buildDocument(fixtureTemplate, '/pt/privacy', body);
    const two = buildDocument(fixtureTemplate, '/pt/privacy', body);
    expect(one).toBe(two);
  });

  it('refuses templates without an empty root div', () => {
    const broken = fixtureTemplate.replace('<div id="root"></div>', '<div id="root">x</div>');
    expect(() => buildDocument(broken, '/', '<p>y</p>')).toThrow(/root/);
  });
});
