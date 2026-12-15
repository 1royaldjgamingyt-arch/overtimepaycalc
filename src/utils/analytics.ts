export const GA_MEASUREMENT_ID = 'G-NRMWQ8FVWD';

export type CalculatorAnalyticsEvent =
  | 'calculator_used'
  | 'calculation_completed'
  | 'results_copied'
  | 'pdf_downloaded'
  | 'calculator_reset';

type AnalyticsParamValue = string | number | boolean;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __gaInitialized?: boolean;
  }
}

let lastTrackedPath: string | null = null;

function callGtag(...args: unknown[]): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag(...args);
  }
}

/**
 * Tracks SPA page views across all public routes without collecting PII.
 * Deduplicates consecutive calls for the same route path.
 */
export function trackPageView(pagePath: string, pageTitle: string): void {
  if (typeof window === 'undefined') return;
  if (lastTrackedPath === pagePath) return;
  lastTrackedPath = pagePath;

  callGtag('event', 'page_view', {
    send_to: GA_MEASUREMENT_ID,
    page_path: pagePath,
    page_title: pageTitle,
    page_location: `${window.location.origin}${pagePath}`,
  });
}

/**
 * Tracks anonymous calculator interaction events.
 * Never pass wage amounts, hours, names, emails, or any personal information.
 */
export function trackCalculatorEvent(
  eventName: CalculatorAnalyticsEvent,
  params?: Record<string, AnalyticsParamValue>,
): void {
  callGtag('event', eventName, {
    send_to: GA_MEASUREMENT_ID,
    ...params,
  });
}
