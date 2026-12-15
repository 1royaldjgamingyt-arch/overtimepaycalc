import { memo } from 'react';
import { PageShell } from '../components/PageShell';
import { AppRoute } from '../types/routes';

interface PageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

function AboutPageComponent({ onNavigate }: PageProps) {
  return (
    <PageShell
      kicker="About OvertimePayCalc"
      title="About Us"
      lead="OvertimePayCalc is a free, browser-based U.S. overtime wage estimator built to give hourly employees clear, instant calculations of regular pay, overtime earnings, and gross income schedules."
      breadcrumbLabel="About Us"
      onNavigate={onNavigate}
    >
      <section aria-labelledby="about-what-we-do" className="space-y-3">
        <h2
          id="about-what-we-do"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          What OvertimePayCalc Does
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          OvertimePayCalc calculates regular straight-time pay, overtime wages, total weekly gross
          pay, biweekly earnings, and estimated monthly and annual gross income in U.S. dollars.
          Users can select the standard 1.5× federal time-and-a-half multiplier, 2× double time, or
          a custom multiplier, review itemized breakdowns, copy a clean text summary, or export a
          formatted PDF report directly from their browser.
        </p>
        <p className="text-base leading-relaxed text-slate-600">
          All arithmetic runs locally on your device with instant live updates and strict input
          validation—no account creation, sign-in, or personal financial profile is required.
        </p>
      </section>

      <section aria-labelledby="about-why-created" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="about-why-created"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          Why the Calculator Was Created
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          Many online wage calculators hide formulas, mix gross pay with unverified tax guesses, or
          bury basic controls behind popups and confusing layouts. OvertimePayCalc was created to
          provide a straightforward, transparent U.S. overtime pay calculator where every formula,
          rate multiplier, and assumption is visible alongside the final numbers.
        </p>
      </section>

      <section aria-labelledby="about-who-uses" className="space-y-4 border-t border-slate-200 pt-8">
        <h2
          id="about-who-uses"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          Who Can Use OvertimePayCalc
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5">
            <h3 className="font-display text-base font-semibold text-navy-900">
              Hourly &amp; Shift Employees
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Estimate weekly or biweekly gross pay before picking up extra shifts, holiday hours,
              or seasonal overtime schedules.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5">
            <h3 className="font-display text-base font-semibold text-navy-900">
              Job Seekers Comparing Offers
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Compare hourly wage offers with realistic overtime expectations and view projected
              monthly and annual gross earnings side by side.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5">
            <h3 className="font-display text-base font-semibold text-navy-900">
              Employees Checking Pay Stubs
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Cross-check gross regular wages and 1.5× or 2× overtime line items before withholdings
              are applied on a paycheck stub.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5">
            <h3 className="font-display text-base font-semibold text-navy-900">
              Students &amp; Payroll Learners
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Explore clear worked examples of U.S. Fair Labor Standards Act (FLSA) baseline
              arithmetic, blended hourly rates, and weekly-vs-biweekly schedules.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-accuracy" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="about-accuracy"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          Our Commitment to Accurate Calculations
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          Every output in OvertimePayCalc follows explicit, auditable payroll formulas:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
          <li>
            <strong className="font-semibold text-navy-900">Regular Pay:</strong> Hourly Rate ×
            Regular Hours.
          </li>
          <li>
            <strong className="font-semibold text-navy-900">Overtime Pay:</strong> Hourly Rate ×
            Overtime Multiplier × Overtime Hours.
          </li>
          <li>
            <strong className="font-semibold text-navy-900">Multi-Period Projections:</strong>{' '}
            Weekly Gross × 2 (Biweekly), Weekly Gross × 52 ÷ 12 (Monthly Estimate), and Weekly
            Gross × 52 (Annual Estimate).
          </li>
          <li>
            <strong className="font-semibold text-navy-900">Strict Input Validation:</strong>{' '}
            Prevents calculations with zero or negative hourly rates, negative hours, invalid
            text, or weekly totals above 168 hours.
          </li>
        </ul>
      </section>

      <section aria-labelledby="about-limitations" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="about-limitations"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          Limitations of Estimated Results
        </h2>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-600 space-y-2.5">
          <p>
            <strong className="font-semibold text-navy-900">Gross Pay Only:</strong> OvertimePayCalc
            estimates pre-tax gross wages. It does not calculate or subtract federal, state, or
            local income taxes, FICA (Social Security and Medicare), health insurance premiums,
            retirement contributions, or other payroll deductions.
          </p>
          <p>
            <strong className="font-semibold text-navy-900">Federal Baseline Scope:</strong>{' '}
            Calculations reflect the standard U.S. federal FLSA baseline of 1.5× after 40 hours per
            workweek for eligible nonexempt employees. State-specific overtime laws (such as daily
            overtime or double-time mandates) are not implemented, and legal overtime eligibility
            is not guaranteed.
          </p>
        </div>
        <p className="text-sm text-slate-600">
          For complete details, please review our{' '}
          <a
            href="/disclaimer"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/disclaimer');
            }}
            className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800"
          >
            Disclaimer
          </a>{' '}
          or reach out via our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800"
          >
            Contact Us
          </a>{' '}
          page.
        </p>
      </section>
    </PageShell>
  );
}

export const AboutPage = memo(AboutPageComponent);
export default AboutPage;
