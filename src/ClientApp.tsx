import React, { Suspense, lazy, useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { GlobalLayout } from './components/layout/GlobalLayout';
import type { UnitSystem } from './types/layout';
import { HomePage } from './components/home/HomePage';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Error404Page } from './components/common/Error404Page';
import { SEO } from './components/common/SEO';
import { StructuredData } from './components/common/StructuredData';
import { getRouteSEO } from './lib/seo';
import { localizedRoutePaths, type PageRoutePath } from './lib/routes';
import { localizedArticleRoutePatterns } from './lib/blog/registry';
import { parseLocalePath, localizePath } from './lib/i18n/routing';
import { LocaleProvider, useLocale } from './lib/i18n/context';
import { DEFAULT_LOCALE } from './lib/i18n/config';

const ConcreteCalculatorWorkspace = lazy(() =>
  import('./components/calculators/concrete/ConcreteCalculatorWorkspace').then((m) => ({
    default: m.ConcreteCalculatorWorkspace,
  })),
);
const BrickCalculatorWorkspace = lazy(() =>
  import('./components/calculators/brick/BrickCalculatorWorkspace').then((m) => ({
    default: m.BrickCalculatorWorkspace,
  })),
);
const PaintCalculatorWorkspace = lazy(() =>
  import('./components/calculators/paint/PaintCalculatorWorkspace').then((m) => ({
    default: m.PaintCalculatorWorkspace,
  })),
);
const ConcreteToolWorkspace = lazy(() =>
  import('./components/calculators/concrete/ConcreteToolWorkspace').then((m) => ({
    default: m.ConcreteToolWorkspace,
  })),
);
const ConcreteHubPage = lazy(() =>
  import('./components/calculators/concrete/ConcreteHubPage').then((m) => ({
    default: m.ConcreteHubPage,
  })),
);
const CalculatorsDirectoryPage = lazy(() =>
  import('./components/calculators/CalculatorsDirectoryPage').then((m) => ({
    default: m.CalculatorsDirectoryPage,
  })),
);
const GuidesPage = lazy(() =>
  import('./components/guides/GuidesPage').then((m) => ({ default: m.GuidesPage })),
);
const BlogListingPage = lazy(() =>
  import('./components/blog/BlogListingPage').then((m) => ({ default: m.BlogListingPage })),
);
const ArticlePage = lazy(() =>
  import('./components/blog/ArticlePage').then((m) => ({ default: m.ArticlePage })),
);
const AboutPage = lazy(() =>
  import('./components/legal/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('./components/legal/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const PrivacyPage = lazy(() =>
  import('./components/legal/PrivacyPage').then((m) => ({ default: m.PrivacyPage })),
);
const TermsPage = lazy(() =>
  import('./components/legal/TermsPage').then((m) => ({ default: m.TermsPage })),
);
const DisclaimerPage = lazy(() =>
  import('./components/legal/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage })),
);
const CookiePolicyPage = lazy(() =>
  import('./components/legal/CookiePolicyPage').then((m) => ({ default: m.CookiePolicyPage })),
);
const AdvertisingDisclosurePage = lazy(() =>
  import('./components/legal/AdvertisingDisclosurePage').then((m) => ({
    default: m.AdvertisingDisclosurePage,
  })),
);

function ClientAppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const { locale } = useLocale();

  const [unitSystem, setUnitSystem] = useState<UnitSystem>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const unit = params.get('unit');
      if (unit === 'metric' || unit === 'imperial') {
        return unit;
      }
    }
    return locale === DEFAULT_LOCALE ? 'imperial' : 'metric';
  });

  const { locale: urlLocale, basePath } = parseLocalePath(location.pathname);

  useEffect(() => {
    if (basePath === '/' || basePath === '') {
      const params = new URLSearchParams(location.search);
      const tool = params.get('tool');
      const unit = params.get('unit');
      if (unit && (unit === 'metric' || unit === 'imperial')) {
        setUnitSystem(unit);
      }
      if (tool) {
        let targetPath = '/';
        if (tool === 'overview' || tool === 'home') targetPath = '/';
        else if (tool === 'calculators') targetPath = '/calculators';
        else if (tool === 'concrete' || tool === 'concrete-slab-calculator')
          targetPath = '/calculators/concrete-slab-calculator';
        else if (tool === 'brick' || tool === 'brick-mortar-calculator')
          targetPath = '/calculators/brick-mortar-calculator';
        else if (tool === 'paint' || tool === 'paint-calculator')
          targetPath = '/calculators/paint-calculator';
        else if (tool === 'concrete-bag-calculator') targetPath = '/calculators/concrete-bag-calculator';
        else if (tool === 'concrete-cost-calculator') targetPath = '/calculators/concrete-cost-calculator';
        else if (tool === 'concrete-footing-calculator') targetPath = '/calculators/concrete-footing-calculator';
        else if (tool === 'concrete-weight-calculator') targetPath = '/calculators/concrete-weight-calculator';
        else if (
          [
            'guides',
            'blog',
            'about',
            'contact',
            'privacy',
            'terms',
            'disclaimer',
            'cookie-policy',
            'advertising',
          ].includes(tool)
        ) {
          targetPath = `/${tool}`;
        }
        params.delete('tool');
        const search = params.toString() ? `?${params.toString()}` : '';
        navigate(`${localizePath(urlLocale, targetPath)}${search}`, { replace: true });
      }
    }
  }, [location, navigate, basePath, urlLocale]);

  const getActiveViewFromPath = (path: string) => {
    if (path === '/' || path === '') return 'overview';
    if (path === '/calculators') return 'calculators';
    if (path === '/calculators/concrete') return 'concrete-hub';
    if (path === '/calculators/concrete-slab-calculator') return 'concrete-slab-calculator';
    if (path === '/calculators/brick-mortar-calculator') return 'brick-mortar-calculator';
    if (path === '/calculators/paint-calculator') return 'paint-calculator';
    if (path === '/calculators/concrete-bag-calculator') return 'concrete-bag-calculator';
    if (path === '/calculators/concrete-cost-calculator') return 'concrete-cost-calculator';
    if (path === '/calculators/concrete-footing-calculator') return 'concrete-footing-calculator';
    if (path === '/calculators/concrete-weight-calculator') return 'concrete-weight-calculator';
    if (path === '/guides') return 'guides';
    if (path === '/blog') return 'blog';
    if (path.startsWith('/blog/')) return 'blog-article';
    if (path === '/about') return 'about';
    if (path === '/contact') return 'contact';
    if (path === '/privacy') return 'privacy';
    if (path === '/terms') return 'terms';
    if (path === '/disclaimer') return 'disclaimer';
    if (path === '/cookie-policy') return 'cookie-policy';
    if (path === '/advertising') return 'advertising';
    return '404';
  };

  const activeView = getActiveViewFromPath(basePath);
  const seo = useMemo(() => getRouteSEO(location.pathname), [location.pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const handleUnitSystemChange = (system: UnitSystem) => {
    setUnitSystem(system);
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(location.search);
      searchParams.set('unit', system);
      navigate({ search: searchParams.toString() }, { replace: true });
    }
  };

  const pageElements: Record<PageRoutePath, React.ReactElement> = {
    '/': <HomePage unitSystem={unitSystem} />,
    '/calculators/concrete-slab-calculator': (
      <ConcreteCalculatorWorkspace
        unitSystem={unitSystem}
        onUnitSystemChange={handleUnitSystemChange}
      />
    ),
    '/calculators/brick-mortar-calculator': (
      <BrickCalculatorWorkspace
        unitSystem={unitSystem}
        onUnitSystemChange={handleUnitSystemChange}
      />
    ),
    '/calculators/paint-calculator': (
      <PaintCalculatorWorkspace
        unitSystem={unitSystem}
        onUnitSystemChange={handleUnitSystemChange}
      />
    ),
    '/calculators/concrete-bag-calculator': (
      <ConcreteToolWorkspace
        slug="concrete-bag-calculator"
        unitSystem={unitSystem}
        onUnitSystemChange={handleUnitSystemChange}
      />
    ),
    '/calculators/concrete-cost-calculator': (
      <ConcreteToolWorkspace
        slug="concrete-cost-calculator"
        unitSystem={unitSystem}
        onUnitSystemChange={handleUnitSystemChange}
      />
    ),
    '/calculators/concrete-footing-calculator': (
      <ConcreteToolWorkspace
        slug="concrete-footing-calculator"
        unitSystem={unitSystem}
        onUnitSystemChange={handleUnitSystemChange}
      />
    ),
    '/calculators/concrete-weight-calculator': (
      <ConcreteToolWorkspace
        slug="concrete-weight-calculator"
        unitSystem={unitSystem}
        onUnitSystemChange={handleUnitSystemChange}
      />
    ),
    '/calculators': <CalculatorsDirectoryPage />,
    '/calculators/concrete': <ConcreteHubPage />,
    '/guides': <GuidesPage />,
    '/blog': <BlogListingPage />,
    '/about': <AboutPage />,
    '/contact': <ContactPage />,
    '/privacy': <PrivacyPage />,
    '/terms': <TermsPage />,
    '/disclaimer': <DisclaimerPage />,
    '/cookie-policy': <CookiePolicyPage />,
    '/advertising': <AdvertisingDisclosurePage />,
  };

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.canonicalPath}
        noindex={seo.noindex}
        nofollow={seo.nofollow}
        locale={locale}
        alternates={seo.alternates}
        image={seo.image}
        ogType={seo.ogType}
      />
      <StructuredData pathname={location.pathname} />
      <ErrorBoundary>
        <GlobalLayout
          activeView={activeView}
          unitSystem={unitSystem}
          onUnitSystemChange={handleUnitSystemChange}
        >
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Routes>
              {localizedRoutePaths().map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={pageElements[route.basePath]}
                />
              ))}
              {localizedArticleRoutePatterns().map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={<ArticlePage />}
                />
              ))}
              <Route path="*" element={<Error404Page />} />
            </Routes>
          </Suspense>
        </GlobalLayout>
      </ErrorBoundary>
    </>
  );
}

export default function ClientApp() {
  return (
    <BrowserRouter>
      <LocaleProvider>
        <ClientAppContent />
      </LocaleProvider>
    </BrowserRouter>
  );
}
