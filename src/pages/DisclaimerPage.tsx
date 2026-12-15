import { memo } from 'react';
import { PageShell } from '../components/PageShell';
import { AppRoute } from '../types/routes';

interface PageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

function DisclaimerPageComponent({ onNavigate }: PageProps) {
  return (
    <PageShell
      kicker="Important Disclosures"
      title="Disclaimer"
      lead="Please read this disclaimer carefully before relying on any wage figures, overtime calculations, or educational guides published on OvertimePayCalc."
      lastUpdated="December 2026"
      breadcrumbLabel="Disclaimer"
      onNavigate={onNavigate}
    >
      <section aria-labelledby="disc-estimates" className="space-y-3">
        <h2
          id="disc-estimates"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          1. All Results Are Estimates Only
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          Every number calculated by OvertimePayCalc is an informational estimate based solely on
          the hourly rate, regular hours, overtime hours, multiplier, and pay frequency you enter.
          Monthly and annual projections assume that you work the exact same weekly hours and earn
          the same rates across all 52 weeks of the year. Actual earnings will vary whenever shift
          schedules, unpaid time off, bonuses, shift differentials, or payroll rounding policies
          change.
        </p>
      </section>

      <section aria-labelledby="disc-gross-vs-net" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="disc-gross-vs-net"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          2. Gross Pay, Not Take-Home (Net) Pay
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          Results displayed on OvertimePayCalc represent{' '}
          <strong className="font-semibold text-navy-900">gross pay</strong> before any payroll
          withholdings or deductions. This calculator does{' '}
          <strong className="font-semibold text-navy-900">not</strong> calculate or subtract:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600">
          <li>Federal income tax withholding</li>
          <li>State or local/municipal income taxes</li>
          <li>FICA payroll taxes (Social Security and Medicare)</li>
          <li>State disability, paid family leave, or unemployment contributions</li>
          <li>Health, dental, vision, or life insurance premiums</li>
          <li>401(k), 403(b), HSA, FSA, union dues, or wage garnishments</li>
        </ul>
        <p className="text-sm leading-relaxed text-slate-600">
          Your actual take-home (net) paycheck deposited by your employer will be lower than the
          gross estimates shown on this website.
        </p>
      </section>

      <section aria-labelledby="disc-federal-state" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="disc-federal-state"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          3. Federal and State Employment Laws Differ
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          OvertimePayCalc uses the standard U.S. federal Fair Labor Standards Act (FLSA) overtime
          baseline of 1.5 times the regular rate of pay for eligible nonexempt employees working
          more than 40 hours in a single 7-day workweek.
        </p>
        <p className="text-base leading-relaxed text-slate-600">
          Employment and overtime laws are not identical across every U.S. state or municipality.
          Jurisdictions such as California, Alaska, Nevada, and Colorado enforce additional daily
          overtime rules, seventh-consecutive-day standards, or mandatory double-time thresholds.
          State-specific overtime rules are <strong className="font-semibold text-navy-900">not</strong>{' '}
          built into this calculator.
        </p>
      </section>

      <section aria-labelledby="disc-no-advice" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="disc-no-advice"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          4. Not Legal, Tax, or Financial Advice
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          The calculators, worked examples, and informational articles on OvertimePayCalc are
          provided for general educational and estimation purposes only. Nothing on this website
          constitutes legal advice, employment law counsel, tax advice, accounting advice, or
          financial planning advice, nor does using this website create any professional advisory
          relationship.
        </p>
      </section>

      <section aria-labelledby="disc-verify" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="disc-verify"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          5. Verify Your Applicable Employment Rules
        </h2>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-600 space-y-2">
          <p>
            Overtime eligibility (exempt vs. nonexempt status) depends on your specific job duties,
            compensation structure, industry exemptions, and collective bargaining or employment
            agreements. OvertimePayCalc does not guarantee that any user qualifies for overtime pay.
          </p>
          <p>
            Before making financial, payroll, or legal decisions, verify your applicable federal
            and state wage-and-hour rules with your employer&apos;s HR or payroll department, a
            qualified employment attorney or tax professional, the U.S. Department of Labor Wage
            and Hour Division, or your state labor agency.
          </p>
        </div>
      </section>
    </PageShell>
  );
}

export const DisclaimerPage = memo(DisclaimerPageComponent);
export default DisclaimerPage;
