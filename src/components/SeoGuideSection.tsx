import { memo } from 'react';

const GUIDE_JUMP_LINKS = [
  { label: 'What Is an Overtime Calculator?', href: '#what-is-overtime-calculator' },
  { label: 'How to Calculate Overtime', href: '#how-to-calculate' },
  { label: 'Time and a Half', href: '#time-and-a-half' },
  { label: 'Federal Overtime Rules', href: '#federal-overtime-rules' },
  { label: 'Weekly vs. Biweekly', href: '#weekly-vs-biweekly' },
  { label: 'Gross vs. Net Pay', href: '#gross-vs-net' },
  { label: 'Examples', href: '#examples' },
  { label: 'FAQ', href: '#faq' },
];

const TIME_AND_A_HALF_RATES = [
  { base: '$15.00', onePointFive: '$22.50', doubleTime: '$30.00', weekly40Plus10: '$825.00' },
  { base: '$18.00', onePointFive: '$27.00', doubleTime: '$36.00', weekly40Plus10: '$990.00' },
  { base: '$20.00', onePointFive: '$30.00', doubleTime: '$40.00', weekly40Plus10: '$1,100.00' },
  { base: '$25.00', onePointFive: '$37.50', doubleTime: '$50.00', weekly40Plus10: '$1,375.00' },
  { base: '$30.00', onePointFive: '$45.00', doubleTime: '$60.00', weekly40Plus10: '$1,650.00' },
  { base: '$40.00', onePointFive: '$60.00', doubleTime: '$80.00', weekly40Plus10: '$2,200.00' },
];

function SeoGuideSectionComponent() {
  return (
    <div id="overtime-guide" className="bg-white">
      {/* Descriptive Internal Section Navigation */}
      <nav
        aria-label="Overtime Pay Guide Sections"
        className="border-b border-slate-200 bg-slate-50/70"
      >
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
            <span className="font-semibold text-navy-900 whitespace-nowrap">
              On this page:
            </span>
            {GUIDE_JUMP_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-600 transition-colors hover:text-blue-700 hover:underline hover:underline-offset-4 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* SECTION 1: What Is an Overtime Pay Calculator? */}
      <section
        id="what-is-overtime-calculator"
        aria-labelledby="section-1-heading"
        className="border-b border-slate-200 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-semibold text-blue-700">Guide · 01</div>
              <h2
                id="section-1-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
              >
                What Is an Overtime Pay Calculator?
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                An <strong className="font-semibold text-navy-900">Overtime Pay Calculator</strong>{' '}
                is an online wage estimation tool that helps U.S. hourly employees quickly calculate
                regular straight-time wages, overtime earnings, and total gross pay across weekly,
                biweekly, monthly, and annual pay schedules.
              </p>
              <p>
                Whether you use it as a weekly overtime calculator before accepting extra shifts, a
                time and a half calculator to check your overtime hourly rate, or an hourly
                overtime calculator to verify a paycheck stub, entering your base hourly wage and
                hours worked gives you a clear pre-tax breakdown in seconds.
              </p>
              <p>
                OvertimePayCalc is built for U.S. payroll conventions in USD and applies the
                standard federal Fair Labor Standards Act (FLSA) 1.5× baseline while supporting 2×
                double-time and custom multipliers for holiday or contract rates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: How to Calculate Overtime Pay */}
      <section
        id="how-to-calculate"
        aria-labelledby="section-2-heading"
        className="border-b border-slate-200 bg-slate-50/50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-blue-700">Guide · 02</div>
            <h2
              id="section-2-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              How to Calculate Overtime Pay
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              To calculate overtime pay accurately by hand—or verify the figures in any overtime
              wage calculator—separate regular straight-time hours from overtime hours and sum the
              two gross amounts.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                01. Regular Straight-Time Pay
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Multiply your base hourly wage by the number of regular non-overtime hours worked
                in the workweek (typically up to 40 hours under federal guidelines).
              </p>
              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-navy-900">
                Regular Pay = Hourly Rate × Regular Hours
              </div>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                02. Overtime Rate &amp; Overtime Pay
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Multiply your base hourly wage by your overtime multiplier (1.5× for time and a
                half, 2× for double time, or a custom multiplier), then multiply by overtime hours.
              </p>
              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-navy-900">
                Overtime Pay = Hourly Rate × Multiplier × OT Hours
              </div>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                03. Weekly, Monthly &amp; Annual Gross
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Add regular pay and overtime pay to get weekly gross pay. Scale by ×2 for biweekly,
                ×52 for estimated annual gross income, and ×52 ÷ 12 for monthly gross estimates.
              </p>
              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-navy-900">
                Monthly Est. = Weekly Gross × 52 ÷ 12
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3: How Does Time and a Half Work? */}
      <section
        id="time-and-a-half"
        aria-labelledby="section-3-heading"
        className="border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-semibold text-blue-700">Guide · 03</div>
              <h2
                id="section-3-heading"
                className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
              >
                How Does Time and a Half Work?
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                &ldquo;Time and a half&rdquo; means you earn your normal hourly wage plus an
                additional 50% premium—or <strong className="font-semibold text-navy-900">1.5 times</strong>{' '}
                your regular hourly rate—for every qualifying overtime hour worked.
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                For example, an employee making <span className="font-mono font-medium text-navy-900">$20.00/hr</span>{' '}
                earns <span className="font-mono font-medium text-blue-700">$30.00/hr</span> during
                time-and-a-half overtime (<span className="font-mono">$20 × 1.5</span>). An
                employee earning <span className="font-mono font-medium text-navy-900">$15.00/hr</span>{' '}
                earns <span className="font-mono font-medium text-blue-700">$22.50/hr</span> for
                each overtime hour.
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                If your employer or union contract offers double-time pay (2×) for holidays or
                extended shifts, your overtime hourly rate equals twice your regular wage.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <h3 className="font-display text-sm font-semibold text-navy-900">
                  Common U.S. Hourly Wages: Time and a Half (1.5×) &amp; Double-Time (2×) Reference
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

      {/* SECTION 4: Federal Overtime Rules in the USA */}
      <section
        id="federal-overtime-rules"
        aria-labelledby="section-4-heading"
        className="border-b border-slate-200 bg-slate-50/50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold text-blue-700">Guide · 04</div>
            <h2
              id="section-4-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              Federal Overtime Rules in the USA
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Across the United States, federal overtime standards are governed by the Fair Labor
              Standards Act (FLSA), administered by the U.S. Department of Labor.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                Standard 40-Hour Federal Baseline
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Eligible nonexempt employees must receive at least 1.5 times their regular rate of
                pay for all hours worked over 40 in a single fixed 7-day workweek. Federal law does
                not require overtime simply for working weekends, nights, or holidays unless total
                weekly hours exceed 40.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                Exempt vs. Nonexempt Eligibility
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Not every U.S. employee qualifies for overtime pay. Certain salaried executive,
                administrative, professional, outside sales, and specialized industry roles may be
                classified as exempt if they meet specific federal duties and compensation tests.
                Always confirm your classification with HR or payroll.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                State Laws Are Not Built In
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Some states—including California, Alaska, Nevada, and Colorado—enforce stricter
                daily overtime thresholds (for example, after 8 or 12 hours in a single day) or
                mandatory double-time rules. Because state-specific overtime laws are not
                implemented in this calculator, verify local labor agency rules separately.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 5 & SECTION 6: Weekly vs Biweekly Overtime Pay + Gross Pay vs Net Pay */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* SECTION 5: Weekly vs Biweekly Overtime Pay */}
          <article
            id="weekly-vs-biweekly"
            aria-labelledby="section-5-heading"
            className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
          >
            <div className="text-xs font-semibold text-blue-700">Guide · 05</div>
            <h2
              id="section-5-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 [text-wrap:balance]"
            >
              Weekly vs. Biweekly Overtime Pay
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Even if your employer pays you on a biweekly schedule (every two weeks, 26 paychecks
              per year), federal FLSA rules still evaluate overtime on each{' '}
              <strong className="font-semibold text-navy-900">individual 7-day workweek</strong>—never
              averaged across two weeks.
            </p>

            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
              <h3 className="font-display text-sm font-semibold text-navy-900">
                Why Hours Cannot Be Averaged Across Two Weeks
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Suppose an eligible nonexempt employee works <span className="font-mono font-medium text-navy-900">46 hours</span> in Week 1 and{' '}
                <span className="font-mono font-medium text-navy-900">34 hours</span> in Week 2.
                Although the 2-week total is 80 hours, Week 1 still includes{' '}
                <span className="font-mono font-semibold text-blue-700">6 overtime hours</span>{' '}
                payable at 1.5× under the federal FLSA baseline.
              </p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              In OvertimePayCalc, selecting <strong className="font-semibold text-navy-900">Biweekly</strong>{' '}
              multiplies a consistent weekly schedule by 2 to estimate your two-week gross paycheck.
              If your hours vary between Week 1 and Week 2, calculate each week individually and
              add the two weekly gross totals together.
            </p>
          </article>

          {/* SECTION 6: Gross Pay vs Net Pay */}
          <article
            id="gross-vs-net"
            aria-labelledby="section-6-heading"
            className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
          >
            <div className="text-xs font-semibold text-blue-700">Guide · 06</div>
            <h2
              id="section-6-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 [text-wrap:balance]"
            >
              Gross Pay vs. Net Pay
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              All results shown in this Overtime Pay Calculator represent estimated{' '}
              <strong className="font-semibold text-navy-900">gross pay</strong>—your total earned
              wages before taxes and payroll deductions are withheld.
            </p>

            <dl className="mt-5 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
              <div className="grid grid-cols-12 gap-3 py-3">
                <dt className="col-span-4 font-semibold text-navy-900">Gross Pay</dt>
                <dd className="col-span-8 text-slate-600">
                  Total regular pay plus overtime pay earned during the pay period before any
                  withholdings.
                </dd>
              </div>
              <div className="grid grid-cols-12 gap-3 py-3">
                <dt className="col-span-4 font-semibold text-navy-900">Not Deducted</dt>
                <dd className="col-span-8 text-slate-600">
                  Federal, state, and local income taxes, Social Security (6.2%) and Medicare
                  (1.45%) FICA taxes, health/dental premiums, 401(k) contributions, and HSA/FSA
                  deferrals.
                </dd>
              </div>
              <div className="grid grid-cols-12 gap-3 py-3">
                <dt className="col-span-4 font-semibold text-navy-900">Net (Take-Home)</dt>
                <dd className="col-span-8 text-slate-600">
                  The actual deposit you receive after all mandatory tax withholdings and voluntary
                  benefit deductions. Take-home pay is always lower than gross pay.
                </dd>
              </div>
            </dl>
          </article>
        </div>
      </section>
    </div>
  );
}

export const SeoGuideSection = memo(SeoGuideSectionComponent);
export default SeoGuideSection;
