import { memo } from 'react';
import { ExternalLink } from 'lucide-react';

const TOC_ITEMS = [
  { num: '01', label: 'Complete Guide to Overtime Pay', href: '#complete-guide' },
  { num: '02', label: 'Understanding Federal Overtime Rules', href: '#federal-overtime-rules' },
  { num: '03', label: 'How Time and a Half Works', href: '#time-and-a-half' },
  { num: '04', label: 'Understanding Double-Time Pay', href: '#double-time-pay' },
  { num: '05', label: 'Weekly Overtime Calculation Examples', href: '#examples' },
  { num: '06', label: 'Biweekly Pay Calculation Guide', href: '#biweekly-pay-guide' },
  { num: '07', label: 'Hourly Wage Comparison Examples', href: '#hourly-wage-comparison' },
  { num: '08', label: 'Gross Pay vs. Net Pay', href: '#gross-vs-net' },
  { num: '09', label: 'Common Overtime Calculation Mistakes', href: '#common-overtime-mistakes' },
  { num: '10', label: 'Frequently Asked Questions', href: '#faq' },
];

const TIME_AND_A_HALF_RATES = [
  { base: '$15.00', onePointFive: '$22.50', doubleTime: '$30.00', weekly40Plus10: '$825.00' },
  { base: '$18.00', onePointFive: '$27.00', doubleTime: '$36.00', weekly40Plus10: '$990.00' },
  { base: '$20.00', onePointFive: '$30.00', doubleTime: '$40.00', weekly40Plus10: '$1,100.00' },
  { base: '$25.00', onePointFive: '$37.50', doubleTime: '$50.00', weekly40Plus10: '$1,375.00' },
  { base: '$30.00', onePointFive: '$45.00', doubleTime: '$60.00', weekly40Plus10: '$1,650.00' },
  { base: '$40.00', onePointFive: '$60.00', doubleTime: '$80.00', weekly40Plus10: '$2,200.00' },
];

function SeoGuideTopSectionComponent() {
  return (
    <div id="overtime-guide" className="bg-white">
      {/* Table of Contents */}
      <nav
        aria-label="Guide Table of Contents"
        className="border-b border-slate-200 bg-slate-50/70 py-8 sm:py-10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between border-b border-slate-100 pb-3.5">
              <h2 className="font-display text-base font-bold text-navy-900">
                Table of Contents · U.S. Overtime Pay Guide
              </h2>
              <span className="text-xs text-slate-500">
                Jump directly to any section below
              </span>
            </div>

            <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {TOC_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-baseline gap-2.5 text-sm text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded py-0.5"
                  >
                    <span className="font-mono text-xs font-semibold text-blue-700/80 shrink-0">
                      {item.num}.
                    </span>
                    <span className="group-hover:underline underline-offset-4">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </nav>

      {/* SECTION 1: Complete Guide to Overtime Pay */}
      <section
        id="complete-guide"
        aria-labelledby="section-1-heading"
        className="border-b border-slate-200 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-semibold text-blue-700">Section 01</div>
              <h2
                id="section-1-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
              >
                Complete Guide to Overtime Pay
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                How U.S. overtime wages work, how employers define a workweek, and how to use this
                calculator to check gross pay before payday.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Overtime pay is additional compensation paid to eligible employees who work beyond
                a standard threshold of hours during a defined workweek. Across the United States,
                the federal baseline set by the Fair Labor Standards Act (FLSA) requires covered
                employers to pay eligible nonexempt workers at least{' '}
                <strong className="font-semibold text-navy-900">1.5 times their regular rate of pay</strong>{' '}
                for every hour worked past 40 in a single workweek.
              </p>
              <p>
                In federal payroll accounting, a <strong className="font-semibold text-navy-900">workweek</strong>{' '}
                is a fixed, recurring period of 168 consecutive hours—seven consecutive 24-hour
                periods. It does not need to align with the calendar week (Sunday through Saturday);
                an employer may begin its workweek on any day and at any hour, provided the schedule
                is applied consistently rather than shifted to avoid overtime.
              </p>
              <p>
                Understanding what counts as &ldquo;hours worked&rdquo; is equally important. Under
                federal guidelines, only hours actually worked count toward the 40-hour overtime
                threshold. Paid time off—such as vacation days, sick leave, bereavement leave, or
                paid holidays when you did not work—generally does not count toward overtime unless
                an employer policy or collective bargaining agreement explicitly provides otherwise.
              </p>

              {/* Core Formula Summary */}
              <div className="pt-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold text-navy-900">Regular Pay</div>
                  <div className="mt-1.5 font-mono text-xs text-slate-700">
                    Hourly Rate × Regular Hours
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold text-navy-900">Overtime Pay</div>
                  <div className="mt-1.5 font-mono text-xs text-slate-700">
                    Hourly Rate × Multiplier × OT Hours
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold text-navy-900">Weekly Gross Pay</div>
                  <div className="mt-1.5 font-mono text-xs text-slate-700">
                    Regular Pay + Overtime Pay
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Understanding Federal Overtime Rules */}
      <section
        id="federal-overtime-rules"
        aria-labelledby="section-2-heading"
        className="border-b border-slate-200 bg-slate-50/50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold text-blue-700">Section 02</div>
            <h2
              id="section-2-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              Understanding Federal Overtime Rules
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Federal overtime protections are administered by the U.S. Department of Labor (DOL)
              Wage and Hour Division under the Fair Labor Standards Act (FLSA). Federal law creates
              a nationwide floor—never a ceiling—meaning states may enact stronger worker
              protections.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                The 40-Hour Federal Baseline
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Under the FLSA, eligible nonexempt employees earn at least 1.5× their regular rate
                for all hours worked over 40 in a single workweek. Federal law places no cap on the
                number of hours employees aged 16 and older may work in a week, and does not
                require extra pay solely for weekends, nights, or holidays unless total weekly
                hours exceed 40.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                Nonexempt vs. Exempt Classification
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Job titles alone do not determine overtime eligibility. Under federal rules,
                exemptions for executive, administrative, professional, computer, and outside sales
                roles depend on meeting specific job-duties criteria and—for most categories—salary
                basis and minimum salary level tests. Some industries (such as certain agricultural
                or interstate motor carrier roles) also have distinct statutory provisions.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                Federal Rules vs. State-Specific Laws
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                When a state law provides greater overtime pay than the FLSA, the employer must
                follow the more protective standard. For instance, California, Alaska, Nevada, and
                Colorado include daily overtime triggers (such as hours past 8 or 12 in one day),
                and California also requires double time in specific situations. State-specific
                rules are not built into this calculator and must be checked separately.
              </p>
            </article>
          </div>

          {/* Authoritative DOL Reference Strip */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold text-navy-900">
              Official U.S. Department of Labor (DOL) References
            </div>
            <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href="https://www.dol.gov/agencies/whd/overtime"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline underline-offset-4"
              >
                <span>DOL Overtime Pay Overview</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline underline-offset-4"
              >
                <span>DOL Fact Sheet #23: Overtime Requirements</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.dol.gov/agencies/whd/state/contacts"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline underline-offset-4"
              >
                <span>State Labor Offices Directory</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: How Time and a Half Works */}
      <section
        id="time-and-a-half"
        aria-labelledby="section-3-heading"
        className="border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-semibold text-blue-700">Section 03</div>
              <h2
                id="section-3-heading"
                className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
              >
                How Time and a Half Works
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                &ldquo;Time and a half&rdquo; means earning your standard hourly wage plus an
                additional 50% overtime premium—equal to{' '}
                <strong className="font-semibold text-navy-900">1.5 times</strong> your regular
                hourly rate—for every qualifying overtime hour.
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                You can calculate time and a half in two equivalent ways. For a{' '}
                <span className="font-mono font-medium text-navy-900">$24.00/hr</span> base wage:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600">
                <li>
                  <strong className="font-semibold text-navy-900">Direct multiplier:</strong>{' '}
                  <span className="font-mono text-navy-900">$24.00 × 1.5 = $36.00/hr</span>.
                </li>
                <li>
                  <strong className="font-semibold text-navy-900">Base plus half:</strong>{' '}
                  <span className="font-mono text-navy-900">$24.00 + ($24.00 ÷ 2) = $36.00/hr</span>.
                </li>
              </ul>
              <p className="text-sm leading-relaxed text-slate-600">
                Note that under federal FLSA rules, the &ldquo;regular rate of pay&rdquo; used for
                the 1.5× calculation includes not only base hourly wages but also certain
                non-discretionary pay such as shift differentials or guaranteed attendance bonuses,
                divided by total hours worked in that week.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <h3 className="font-display text-sm font-semibold text-navy-900">
                  Time and a Half (1.5×) &amp; Double-Time (2×) Hourly Rate Reference
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">
                    Reference table showing base hourly rates, 1.5x time and a half rates, 2x
                    double-time rates, and weekly gross pay for 40 regular plus 10 overtime hours.
                  </caption>
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                      <th scope="col" className="px-5 py-3 font-medium">
                        Base Rate
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-medium">
                        1.5× Overtime Rate
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-medium">
                        2× Double-Time
                      </th>
                      <th scope="col" className="px-5 py-3 text-right font-semibold text-navy-900">
                        40 Reg + 10 OT (1.5×)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-xs sm:text-sm tabular-nums">
                    {TIME_AND_A_HALF_RATES.map((row) => (
                      <tr key={row.base} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3 font-medium text-navy-900">{row.base}/hr</td>
                        <td className="px-4 py-3 text-right font-semibold text-blue-700">
                          {row.onePointFive}/hr
                        </td>
                        <td className="px-4 py-3 text-right text-slate-600">
                          {row.doubleTime}/hr
                        </td>
                        <td className="px-5 py-3 text-right font-semibold text-navy-900">
                          {row.weekly40Plus10}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Understanding Double-Time Pay */}
      <section
        id="double-time-pay"
        aria-labelledby="section-4-heading"
        className="border-b border-slate-200 bg-slate-50/50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-blue-700">Section 04</div>
              <h2
                id="section-4-heading"
                className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
              >
                Understanding Double-Time Pay
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Double-time pay compensates eligible employees at{' '}
                <strong className="font-semibold text-navy-900">2 times (2×)</strong> their regular
                hourly rate—effectively adding a 100% premium on top of base hourly wages.
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                The federal FLSA does <strong className="font-semibold text-navy-900">not</strong>{' '}
                mandate double-time pay under any circumstances. Instead, double time applies in
                the United States through three common pathways:
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
                <li>
                  <strong className="font-semibold text-navy-900">Employer Holiday or Premium Policies:</strong>{' '}
                  Many hospitals, utilities, manufacturers, and retail employers voluntarily offer
                  2× pay on major federal holidays or emergency call-in shifts.
                </li>
                <li>
                  <strong className="font-semibold text-navy-900">Union Collective Bargaining Agreements:</strong>{' '}
                  Trade and union contracts frequently define 2× tiers for Sunday shifts, holiday
                  hours, or extended daily schedules.
                </li>
                <li>
                  <strong className="font-semibold text-navy-900">State-Specific Labor Laws:</strong>{' '}
                  Certain states—most notably California—require 2× double time for eligible
                  nonexempt workers beyond 12 hours in a single workday or beyond 8 hours on a
                  seventh consecutive workday in a workweek.
                </li>
              </ul>
            </div>

            <aside className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                Step-by-Step Double-Time Example
              </h3>
              <p className="mt-1.5 text-xs text-slate-500">
                $30.00/hr base wage · 40 regular hours + 8 holiday hours at 2×
              </p>

              <dl className="mt-4 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="text-slate-600">Regular Pay ($30 × 40 hrs)</dt>
                  <dd className="font-mono font-semibold tabular-nums text-navy-900">$1,200.00</dd>
                </div>
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="text-slate-600">Double-Time Rate ($30 × 2)</dt>
                  <dd className="font-mono font-semibold tabular-nums text-blue-700">$60.00/hr</dd>
                </div>
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="text-slate-600">Double-Time Pay ($60 × 8 hrs)</dt>
                  <dd className="font-mono font-semibold tabular-nums text-blue-700">$480.00</dd>
                </div>
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="font-semibold text-navy-900">Total Weekly Gross Pay</dt>
                  <dd className="font-mono font-bold tabular-nums text-navy-900">$1,680.00</dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                To model a double-time shift in OvertimePayCalc, select the{' '}
                <strong className="font-semibold text-navy-900">2x</strong> multiplier above—or
                choose <strong className="font-semibold text-navy-900">Custom</strong> if your
                contract uses a different multiplier such as 1.75× or 2.5×.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export const SeoGuideTopSection = memo(SeoGuideTopSectionComponent);
export default SeoGuideTopSection;
