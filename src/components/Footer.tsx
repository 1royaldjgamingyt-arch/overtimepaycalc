import { memo } from 'react';
import { AppRoute } from '../types/routes';

interface FooterProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const GUIDE_LINKS: Array<{ label: string; route: AppRoute; hash: string }> = [
  { label: 'Overtime Calculator', route: '/', hash: '#calculator' },
  { label: 'Complete Overtime Guide', route: '/', hash: '#complete-guide' },
  { label: 'Calculator Formulas', route: '/', hash: '#calculator-formulas' },
  { label: 'Federal Overtime Rules', route: '/', hash: '#federal-overtime-rules' },
  { label: 'State Overtime Rules', route: '/', hash: '#state-overtime-rules' },
  { label: 'Calculation Examples', route: '/', hash: '#examples' },
  { label: 'Methodology & Sources', route: '/', hash: '#methodology-and-sources' },
  { label: 'FAQ (20 Answers)', route: '/', hash: '#faq' },
];

const LEGAL_AND_COMPANY_LINKS: Array<{ label: string; route: AppRoute }> = [
  { label: 'About Us', route: '/about' },
  { label: 'Privacy Policy', route: '/privacy-policy' },
  { label: 'Terms and Conditions', route: '/terms-and-conditions' },
  { label: 'Disclaimer', route: '/disclaimer' },
  { label: 'Contact Us', route: '/contact' },
];

function FooterComponent({ currentRoute, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string,
  ) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-lg font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
            >
              OvertimePayCalc
            </a>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-400">
              Free Overtime Pay Calculator USA for estimating regular hourly wages, time and a half
              overtime pay, and weekly, biweekly, monthly, and annual gross income.
            </p>
          </div>

          {/* Calculator & Guide Links */}
          <nav aria-label="Calculator and Guide Links" className="md:col-span-4">
            <h2 className="font-display text-xs font-semibold text-slate-200">
              Calculator &amp; Guide
            </h2>
            <ul className="mt-3.5 space-y-2 text-sm">
              {GUIDE_LINKS.map((item) => (
                <li key={item.hash}>
                  <a
                    href={`${item.route}${item.hash}`}
                    onClick={(e) => handleLink(e, item.route, item.hash)}
                    className="text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company & Legal Links */}
          <nav aria-label="Company and Legal Links" className="md:col-span-3">
            <h2 className="font-display text-xs font-semibold text-slate-200">
              Information &amp; Legal
            </h2>
            <ul className="mt-3.5 space-y-2 text-sm">
              {LEGAL_AND_COMPANY_LINKS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <li key={item.route}>
                    <a
                      href={item.route}
                      onClick={(e) => handleLink(e, item.route)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded ${
                        isActive ? 'text-white font-semibold' : 'text-slate-300'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-xs leading-relaxed text-slate-400 space-y-2">
          <p>
            <strong className="font-semibold text-slate-200">Disclaimer:</strong> OvertimePayCalc
            provides general informational estimates of gross (pre-tax) earnings based on the
            standard U.S. federal Fair Labor Standards Act (FLSA) 1.5× weekly baseline for
            eligible nonexempt employees. Calculations do not include federal, state, or local
            taxes, FICA withholdings, benefits, or payroll deductions, and do not guarantee legal
            overtime eligibility. State-specific overtime laws are not implemented in this
            estimator. Consult your employer&apos;s payroll department, a qualified tax
            professional, or the U.S. Department of Labor for official guidance.
          </p>
          <p className="text-slate-500">
            © {year} OvertimePayCalc. All rights reserved. All calculations run locally in your
            browser.
          </p>
        </div>
      </div>
    </footer>
  );
}

export const Footer = memo(FooterComponent);
export default Footer;
