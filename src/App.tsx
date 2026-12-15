import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CalculatorSection } from './components/CalculatorSection';
import { Header } from './components/Header';
import { CalculatorInputs, DEFAULT_INPUTS } from './types/calculator';
import { AppRoute, ROUTE_META, normalizeRoute, resolveSiteUrl } from './types/routes';
import { calculateOvertimePay } from './utils/calculations';

// Code-split below-the-fold home sections & secondary pages to keep initial JS minimal
const SeoGuideSection = lazy(() => import('./components/SeoGuideSection'));
const SampleCalculationSection = lazy(() => import('./components/SampleCalculationSection'));
const FaqSection = lazy(() => import('./components/FaqSection'));
const Footer = lazy(() => import('./components/Footer'));

const AboutPage = lazy(() => import('./pages/AboutPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const DisclaimerPage = lazy(() => import('./pages/DisclaimerPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const INDEXABLE_ROBOTS =
  'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

function SectionPlaceholder({ heightClass }: { heightClass: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full border-b border-slate-100 bg-white ${heightClass}`}
    />
  );
}

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return '/';
  return normalizeRoute(window.location.pathname);
}

function updateStructuredData(siteUrl: string, route: AppRoute) {
  const scriptEl = document.getElementById('structured-data');
  if (!scriptEl) return;

  const meta = ROUTE_META[route];
  const pageUrl = `${siteUrl}${route === '/' ? '/' : route}`;

  const breadcrumbItems =
    route === '/'
      ? [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Overtime Pay Calculator',
            item: `${siteUrl}/#calculator`,
          },
        ]
      : [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumbLabel,
            item: pageUrl,
          },
        ];

  const payload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'OvertimePayCalc',
        url: `${siteUrl}/`,
        description:
          'Free online overtime wage calculator helping U.S. hourly employees estimate regular pay, overtime earnings, and gross income schedules.',
      },
      {
        '@type': 'WebApplication',
        '@id': `${siteUrl}/#webapp`,
        name: 'OvertimePayCalc',
        alternateName: [
          'Overtime Pay Calculator',
          'Overtime Pay Calculator USA',
          'Time and a Half Calculator',
        ],
        url: `${siteUrl}/`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        inLanguage: 'en-US',
        isAccessibleForFree: true,
        description:
          'Calculate regular wages, time and a half or double-time overtime pay, weekly gross pay, biweekly earnings, and estimated monthly and annual gross income in USD.',
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'Hourly regular pay calculation',
          '1.5x time and a half, 2x double-time, and custom overtime multipliers',
          'Weekly, biweekly, monthly, and annual gross income estimates',
          'Copyable summary and downloadable PDF estimate report',
        ],
      },
      ...(meta.indexable
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': `${siteUrl}/#breadcrumb`,
              itemListElement: breadcrumbItems,
            },
          ]
        : []),
    ],
  };

  scriptEl.textContent = JSON.stringify(payload);
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_INPUTS);
  const [activePresetNotice, setActivePresetNotice] = useState<string | null>(null);
  const isExportingRef = useRef(false);

  const result = useMemo(() => calculateOvertimePay(inputs), [inputs]);

  // Listen for browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync per-page SEO title, meta description, robots, canonical, OG/Twitter, and JSON-LD
  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;

    const setMetaContent = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.content = content;
      }
    };

    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[name="robots"]', meta.indexable ? INDEXABLE_ROBOTS : 'noindex, follow');
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    const runtimeOrigin = typeof window !== 'undefined' ? window.location.origin : undefined;
    const siteUrl = resolveSiteUrl(import.meta.env.VITE_SITE_URL, runtimeOrigin);

    const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (meta.indexable) {
      const canonicalUrl = `${siteUrl}${meta.path === '/' ? '/' : meta.path}`;
      if (existingCanonical) {
        existingCanonical.href = canonicalUrl;
      } else {
        const link = document.createElement('link');
        link.rel = 'canonical';
        link.href = canonicalUrl;
        document.head.appendChild(link);
      }
      setMetaContent('meta[property="og:url"]', canonicalUrl);
    } else {
      if (existingCanonical) {
        existingCanonical.remove();
      }
      setMetaContent('meta[property="og:url"]', `${siteUrl}/`);
    }

    updateStructuredData(siteUrl, route);
  }, [route]);

  const handleNavigate = useCallback(
    (nextRoute: AppRoute, hash?: string) => {
      const targetUrl = hash ? `${nextRoute}${hash}` : nextRoute;
      const isRouteChanging = nextRoute !== route;

      if (typeof window !== 'undefined') {
        const currentFull = `${window.location.pathname}${window.location.hash}`;
        if (currentFull !== targetUrl) {
          window.history.pushState({ route: nextRoute }, '', targetUrl);
        }
      }

      if (isRouteChanging) {
        setRoute(nextRoute);
      }

      if (hash) {
        const targetId = hash.replace(/^#/, '');
        const scrollToAnchor = (attemptsLeft: number) => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else if (attemptsLeft > 0) {
            window.setTimeout(() => scrollToAnchor(attemptsLeft - 1), 80);
          }
        };
        window.requestAnimationFrame(() => scrollToAnchor(25));
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [route],
  );

  const handleInputsChange = useCallback((next: CalculatorInputs) => {
    setInputs(next);
    setActivePresetNotice(null);
  }, []);

  const handleReset = useCallback(() => {
    setInputs(DEFAULT_INPUTS);
    setActivePresetNotice(null);
  }, []);

  // Dynamically load jsPDF only when requested and guard against rapid duplicate clicks
  const handleDownloadPdf = useCallback(async () => {
    if (!result.isValid || isExportingRef.current) return;
    isExportingRef.current = true;
    try {
      const { exportCalculationToPDF } = await import('./utils/pdfExport');
      exportCalculationToPDF(result, inputs.payFrequency);
    } finally {
      isExportingRef.current = false;
    }
  }, [result, inputs.payFrequency]);

  const handleLoadScenario = useCallback(
    (scenarioInputs: CalculatorInputs, notice: string) => {
      setInputs(scenarioInputs);
      setActivePresetNotice(notice);
      const calculatorEl = document.getElementById('calculator');
      if (calculatorEl) {
        calculatorEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [],
  );

  return (
    <div id="top" className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Keyboard Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Skip to main content
      </a>

      <Header
        currentRoute={route}
        onNavigate={handleNavigate}
        onDownloadPdf={handleDownloadPdf}
        canExport={result.isValid}
      />

      <main id="main-content" className="flex-1">
        {route === '/' && (
          <>
            <CalculatorSection
              inputs={inputs}
              result={result}
              onChange={handleInputsChange}
              onReset={handleReset}
              onDownloadPdf={handleDownloadPdf}
              activePresetNotice={activePresetNotice}
            />

            <Suspense fallback={<SectionPlaceholder heightClass="min-h-[900px]" />}>
              <SeoGuideSection />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder heightClass="min-h-[640px]" />}>
              <SampleCalculationSection onLoadScenario={handleLoadScenario} />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder heightClass="min-h-[560px]" />}>
              <FaqSection />
            </Suspense>
          </>
        )}

        {route === '/about' && (
          <Suspense fallback={<SectionPlaceholder heightClass="min-h-[720px]" />}>
            <AboutPage onNavigate={handleNavigate} />
          </Suspense>
        )}

        {route === '/privacy-policy' && (
          <Suspense fallback={<SectionPlaceholder heightClass="min-h-[820px]" />}>
            <PrivacyPolicyPage onNavigate={handleNavigate} />
          </Suspense>
        )}

        {route === '/terms-and-conditions' && (
          <Suspense fallback={<SectionPlaceholder heightClass="min-h-[780px]" />}>
            <TermsPage onNavigate={handleNavigate} />
          </Suspense>
        )}

        {route === '/disclaimer' && (
          <Suspense fallback={<SectionPlaceholder heightClass="min-h-[740px]" />}>
            <DisclaimerPage onNavigate={handleNavigate} />
          </Suspense>
        )}

        {route === '/contact' && (
          <Suspense fallback={<SectionPlaceholder heightClass="min-h-[720px]" />}>
            <ContactPage onNavigate={handleNavigate} />
          </Suspense>
        )}

        {route === '/404' && (
          <Suspense fallback={<SectionPlaceholder heightClass="min-h-[520px]" />}>
            <NotFoundPage onNavigate={handleNavigate} />
          </Suspense>
        )}
      </main>

      <Suspense fallback={<div aria-hidden="true" className="min-h-[260px] bg-navy-950" />}>
        <Footer currentRoute={route} onNavigate={handleNavigate} />
      </Suspense>
    </div>
  );
}
