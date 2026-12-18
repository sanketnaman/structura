import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, ChevronDown } from 'lucide-react';
import { useLocale } from '../../lib/i18n/context';
import type { LocaleCode } from '../../lib/i18n/config';
import { localizeHref, parseLocalePath } from '../../lib/i18n/routing';
import {
  articleBasePath,
  articleSlugFromBasePath,
  ARTICLE_REGISTRY,
  getArticleBySlug,
  hasArticleTranslation,
  isArticleBasePath,
} from '../../lib/blog/registry';

interface LanguageSelectorProps {
  /**
   * 'compact' — icon control for the Header top bar (sm+ widths, where the
   * bar has room). 'block' — full-width row used inside the mobile drawer,
   * so narrow phones never push the top bar past the viewport.
   */
  variant?: 'compact' | 'block';
  /** Extra classes merged into the root element (e.g. responsive visibility). */
  className?: string;
}

/**
 * Minimal vector flag badge so every locale displays a crisp flag icon across
 * Windows, macOS, Linux, and mobile browsers without OS emoji font gaps.
 */
const LocaleFlag: React.FC<{ code: LocaleCode; className?: string }> = ({
  code,
  className = 'w-5 h-3.5',
}) => {
  const shared = `${className} rounded-[2px] shrink-0 ring-1 ring-black/10 dark:ring-white/15`;

  if (code === 'en') {
    return (
      <svg viewBox="0 0 24 16" className={shared} aria-hidden="true" data-flag="en">
        <rect width="24" height="16" fill="#FFFFFF" />
        <rect y="0" width="24" height="2.3" fill="#B91C1C" />
        <rect y="4.6" width="24" height="2.3" fill="#B91C1C" />
        <rect y="9.2" width="24" height="2.3" fill="#B91C1C" />
        <rect y="13.7" width="24" height="2.3" fill="#B91C1C" />
        <rect width="10.5" height="9.2" fill="#1E3A8A" />
        <circle cx="3" cy="2.5" r="0.7" fill="#FFFFFF" />
        <circle cx="5.5" cy="2.5" r="0.7" fill="#FFFFFF" />
        <circle cx="8" cy="2.5" r="0.7" fill="#FFFFFF" />
        <circle cx="4.2" cy="4.6" r="0.7" fill="#FFFFFF" />
        <circle cx="6.8" cy="4.6" r="0.7" fill="#FFFFFF" />
        <circle cx="3" cy="6.7" r="0.7" fill="#FFFFFF" />
        <circle cx="5.5" cy="6.7" r="0.7" fill="#FFFFFF" />
        <circle cx="8" cy="6.7" r="0.7" fill="#FFFFFF" />
      </svg>
    );
  }
  if (code === 'es') {
    return (
      <svg viewBox="0 0 24 16" className={shared} aria-hidden="true" data-flag="es">
        <rect width="24" height="16" fill="#C60B1E" />
        <rect y="4" width="24" height="8" fill="#FFC400" />
        <rect x="6" y="6.2" width="2.4" height="3.6" rx="0.8" fill="#B45309" />
      </svg>
    );
  }
  if (code === 'pt') {
    return (
      <svg viewBox="0 0 24 16" className={shared} aria-hidden="true" data-flag="pt">
        <rect width="24" height="16" fill="#009C3B" />
        <polygon points="12,2 21,8 12,14 3,8" fill="#FFDF00" />
        <circle cx="12" cy="8" r="3.2" fill="#002776" />
        <path d="M9.1 7.6 Q12 6.8 14.9 8.2" stroke="#FFFFFF" strokeWidth="0.7" fill="none" />
      </svg>
    );
  }
  if (code === 'fr') {
    return (
      <svg viewBox="0 0 24 16" className={shared} aria-hidden="true" data-flag="fr">
        <rect x="0" width="8" height="16" fill="#002395" />
        <rect x="8" width="8" height="16" fill="#FFFFFF" />
        <rect x="16" width="8" height="16" fill="#ED2939" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className={shared} aria-hidden="true" data-flag="de">
      <rect y="0" width="24" height="5.35" fill="#111827" />
      <rect y="5.33" width="24" height="5.35" fill="#DD0000" />
      <rect y="10.66" width="24" height="5.34" fill="#FFCE00" />
    </svg>
  );
};

/**
 * Language menu matching the existing controls (rounded-tech borders,
 * paper/charcoal surfaces, micro typography) with crisp vector flag icons
 * beside every language.
 */
export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'compact',
  className = '',
}) => {
  const { locale, setLocale, t, locales } = useLocale();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const close = useCallback(() => setOpen(false), []);

  // Close when clicking outside the control or pressing Escape.
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        close();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, close]);

  // Equivalent destination for every locale on the current page: swap only
  // the locale prefix of the current base path, keeping the query string
  // (e.g. ?unit=metric) and hash fragment intact. English stays unprefixed.
  // When switching away from a single-language blog article that does not exist
  // in the target locale, route to that locale's blog listing instead of a 404.
  const { basePath } = parseLocalePath(location.pathname);
  const hrefSuffix = `${location.search}${location.hash}`;
  const currentHref = `${location.pathname}${hrefSuffix}`;

  const articleSlug = isArticleBasePath(basePath) ? articleSlugFromBasePath(basePath) : null;
  const currentArticle = articleSlug ? getArticleBySlug(articleSlug) : undefined;

  const hrefs = locales.reduce((acc, item) => {
    if (currentArticle) {
      if (hasArticleTranslation(currentArticle, item.code)) {
        acc[item.code] = localizeHref(`${basePath}${hrefSuffix}`, item.code);
      } else if (currentArticle.translationGroup) {
        const peer = ARTICLE_REGISTRY.find(
          (a) =>
            a.translationGroup === currentArticle.translationGroup &&
            hasArticleTranslation(a, item.code),
        );
        if (peer) {
          acc[item.code] = localizeHref(`${articleBasePath(peer.slug)}${hrefSuffix}`, item.code);
        } else {
          acc[item.code] = localizeHref('/blog', item.code);
        }
      } else {
        acc[item.code] = localizeHref('/blog', item.code);
      }
    } else {
      acc[item.code] = localizeHref(`${basePath}${hrefSuffix}`, item.code);
    }
    return acc;
  }, {} as Record<LocaleCode, string>);

  const handleSelect = (code: LocaleCode, event: React.MouseEvent<HTMLAnchorElement>) => {
    // Modified clicks (open in new tab/window) keep native anchor behavior —
    // the href itself already points at the right locale, so no interception.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      close();
      return;
    }
    // Plain activation: retain SPA navigation instead of a full-page load.
    event.preventDefault();
    setLocale(code);
    if (hrefs[code] !== currentHref) {
      navigate(hrefs[code]);
    }
    close();
  };

  const activeLocale = locales.find((item) => item.code === locale);

  const triggerClassName =
    variant === 'block'
      ? 'w-full flex items-center gap-2 px-3 py-2 rounded-tech text-body-sm text-slate-700 dark:text-slate-300 hover:bg-paper-100 dark:hover:bg-charcoal-800 border border-paper-300 dark:border-charcoal-750 transition-colors'
      : 'flex items-center gap-1.5 p-2 rounded-tech text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-paper-200 dark:hover:bg-charcoal-800 border border-paper-300 dark:border-charcoal-750 transition-colors';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={t('common.changeLanguage')}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className={triggerClassName}
      >
        <LocaleFlag code={locale} className="w-4 h-3" />
        {variant === 'block' ? (
          <>
            <span className="flex-1 text-left">{t('common.language')}</span>
            <span className="text-micro font-mono opacity-70">{activeLocale?.shortCode}</span>
          </>
        ) : (
          <span className="hidden sm:inline text-micro font-semibold tracking-wide">
            {activeLocale?.shortCode}
          </span>
        )}
        <ChevronDown
          className={`w-3 h-3 shrink-0 opacity-70 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={t('common.language')}
          className={`absolute top-full pt-2 z-50 ${variant === 'block' ? 'left-0 right-0' : 'right-0'}`}
        >
          <div className="w-52 max-w-full p-1.5 rounded-tech bg-white dark:bg-charcoal-900 border border-paper-300 dark:border-charcoal-700 shadow-tech-elevated">
            <div className="px-3 py-1.5 text-micro uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('common.language')}
            </div>
            <div className="h-px bg-paper-200 dark:bg-charcoal-800 my-1" />
            <div className="space-y-0.5">
              {locales.map((item) => {
                const isActive = item.code === locale;
                return (
                  <a
                    key={item.code}
                    href={hrefs[item.code]}
                    role="menuitemradio"
                    aria-checked={isActive}
                    onClick={(event) => handleSelect(item.code, event)}
                    className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-tech text-caption transition-colors ${
                      isActive
                        ? 'bg-accent/10 text-accent font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-paper-100 dark:hover:bg-charcoal-800'
                    }`}
                  >
                    <LocaleFlag code={item.code} />
                    <span className="flex-1 text-left">{item.nativeName}</span>
                    <span className="text-micro font-mono opacity-60">{item.shortCode}</span>
                    {isActive ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <span className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
