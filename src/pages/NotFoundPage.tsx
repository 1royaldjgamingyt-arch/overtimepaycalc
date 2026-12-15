import { memo } from 'react';
import { ArrowLeft, Calculator } from 'lucide-react';
import { AppRoute } from '../types/routes';

interface NotFoundPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const HELPFUL_LINKS: Array<{ label: string; description: string; route: AppRoute; hash?: string }> =
  [
    {
      label: 'Overtime Pay Calculator',
      description: 'Calculate regular pay, 1.5x or 2x overtime wages, and gross estimates.',
      route: '/',
      hash: '#calculator',
    },
    {
      label: 'Overtime Calculation Examples',
      description: 'Step-by-step worked U.S. hourly overtime examples you can load instantly.',
      route: '/',
      hash: '#examples',
    },
    {
      label: 'About OvertimePayCalc',
      description: 'Learn how our calculations work and review estimate limitations.',
      route: '/about',
    },
    {
      label: 'Contact Us',
      description: 'Report a broken link or share feedback about the calculator.',
      route: '/contact',
    },
  ];

function NotFoundPageComponent({ onNavigate }: NotFoundPageProps) {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span className="font-mono font-semibold text-blue-700">404</span>
          <span aria-hidden="true">·</span>
          <span>Page Not Found</span>
        </div>

        <h1
          id="not-found-heading"
          className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl [text-wrap:balance]"
        >
          We couldn&apos;t find that page
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The URL you entered does not match a page on OvertimePayCalc. It may have been moved,
          mistyped, or removed. Use the links below to return to the overtime pay calculator.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-800 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            <span>Open Overtime Calculator</span>
          </a>

          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined' && window.history.length > 1) {
                window.history.back();
              } else {
                onNavigate('/');
              }
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-navy-900 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Go Back</span>
          </button>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="font-display text-sm font-semibold text-navy-900">
            Popular Pages on OvertimePayCalc
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {HELPFUL_LINKS.map((item) => {
              const href = item.hash ? `${item.route}${item.hash}` : item.route;
              return (
                <a
                  key={item.label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route, item.hash);
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 transition-colors hover:border-blue-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <div className="font-display text-sm font-semibold text-navy-900">
                    {item.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export const NotFoundPage = memo(NotFoundPageComponent);
export default NotFoundPage;
