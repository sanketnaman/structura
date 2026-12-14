import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Search, X } from 'lucide-react';
import { AdSlot } from '../common/AdSlot';
import { useLocale } from '../../lib/i18n/context';
import { useViewToPath } from '../../lib/routes';
import { getArticlesByCategory } from '../../lib/blog/registry';
import { isArticleCategory } from '../../lib/blog/types';
import { ArticleCard } from './ArticleCard';
import { CategoryFilter } from './CategoryFilter';

/**
 * Blog listing at `/blog` and its localized variants.
 *
 * Filtering is URL-driven: `?category=…` selects the subset, an unknown value
 * falls back to the unfiltered listing, and the links are real anchors so the
 * filtered URLs are crawlable without JavaScript. Prerendered `blog.html` is
 * built without a query string, which means the no-JS document always shows
 * every article.
 */
export const BlogListingPage: React.FC = () => {
  const { t, urlLocale } = useLocale();
  const viewToPath = useViewToPath();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');

  const requested = searchParams.get('category');
  const category = isArticleCategory(requested) ? requested : null;
  const articles = getArticlesByCategory(category, urlLocale);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = useMemo(() => {
    if (!normalizedQuery) return articles;
    return articles.filter((article) => {
      const haystack = [
        article.title,
        article.excerpt,
        article.description,
        article.category,
        article.slug.replace(/-/g, ' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [articles, normalizedQuery]);

  const isSearching = normalizedQuery.length > 0;
  const [lead, ...rest] = filteredArticles;

  return (
    <article className="max-w-6xl mx-auto space-y-6 py-2 text-slate-800 dark:text-slate-200">
      <div className="border-b border-paper-300 dark:border-charcoal-750 pb-5 space-y-2.5">
        <div className="flex items-center gap-2 text-micro font-mono text-accent uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>{t('blog.eyebrow')}</span>
        </div>
        <h1 className="text-display font-bold text-slate-900 dark:text-white">
          {t('blog.title')}
        </h1>
        <p className="text-body text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          {t('blog.intro')}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-tech-lg border border-paper-300 dark:border-charcoal-750 bg-white/90 dark:bg-charcoal-850/90 p-3 shadow-sm">
        <CategoryFilter value={category} />

        <div className="relative w-full sm:w-64 shrink-0">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search guides..."
            aria-label="Search blog articles"
            className="w-full rounded-tech border border-paper-300 dark:border-charcoal-700 bg-paper-50 dark:bg-charcoal-900 pl-9 pr-8 py-1.5 text-caption text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-accent focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="rounded-tech-lg border border-paper-300 dark:border-charcoal-750 bg-white dark:bg-charcoal-850 p-8 space-y-3 text-center">
          <h2 className="text-heading-md font-bold text-slate-900 dark:text-white">
            {t('blog.emptyTitle')}
          </h2>
          <p className="text-caption text-slate-600 dark:text-slate-400">{t('blog.emptyBody')}</p>
          {isSearching ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="inline-flex items-center gap-1.5 text-caption font-mono text-accent hover:underline"
            >
              Clear search
            </button>
          ) : (
            <Link
              to={viewToPath('blog')}
              className="inline-flex items-center gap-1.5 text-caption font-mono text-accent hover:underline"
            >
              {t('blog.backToListing')}
            </Link>
          )}
        </div>
      ) : isSearching ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {lead && <ArticleCard article={lead} featured={!category} />}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          )}
        </div>
      )}

      <AdSlot slotId="blog-listing-ad" />
    </article>
  );
};
