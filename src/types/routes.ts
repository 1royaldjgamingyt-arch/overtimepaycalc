export type PublicRoute =
  | '/'
  | '/about'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/disclaimer'
  | '/contact';

export type AppRoute = PublicRoute | '/404';

export interface RouteMeta {
  path: AppRoute;
  title: string;
  description: string;
  breadcrumbLabel: string;
  indexable: boolean;
}

export const PLACEHOLDER_SITE_URL = 'https://YOUR-DOMAIN.example';

export const PUBLIC_ROUTES: PublicRoute[] = [
  '/',
  '/about',
  '/privacy-policy',
  '/terms-and-conditions',
  '/disclaimer',
  '/contact',
];

export const ROUTE_META: Record<AppRoute, RouteMeta> = {
  '/': {
    path: '/',
    title: 'Overtime Pay Calculator USA – Weekly & Hourly Estimator',
    description:
      'Free Overtime Pay Calculator USA for hourly employees. Calculate weekly overtime pay, time and a half wages, biweekly earnings, and gross annual income.',
    breadcrumbLabel: 'Overtime Pay Calculator',
    indexable: true,
  },
  '/about': {
    path: '/about',
    title: 'About Us – OvertimePayCalc U.S. Overtime Wage Estimator',
    description:
      'Learn what OvertimePayCalc does, why it was built for U.S. hourly workers, who can use it, our calculation accuracy standards, and estimate limitations.',
    breadcrumbLabel: 'About Us',
    indexable: true,
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy – OvertimePayCalc',
    description:
      'Read the OvertimePayCalc Privacy Policy detailing browser-local calculations, cookies, future Google AdSense disclosures, data security, and privacy rights.',
    breadcrumbLabel: 'Privacy Policy',
    indexable: true,
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions – OvertimePayCalc',
    description:
      'Review the Terms and Conditions for OvertimePayCalc covering website usage, calculator limitations, accuracy disclaimers, intellectual property, and liability.',
    breadcrumbLabel: 'Terms and Conditions',
    indexable: true,
  },
  '/disclaimer': {
    path: '/disclaimer',
    title: 'Disclaimer – OvertimePayCalc Gross Pay Estimates',
    description:
      'Important OvertimePayCalc Disclaimer: results are pre-tax gross pay estimates, federal and state overtime laws differ, and this tool is not legal or tax advice.',
    breadcrumbLabel: 'Disclaimer',
    indexable: true,
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Us – OvertimePayCalc',
    description:
      'Contact OvertimePayCalc with calculator questions, feedback, or corrections using our validated inquiry form and configurable support email details.',
    breadcrumbLabel: 'Contact Us',
    indexable: true,
  },
  '/404': {
    path: '/404',
    title: 'Page Not Found (404) – OvertimePayCalc',
    description:
      'The requested page could not be found on OvertimePayCalc. Return to the Overtime Pay Calculator or browse our U.S. overtime pay guides.',
    breadcrumbLabel: 'Page Not Found',
    indexable: false,
  },
};

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  switch (cleaned) {
    case '/':
      return '/';
    case '/about':
      return '/about';
    case '/privacy-policy':
      return '/privacy-policy';
    case '/terms-and-conditions':
      return '/terms-and-conditions';
    case '/disclaimer':
      return '/disclaimer';
    case '/contact':
      return '/contact';
    default:
      return '/404';
  }
}

export function resolveSiteUrl(configuredUrl?: string, runtimeOrigin?: string): string {
  const trimmed = (configuredUrl ?? '').trim().replace(/\/+$/, '');
  if (trimmed && trimmed !== PLACEHOLDER_SITE_URL && /^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  if (runtimeOrigin && /^https?:\/\//i.test(runtimeOrigin)) {
    return runtimeOrigin.replace(/\/+$/, '');
  }
  return PLACEHOLDER_SITE_URL;
}
