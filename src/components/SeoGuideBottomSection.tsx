import { memo } from 'react';
import { ExternalLink } from 'lucide-react';
import { calculateOvertimePay, formatUSD } from '../utils/calculations';

const COMPARISON_HOURLY_RATES = [15, 20, 25, 30, 35];

const COMPARISON_ROWS = COMPARISON_HOURLY_RATES.map((rate) => {
  const base40 = calculateOvertimePay({
    hourlyPay: String(rate),
    regularHours: '40',
    overtimeHours: '0',
    multiplierMode: '1.5',
    customMultiplier: '1.75',
    payFrequency: 'weekly',
  });
  const plus5 = calculateOvertimePay({
    hourlyPay: String(rate),
    regularHours: '40',
    overtimeHours: '5',
    multiplierMode: '1.5',
    customMultiplier: '1.75',
    payFrequency: 'weekly',
  });
  const plus10 = calculateOvertimePay({
    hourlyPay: String(rate),
    regularHours: '40',
    overtimeHours: '10',
    multiplierMode: '1.5',
    customMultiplier: '1.75',
    payFrequency: 'weekly',
  });

  return {
    rate,
    otRate: base40.overtimeHourlyRate,
    weekly40: base40.weeklyTotalGross,
    annual40: base40.annualTotalGross,
    weekly45: plus5.weeklyTotalGross,
    annual45: plus5.annualTotalGross,
    weekly50: plus10.weeklyTotalGross,
    annual50: plus10.annualTotalGross,
  };
});

const COMMON_MISTAKES = [
  {
    num: '01',
    title: 'Averaging hours across a two-week biweekly pay period',
    body: 'Under federal FLSA rules, overtime is calculated separately for each 7-day workweek. Working 48 hours in Week 1 and 32 hours in Week 2 equals 80 total hours, yet the 8 hours over 40 in Week 1 still count as overtime for eligible nonexempt employees.',
  },
  {
    num: '02',
    title: 'Counting paid holidays, vacation, or sick hours toward the 40-hour trigger',
    body: 'Unless an employer policy or union contract states otherwise, federal law only counts hours actually worked toward overtime. If you take 8 hours of paid vacation on Monday and work 36 hours Tuesday through Friday (44 paid hours total), only 36 hours were worked—so federal overtime does not apply.',
  },
  {
    num: '03',
    title: 'Confusing gross overtime pay estimates with net take-home pay',
    body: 'Overtime calculators display gross wages before taxes and payroll deductions. Relying on gross totals for rent or loan budgets without accounting for federal and state income tax withholding, FICA taxes, and benefit deductions can create cash-flow surprises.',
  },
  {
    num: '04',
    title: 'Assuming all salaried workers are exempt—or that all states use identical rules',
    body: 'Receiving a fixed salary does not automatically make an employee exempt from overtime; federal exemption requires meeting specific duties and salary tests. Likewise, workers in states with daily overtime laws (such as California, Alaska, Nevada, or Colorado) may earn overtime before reaching 40 weekly hours.',
  },
  {
    num: '05',
    title: 'Overlooking shift differentials or non-discretionary bonuses',
    body: 'If you receive night-shift differentials, weekend premiums, or promised production bonuses, federal FLSA rules often require folding those earnings into your "regular rate of pay" before computing the 1.5× overtime rate, which can make your true overtime rate slightly higher than 1.5× your base wage.',
  },
];

const OFFICIAL_SOURCES = [
  {
    title: 'U.S. Department of Labor — Overtime Pay (WHD)',
    url: 'https://www.dol.gov/agencies/whd/overtime',
    note: 'Official federal FLSA overtime standards and guidance.',
  },
  {
    title: 'U.S. Department of Labor — Handy Reference Guide to the FLSA',
    url: 'https://www.dol.gov/agencies/whd/compliance-assistance/handy-reference-guide-flsa',
    note: 'Covers workweek definitions, hours worked, and coverage rules.',
  },
  {
    title: 'U.S. Department of Labor — Fact Sheet #56A (Regular Rate of Pay)',
    url: 'https://www.dol.gov/agencies/whd/fact-sheets/56a-regular-rate',
    note: 'Explains how shift differentials and bonuses affect overtime pay.',
  },
  {
    title: 'U.S. Department of Labor — State Labor Offices',
    url: 'https://www.dol.gov/agencies/whd/state/contacts',
    note: 'Find your state labor department to verify state-specific overtime laws.',
  },
  {
    title: 'IRS — Tax Withholding Estimator',
    url: 'https://www.irs.gov/individuals/tax-withholding-estimator',
    note: 'Official IRS tool for estimating federal tax withholding on wages.',
  },
];

function SeoGuideBottomSectionComponent() {
  return (
    <div className="bg-white">
      {/* SECTION 6: Biweekly Pay Calculation Guide */}
      <section
        id="biweekly-pay-guide"
        aria-labelledby="section-6-heading"
        className="border-b border-slate-200 bg-slate-50/50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-semibold text-blue-700">Section 06</div>
              <h2
                id="section-6-heading"
                className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
              >
                Biweekly Pay Calculation Guide
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                A biweekly payroll schedule pays employees every two weeks—resulting in{' '}
                <strong className="font-semibold text-navy-900">26 paychecks per year</strong> (not
                24, which is semi-monthly). Because two calendar months each year contain three
                biweekly paydays, annual gross income equals Biweekly Gross × 26 (the same as
                Weekly Gross × 52).
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                Crucially, even when your employer pays biweekly, federal FLSA rules prohibit
                averaging hours across two weeks to avoid overtime. Each 7-day workweek stands on
                its own. If your hours fluctuate between Week 1 and Week 2, calculate each week
                separately and combine the two gross totals.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <h3 className="font-display text-sm font-semibold text-navy-900">
                  Biweekly Example at $25.00/hr (1.5× Overtime = $37.50/hr)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">
                    Comparison of consistent versus uneven biweekly workweeks at $25.00 per hour
                    showing why federal overtime is computed per individual workweek.
                  </caption>
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                      <th scope="col" className="px-5 py-3 font-medium">
                        Biweekly Scenario
                      </th>
                      <th scope="col" className="px-3 py-3 text-right font-medium">
                        Week 1
                      </th>
                      <th scope="col" className="px-3 py-3 text-right font-medium">
                        Week 2
                      </th>
                      <th scope="col" className="px-3 py-3 text-right font-medium">
                        OT Hours
                      </th>
                      <th scope="col" className="px-5 py-3 text-right font-semibold text-navy-900">
                        Biweekly Gross
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    <tr className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-medium text-navy-900">
                        Consistent Weeks
                        <div className="text-xs font-normal text-slate-500">
                          45 hrs + 45 hrs (90 total)
                        </div>
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono tabular-nums text-slate-600">
                        $1,187.50
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono tabular-nums text-slate-600">
                        $1,187.50
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono tabular-nums text-blue-700 font-medium">
                        10 hrs
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono tabular-nums font-semibold text-navy-900">
                        $2,375.00
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 bg-blue-50/35">
                      <td className="px-5 py-3.5 font-medium text-navy-900">
                        Uneven Weeks (No Averaging)
                        <div className="text-xs font-normal text-slate-500">
                          48 hrs + 32 hrs (80 total)
                        </div>
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono tabular-nums text-slate-600">
                        $1,300.00
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono tabular-nums text-slate-600">
                        $800.00
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono tabular-nums text-blue-700 font-medium">
                        8 hrs
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono tabular-nums font-semibold text-navy-900">
                        $2,100.00
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-3 text-xs leading-relaxed text-slate-600">
                In the uneven schedule above, averaging 80 hours at straight time would yield
                $2,000.00—underpaying by <strong className="font-mono text-navy-900">$100.00</strong>{' '}
                compared with the required week-by-week FLSA calculation ($2,100.00).
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Hourly Wage Comparison Examples */}
      <section
        id="hourly-wage-comparison"
        aria-labelledby="section-7-heading"
        className="border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold text-blue-700">Section 07</div>
            <h2
              id="section-7-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              Hourly Wage Comparison Examples
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              See how adding 5 or 10 weekly overtime hours at the standard 1.5× federal FLSA rate
              impacts weekly and estimated annual gross pay across common U.S. hourly wages. All
              annual figures multiply weekly gross pay by 52 weeks before taxes and deductions.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Comparison of weekly and estimated annual gross pay for $15, $20, $25, $30, and
                  $35 hourly rates across 40 hours, 45 hours, and 50 hours per week at 1.5x overtime.
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                    <th scope="col" className="px-5 py-3.5 font-semibold text-navy-900">
                      Hourly Rate (1.5× OT)
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-right font-medium">
                      40 hrs / wk
                      <span className="block text-[11px] font-normal text-slate-500">
                        Weekly · Annual
                      </span>
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-right font-medium">
                      45 hrs / wk (5 OT)
                      <span className="block text-[11px] font-normal text-slate-500">
                        Weekly · Annual
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-right font-semibold text-navy-900">
                      50 hrs / wk (10 OT)
                      <span className="block text-[11px] font-normal text-slate-500">
                        Weekly · Annual
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-xs sm:text-sm tabular-nums">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.rate} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5">
                        <span className="font-semibold text-navy-900">
                          {formatUSD(row.rate)}/hr
                        </span>
                        <span className="block text-xs text-blue-700">
                          OT: {formatUSD(row.otRate)}/hr
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-700">
                        <span className="font-medium text-navy-900">
                          {formatUSD(row.weekly40)}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {formatUSD(row.annual40)}/yr
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-700">
                        <span className="font-medium text-navy-900">
                          {formatUSD(row.weekly45)}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {formatUSD(row.annual45)}/yr
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="font-semibold text-blue-700">
                          {formatUSD(row.weekly50)}
                        </span>
                        <span className="block text-xs text-slate-600">
                          {formatUSD(row.annual50)}/yr
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: Gross Pay vs Net Pay */}
      <section
        id="gross-vs-net"
        aria-labelledby="section-8-heading"
        className="border-b border-slate-200 bg-slate-50/50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="text-xs font-semibold text-blue-700">Section 08</div>
              <h2
                id="section-8-heading"
                className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
              >
                Gross Pay vs. Net Pay
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Every figure generated by OvertimePayCalc is an estimate of{' '}
                <strong className="font-semibold text-navy-900">gross pay</strong>—your total earned
                wages before payroll taxes and voluntary benefit deductions are withheld. Your{' '}
                <strong className="font-semibold text-navy-900">net (take-home) pay</strong> is the
                smaller amount deposited to your bank account on payday.
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                A widespread myth is that overtime wages are taxed at a separate, punitive tax rate.
                In reality, overtime pay is taxed as ordinary income under the same graduated
                federal income tax brackets as regular wages. However, a single paycheck with heavy
                overtime can trigger higher <em>temporary withholding</em> because payroll software
                estimates withholding as if you earned that larger amount every pay period. Any
                over-withholding is reconciled when you file your annual federal tax return.
              </p>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                What Separates Gross Wages From Your Take-Home Paycheck
              </h3>
              <dl className="mt-4 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                <div className="grid grid-cols-12 gap-3 py-3">
                  <dt className="col-span-5 font-semibold text-navy-900">
                    Federal, State &amp; Local Tax
                  </dt>
                  <dd className="col-span-7 text-slate-600">
                    Withheld based on your Form W-4 elections, filing status, and state or city
                    income tax brackets.
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-3 py-3">
                  <dt className="col-span-5 font-semibold text-navy-900">FICA Payroll Taxes</dt>
                  <dd className="col-span-7 text-slate-600">
                    Social Security (6.2% up to the annual IRS wage base limit) and Medicare
                    (1.45%, plus Additional Medicare Tax above IRS statutory thresholds).
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-3 py-3">
                  <dt className="col-span-5 font-semibold text-navy-900">
                    Benefit &amp; Other Deductions
                  </dt>
                  <dd className="col-span-7 text-slate-600">
                    Health, dental, and vision premiums, 401(k) or 403(b) contributions, HSA/FSA
                    deferrals, union dues, or court-ordered withholdings.
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-slate-500">
                To estimate federal tax withholding, use the official{' '}
                <a
                  href="https://www.irs.gov/individuals/tax-withholding-estimator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-700 hover:underline underline-offset-4"
                >
                  IRS Tax Withholding Estimator
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Common Overtime Calculation Mistakes + Official Sources & Educational Disclaimer */}
      <section
        id="common-overtime-mistakes"
        aria-labelledby="section-9-heading"
        className="border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold text-blue-700">Section 09</div>
            <h2
              id="section-9-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              Common Overtime Calculation Mistakes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Even straightforward hourly schedules can produce surprising pay stubs when common
              federal payroll rules are overlooked. Review these five frequent mistakes when
              estimating your overtime wages.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMMON_MISTAKES.map((item) => (
              <article
                key={item.num}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-5"
              >
                <div className="font-mono text-xs font-semibold text-blue-700">
                  Mistake {item.num}
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </article>
            ))}
          </div>

          {/* Official Government Resources & Clear Educational Disclaimer */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                Official Government Sources &amp; Reference Links
              </h3>
              <ul className="mt-3.5 divide-y divide-slate-100 text-sm">
                {OFFICIAL_SOURCES.map((src) => (
                  <li key={src.url} className="py-2.5 first:pt-0 last:pb-0">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline underline-offset-4"
                    >
                      <span>{src.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="mt-0.5 text-xs text-slate-500">{src.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-base font-semibold text-navy-900">
                  Educational Disclaimer
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  All explanations, tables, and calculations on OvertimePayCalc are published for
                  general educational and estimation purposes only. Results represent estimated
                  gross pay before taxes and payroll deductions and follow the standard U.S.
                  federal FLSA 1.5× weekly baseline for eligible nonexempt employees.
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  State-specific overtime laws, local ordinances, union agreements, and individual
                  exempt/nonexempt classifications vary and are not evaluated by this website.
                  Nothing on this page constitutes legal, tax, or financial advice—always confirm
                  applicable rules with your employer&apos;s payroll department, a qualified
                  professional, or the U.S. Department of Labor.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export const SeoGuideBottomSection = memo(SeoGuideBottomSectionComponent);
export default SeoGuideBottomSection;
