import { ReactNode } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { AppRoute } from '../types/routes';

interface PageShellProps {
  kicker: string;
  title: string;
  lead: string;
  lastUpdated?: string;
  breadcrumbLabel: string;
  onNavigate: (route: AppRoute, hash?: string) => void;
  children: ReactNode;
}

export function PageShell({
  kicker,
  title,
  lead,
  lastUpdated,
  breadcrumbLabel,
  onNavigate,
  children,
}: PageShellProps) {
  return (
    <article className="bg-white">
      {/* Page Hero Banner */}
      <header className="border-b border-slate-200 bg-gradient-to-b from-slate-50/90 via-white to-white pt-8 pb-10 sm:pt-12 sm:pb-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Semantic Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="transition-colors hover:text-navy-900 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="text-navy-900 font-semibold">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
            <span className="font-semibold text-blue-700">{kicker}</span>
            {lastUpdated && (
              <>
                <span aria-hidden="true">·</span>
                <span>Last updated: {lastUpdated}</span>
              </>
            )}
          </div>

          <h1 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl [text-wrap:balance]">
            {title}
          </h1>

          <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {lead}
          </p>
        </div>
      </header>

      {/* Main Editorial Content Body */}
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="space-y-10">{children}</div>

        {/* Clean Bottom Return Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600">
            Ready to calculate your regular wages and overtime earnings?
          </p>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-navy-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Overtime Calculator</span>
          </a>
        </div>
      </div>
    </article>
  );
}
