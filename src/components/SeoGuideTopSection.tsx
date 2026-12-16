import { memo } from 'react';
import { ExternalLink, Info } from 'lucide-react';
import { AppRoute } from '../types/routes';
import { calculateOvertimePay, formatUSD } from '../utils/calculations';

interface SeoGuideTopSectionProps {
  onNavigate?: (route: AppRoute, hash?: string) => void;
}

const TOC_ITEMS = [
  { num: '01', label: 'Complete Guide to Overtime Pay', href: '#complete-guide' },
  { num: '02', label: 'Calculator Formulas Explained Step by Step', href: '#calculator-formulas' },
  { num: '03', label: 'Federal FLSA Overtime Rules', href: '#federal-overtime-rules' },
  { num: '04', label: 'State Overtime Rules Overview', href: '#state-overtime-rules' },
  { num: '05', label: 'How Time and a Half & Double-Time Work', href: '#time-and-a-half' },
  { num: '06', label: 'Realistic Overtime Calculation Examples', href: '#examples' },
  { num: '07', label: 'Biweekly Pay Calculation Guide', href: '#biweekly-pay-guide' },
  { num: '08', label: 'Hourly Wage Comparison Examples', href: '#hourly-wage-comparison' },
  { num: '09', label: 'Gross Pay vs. Take-Home (Net) Pay', href: '#gross-vs-net' },
  { num: '10', label: 'Common Mistakes, Methodology & Sources', href: '#common-overtime-mistakes' },
  { num: '11', label: 'Frequently Asked Questions (20 Answers)', href: '#faq' },
];

const FORMULA_ROWS = [
  {
    metric: 'Regular Pay',
    formula: 'Hourly Rate × Regular Hours',
    example: '$20.00 × 40 = $800.00',
    note: 'Straight-time gross earnings for non-overtime hours worked during a workweek.',
  },
  {
    metric: 'Overtime Hourly Rate',
    formula: 'Hourly Rate × Overtime Multiplier',
    example: '$20.00 × 1.5 = $30.00/hr',
    note: 'Uses 1.5× for standard FLSA time and a half, 2× for double time, or your custom value.',
  },
  {
    metric: 'Overtime Pay',
    formula: 'Overtime Hourly Rate × Overtime Hours',
    example: '$30.00 × 10 = $300.00',
    note: 'Gross compensation earned strictly on qualifying overtime hours.',
  },
  {
    metric: 'Total Weekly Gross Pay',
    formula: 'Regular Pay + Overtime Pay',
    example: '$800.00 + $300.00 = $1,100.00',
    note: 'Combined pre-tax gross wages for one 7-day workweek.',
  },
  {
    metric: 'Biweekly Gross Estimate',
    formula: 'Total Weekly Gross Pay × 2',
    example: '$1,100.00 × 2 = $2,200.00',
    note: 'Assumes the same weekly schedule across two consecutive 7-day workweeks (26 pay periods/yr).',
  },
  {
    metric: 'Monthly Gross Estimate',
    formula: '(Total Weekly Gross Pay × 52) ÷ 12',
    example: '($1,100.00 × 52) ÷ 12 = $4,766.67',
    note: 'Uses the true 52-week calendar average (about 4.333 weeks/month) instead of multiplying by 4.',
  },
  {
    metric: 'Annual Gross Estimate',
    formula: 'Total Weekly Gross Pay × 52',
    example: '$1,100.00 × 52 = $57,200.00',
    note: 'Full-year pre-tax estimate assuming consistent weekly hours across 52 weeks.',
  },
  {
    metric: 'Blended Hourly Rate',
    formula: 'Total Weekly Gross Pay ÷ Total Weekly Hours',
    example: '$1,100.00 ÷ 50 = $22.00/hr',
    note: 'Effective average gross pay per hour across regular and overtime hours combined.',
  },
];

const STATE_OVERTIME_OVERVIEW = [
  {
    jurisdiction: 'Federal FLSA Baseline (Most U.S. States)',
    weeklyRule: '1.5× after 40 hours/workweek',
    dailyRule: 'None under federal law',
    summary:
      'Sets the nationwide minimum standard for eligible nonexempt workers. States without stricter rules follow this federal threshold.',
    sourceLabel: 'U.S. DOL Wage & Hour Division',
    sourceUrl: 'https://www.dol.gov/agencies/whd/overtime',
  },
  {
    jurisdiction: 'California',
    weeklyRule: '1.5× after 40 hours/workweek',
    dailyRule: '1.5× after 8 hrs/day; 2× after 12 hrs/day & 7th-day rules',
    summary:
      'Enforces both daily and weekly overtime tiers plus mandatory double-time thresholds for eligible nonexempt employees unless a valid alternative workweek applies.',
    sourceLabel: 'CA Dept. of Industrial Relations (DLSE)',
    sourceUrl: 'https://www.dir.ca.gov/dlse/faq_overtime.htm',
  },
  {
    jurisdiction: 'Alaska',
    weeklyRule: '1.5× after 40 hours/workweek',
    dailyRule: '1.5× after 8 hours/workday',
    summary:
      'Requires time-and-a-half overtime pay for covered employees working more than 8 straight-time hours in a day or more than 40 straight-time hours in a week.',
    sourceLabel: 'Alaska Dept. of Labor & Workforce Dev.',
    sourceUrl: 'https://labor.alaska.gov/lss/whfaq.htm',
  },
  {
    jurisdiction: 'Nevada',
    weeklyRule: '1.5× after 40 hours/workweek',
    dailyRule: '1.5× after 8 hrs in 24-hr period (wage-threshold dependent)',
    summary:
      'Applies daily overtime after 8 hours in a 24-hour period when an employee earns less than 1.5 times the applicable Nevada minimum wage, subject to statutory exceptions.',
    sourceLabel: 'Nevada Office of the Labor Commissioner',
    sourceUrl: 'https://labor.nv.gov/',
  },
  {
    jurisdiction: 'Colorado',
    weeklyRule: '1.5× after 40 hours/workweek',
    dailyRule: '1.5× after 12 hrs/day or 12 consecutive hours',
    summary:
      'Under the Colorado Overtime and Minimum Pay Standards (COMPS) Order, covered employees earn 1.5× overtime after 40 weekly hours, 12 daily hours, or 12 consecutive hours.',
    sourceLabel: 'Colorado Div. of Labor Standards (CDLE)',
    sourceUrl: 'https://cdle.colorado.gov/dlss',
  },
  {
    jurisdiction: 'All Other U.S. States & Territories',
    weeklyRule: 'Check state statute & industry rules',
    dailyRule: 'Varies by state or occupation',
    summary:
      'Some jurisdictions enforce specialized rules for specific industries (such as healthcare, agriculture, retail, or manufacturing) or higher state salary exemption thresholds.',
    sourceLabel: 'DOL State Labor Offices Directory',
    sourceUrl: 'https://www.dol.gov/agencies/whd/state/contacts',
  },
];

const REFERENCE_BASE_RATES = [15, 18, 20, 25, 30, 40];

const TIME_AND_A_HALF_RATES = REFERENCE_BASE_RATES.map((rate) => {
  const oneFive = calculateOvertimePay({
    hourlyPay: String(rate),
    regularHours: '40',
    overtimeHours: '10',
    multiplierMode: '1.5',
    customMultiplier: '1.75',
    payFrequency: 'weekly',
  });
  const doubleTime = calculateOvertimePay({
    hourlyPay: String(rate),
    regularHours: '40',
    overtimeHours: '10',
    multiplierMode: '2',
    customMultiplier: '1.75',
    payFrequency: 'weekly',
  });

  return {
    base: formatUSD(rate),
    onePointFive: formatUSD(oneFive.overtimeHourlyRate),
    doubleTime: formatUSD(doubleTime.overtimeHourlyRate),
    weekly40Plus10: formatUSD(oneFive.weeklyTotalGross),
  };
});

function SeoGuideTopSectionComponent({ onNavigate }: SeoGuideTopSectionProps) {
  const handleDisclaimerClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/disclaimer');
    }
  };

  return (
    <div id="overtime-guide" className="bg-white">
      {/* Prominent Estimate & Employment Law Disclaimer + Table of Contents */}
      <div className="border-b border-slate-200 bg-slate-50/70 py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Prominent Estimate & Legal Variation Disclaimer */}
          <aside
            aria-label="Important Estimate and Employment Law Notice"
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <div className="text-xs sm:text-sm leading-relaxed text-slate-600">
                <strong className="font-semibold text-navy-900">
                  Important Notice — Gross Pay Estimates Only:
                </strong>{' '}
                OvertimePayCalc calculates pre-tax gross wage estimates based on the U.S. federal
                Fair Labor Standards Act (FLSA) 40-hour weekly baseline. Results do not deduct
                federal, state, or local taxes, FICA withholdings, or benefits, and do not
                automatically apply state-specific daily overtime rules, union agreements, or
                exempt/nonexempt legal classifications. Always verify official payroll rules with
                your employer or state labor department.{' '}
                <a
                  href="/disclaimer"
                  onClick={handleDisclaimerClick}
                  className="font-medium text-blue-700 hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Read full disclaimer
                </a>
                .
              </div>
            </div>
          </aside>

          {/* Table of Contents */}
          <nav
            aria-label="Guide Table of Contents"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between border-b border-slate-100 pb-3.5">
              <h2 className="font-display text-base font-bold text-navy-900">
                Table of Contents · Complete U.S. Overtime Pay Guide
              </h2>
              <span className="text-xs text-slate-500">
                11 sections · Jump directly to any topic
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
          </nav>
        </div>
      </div>

      {/* SECTION 01: Complete Guide to Overtime Pay */}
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
                How U.S. overtime compensation works, how employers define a workweek, what counts
                as hours worked, and how to verify your paycheck before payday.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Overtime pay is additional compensation paid to eligible employees who work beyond
                a standard threshold of hours during a defined workweek. Across the United States,
                the federal baseline set by the Fair Labor Standards Act (FLSA) requires covered
                employers to pay eligible nonexempt workers at least{' '}
                <strong className="font-semibold text-navy-900">
                  1.5 times their regular rate of pay
                </strong>{' '}
                for every hour worked past 40 in a single workweek.
              </p>
              <p>
                In federal payroll accounting, a{' '}
                <strong className="font-semibold text-navy-900">workweek</strong> is a fixed,
                recurring period of 168 consecutive hours—seven consecutive 24-hour periods. It does
                not need to match the calendar week (Sunday through Saturday); an employer may
                start its workweek on any day and at any hour, provided the start time remains
                consistent and is not altered week to week to avoid paying overtime.
              </p>
              <p>
                Understanding what counts as &ldquo;hours worked&rdquo; is equally important when
                auditing a pay stub. Under federal FLSA guidelines, only hours actually worked count
                toward the 40-hour overtime trigger. Paid time off—such as vacation days, sick
                leave, bereavement leave, or paid holidays when you did not work—generally does not
                count toward federal overtime unless your employer&apos;s written policy or a
                collective bargaining agreement explicitly counts those hours.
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

      {/* SECTION 02: Calculator Formulas Explained Step by Step */}
      <section
        id="calculator-formulas"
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
              Calculator Formulas Explained Step by Step
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Transparency matters when checking your wages. Below is every exact mathematical
              formula OvertimePayCalc executes in your browser, using a standard{' '}
              <span className="font-mono font-medium text-navy-900">
                $20.00/hr · 40 reg + 10 OT @ 1.5×
              </span>{' '}
              schedule to demonstrate each step.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Complete reference table of all mathematical formulas used by OvertimePayCalc
                  including regular pay, overtime pay, weekly, biweekly, monthly, annual, and
                  blended hourly rate formulas.
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
                    <th scope="col" className="px-5 py-3.5">
                      Output Metric
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Formula Used
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Worked Example
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      What It Means
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {FORMULA_ROWS.map((row) => (
                    <tr key={row.metric} className="hover:bg-slate-50/70 align-top">
                      <td className="px-5 py-3.5 font-semibold text-navy-900 whitespace-nowrap">
                        {row.metric}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-blue-700 whitespace-nowrap">
                        {row.formula}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-navy-900 whitespace-nowrap">
                        {row.example}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 leading-relaxed min-w-[240px]">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 text-xs leading-relaxed text-slate-600">
              <strong className="font-semibold text-navy-900">Precision &amp; Rounding Note:</strong>{' '}
              Intermediate steps (such as decimal hourly wages like $22.55/hr or fractional shifts
              like 6.75 hours) are calculated at full decimal precision and rounded to the nearest
              cent ($0.01) only when formatted for display. Monthly projections multiply weekly pay
              by 52 and divide by 12 so the extra days in 30- and 31-day months are properly
              reflected.
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: Federal FLSA Overtime Rules */}
      <section
        id="federal-overtime-rules"
        aria-labelledby="section-3-heading"
        className="border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold text-blue-700">Section 03</div>
            <h2
              id="section-3-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              Federal FLSA Overtime Rules
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Federal overtime protections are administered by the U.S. Department of Labor (DOL)
              Wage and Hour Division under the Fair Labor Standards Act (FLSA). Federal law sets a
              nationwide floor—never a ceiling—meaning states may enact stronger worker protections.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-slate-50/40 p-6">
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

            <article className="rounded-xl border border-slate-200 bg-slate-50/40 p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                Nonexempt vs. Exempt Classification
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Job titles alone never determine overtime eligibility. Under DOL rules, common
                &ldquo;white-collar&rdquo; exemptions (executive, administrative, professional,
                computer, and outside sales) depend on meeting strict job-duties tests and—for most
                categories—salary basis and minimum federal salary level tests. Certain industries
                (such as interstate trucking or agriculture) also carry separate statutory rules.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-slate-50/40 p-6">
              <h3 className="font-display text-base font-semibold text-navy-900">
                Regular Rate Includes Certain Extras
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Under FLSA Fact Sheet #56A, your &ldquo;regular rate of pay&rdquo; is not always
                limited to your base hourly wage. Non-discretionary payments—such as night-shift
                differentials, weekend premiums, or promised production bonuses—generally must be
                included in total straight-time earnings divided by hours worked before computing
                the overtime premium.
              </p>
            </article>
          </div>

          {/* Authoritative DOL Reference Strip */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/60 p-5">
            <div className="text-xs font-semibold text-navy-900">
              Official U.S. Department of Labor (DOL) FLSA References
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
                href="https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline underline-offset-4"
              >
                <span>DOL Fact Sheet #17A: Exemption Criteria</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.dol.gov/agencies/whd/fact-sheets/56a-regular-rate"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline underline-offset-4"
              >
                <span>DOL Fact Sheet #56A: Regular Rate of Pay</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: State Overtime Rules Overview */}
      <section
        id="state-overtime-rules"
        aria-labelledby="section-4-heading"
        className="border-b border-slate-200 bg-slate-50/50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold text-blue-700">Section 04</div>
            <h2
              id="section-4-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              State Overtime Rules Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              When both federal and state overtime statutes apply to your job, your employer must
              follow whichever standard gives you greater pay. While most U.S. states align with
              the federal 40-hour weekly rule, several states mandate daily overtime or double-time
              thresholds. Always confirm current rules directly with your state labor agency below.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Educational overview comparing federal FLSA overtime baseline with state overtime
                  rules in California, Alaska, Nevada, Colorado, and all other U.S. states with
                  official government reference links.
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
                    <th scope="col" className="px-5 py-3.5">
                      Jurisdiction
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Weekly Baseline
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Daily / Special Trigger
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Key Educational Note
                    </th>
                    <th scope="col" className="px-5 py-3.5 whitespace-nowrap">
                      Official Source
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {STATE_OVERTIME_OVERVIEW.map((row) => (
                    <tr key={row.jurisdiction} className="hover:bg-slate-50/70 align-top">
                      <td className="px-5 py-3.5 font-semibold text-navy-900 min-w-[170px]">
                        {row.jurisdiction}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700 min-w-[140px]">
                        {row.weeklyRule}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700 min-w-[165px]">
                        {row.dailyRule}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 leading-relaxed min-w-[230px]">
                        {row.summary}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <a
                          href={row.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline underline-offset-4"
                        >
                          <span>{row.sourceLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 text-xs leading-relaxed text-slate-600">
              <strong className="font-semibold text-navy-900">How to Model Daily Overtime Here:</strong>{' '}
              Because OvertimePayCalc uses a single weekly overtime bucket, employees in daily
              overtime states should total all straight-time hours in &ldquo;Regular Hours&rdquo;
              and all qualifying 1.5× overtime hours in &ldquo;Overtime Hours&rdquo; (or run a
              separate 2× estimate for double-time hours). State rules are subject to legislative
              updates and industry exemptions.
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: How Time and a Half Works */}
      <section
        id="time-and-a-half"
        aria-labelledby="section-5-heading"
        className="border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-semibold text-blue-700">Section 05</div>
              <h2
                id="section-5-heading"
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
                  <span className="font-mono text-navy-900">
                    $24.00 + ($24.00 ÷ 2) = $36.00/hr
                  </span>
                  .
                </li>
              </ul>
              <p className="text-sm leading-relaxed text-slate-600">
                On many U.S. pay stubs, employers split time-and-a-half pay into two lines: all
                hours worked paid at straight time (1.0×), plus an &ldquo;OT Premium&rdquo; line
                paying the extra 0.5× on overtime hours. Mathematically, both presentations yield
                the exact same gross total.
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

      {/* SUBSECTION: Understanding Double-Time Pay */}
      <section
        id="double-time-pay"
        aria-labelledby="double-time-heading"
        className="border-b border-slate-200 bg-slate-50/50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-blue-700">Section 05 · Double Time</div>
              <h2
                id="double-time-heading"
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
                  <strong className="font-semibold text-navy-900">
                    Employer Holiday or Premium Policies:
                  </strong>{' '}
                  Many hospitals, utilities, manufacturers, and retail employers voluntarily offer
                  2× pay on major federal holidays or emergency call-in shifts.
                </li>
                <li>
                  <strong className="font-semibold text-navy-900">
                    Union Collective Bargaining Agreements:
                  </strong>{' '}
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
                contract uses another multiplier such as 1.75× or 2.5×.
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
