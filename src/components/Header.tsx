import { useState } from 'react';
import { Calculator, Download, Menu, X } from 'lucide-react';
import { AppRoute } from '../types/routes';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
  onDownloadPdf: () => void;
  canExport: boolean;
}

const NAV_ITEMS: Array<{ label: string; route: AppRoute; hash?: string }> = [
  { label: 'Calculator', route: '/', hash: '#calculator' },
  { label: 'Overtime Guide', route: '/', hash: '#complete-guide' },
  { label: 'Examples', route: '/', hash: '#examples' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

export function Header({
  currentRoute,
  onNavigate,
  onDownloadPdf,
  canExport,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = currentRoute === '/';

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
        >
          OvertimePayCalc
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.route !== '/'
                ? currentRoute === item.route
                : isHome && item.hash === '#calculator';
            const href = item.hash ? `${item.route}${item.hash}` : item.route;
            return (
              <a
                key={`${item.route}-${item.label}`}
                href={href}
                onClick={(e) => handleLinkClick(e, item.route, item.hash)}
                aria-current={item.route !== '/' && isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-navy-900 hover:underline hover:underline-offset-4 decoration-blue-600/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded ${
                  item.route !== '/' && isActive ? 'text-navy-900 font-semibold' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-2 shrink-0">
          {isHome ? (
            <button
              type="button"
              onClick={onDownloadPdf}
              disabled={!canExport}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
          ) : (
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-navy-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>Open Calculator</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const href = item.hash ? `${item.route}${item.hash}` : item.route;
              const isActive = item.route !== '/' && currentRoute === item.route;
              return (
                <a
                  key={`${item.route}-${item.label}`}
                  href={href}
                  onClick={(e) => handleLinkClick(e, item.route, item.hash)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-slate-50 hover:text-navy-900 ${
                    isActive ? 'bg-slate-50 text-navy-900 font-semibold' : 'text-slate-700'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            {isHome ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDownloadPdf();
                }}
                disabled={!canExport}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF Summary</span>
              </button>
            ) : (
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-800"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Open Overtime Calculator</span>
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
