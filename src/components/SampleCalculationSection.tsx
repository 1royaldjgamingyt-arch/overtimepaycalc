import { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CalculatorInputs, SAMPLE_SCENARIOS, SampleScenario } from '../types/calculator';
import {
  calculateOvertimePay,
  formatHours,
  formatMultiplier,
  formatUSD,
} from '../utils/calculations';

interface SampleCalculationSectionProps {
  onLoadScenario: (inputs: CalculatorInputs, label: string) => void;
}

const DECIMAL_EXAMPLE_INPUTS: CalculatorInputs = {
  hourlyPay: '22.50',
  regularHours: '40',
  overtimeHours: '6.5',
  multiplierMode: '1.5',
  customMultiplier: '1.75',
  payFrequency: 'weekly',
};

function SampleCalculationSectionComponent({
  onLoadScenario,
}: SampleCalculationSectionProps) {
  const featuredScenario: SampleScenario = SAMPLE_SCENARIOS[0];
  const featuredResult = calculateOvertimePay(featuredScenario.inputs);
  const decimalResult = calculateOvertimePay(DECIMAL_EXAMPLE_INPUTS);

  return (
    <section
      id="examples"
      aria-labelledby="examples-heading"
      className="border-b border-slate-200 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-blue-700">Section 05</div>
            <h2
              id="examples-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              Weekly Overtime Calculation Examples
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Walk through two complete weekly overtime calculations step by step—one standard
              whole-dollar example and one decimal-hour shift—or load any scenario straight into
              the calculator.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onLoadScenario(
                featuredScenario.inputs,
                `Loaded "${featuredScenario.title}" ($20.00/hr, 40 reg + 10 OT hrs at 1.5x) into calculator.`,
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-navy-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <span>Load $20/hr Example Into Calculator</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Example A: Whole-Dollar $20/hr Step-by-Step Worked Math Card */}
        <article className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Step-by-step arithmetic */}
            <div className="lg:col-span-7">
              <h3 className="font-display text-base font-semibold text-navy-900">
                Example A: $20.00/hr · 40 Regular + 10 Overtime Hours (1.5×)
              </h3>
              <ol className="mt-4 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                <li className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-semibold text-navy-900">1. Regular Pay</span>
                    <div className="font-mono text-xs text-slate-500">
                      {formatUSD(featuredResult.hourlyRate)}/hr ×{' '}
                      {formatHours(featuredResult.regularHours)} regular hours
                    </div>
                  </div>
                  <span className="font-mono text-base font-semibold tabular-nums text-navy-900">
                    {formatUSD(featuredResult.weeklyRegularPay)}
                  </span>
                </li>

                <li className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-semibold text-navy-900">2. Overtime Hourly Rate</span>
                    <div className="font-mono text-xs text-slate-500">
                      {formatUSD(featuredResult.hourlyRate)}/hr ×{' '}
                      {formatMultiplier(featuredResult.effectiveMultiplier)} time and a half
                    </div>
                  </div>
                  <span className="font-mono text-base font-semibold tabular-nums text-blue-700">
                    {formatUSD(featuredResult.overtimeHourlyRate)}/hr
                  </span>
                </li>

                <li className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-semibold text-navy-900">3. Overtime Pay</span>
                    <div className="font-mono text-xs text-slate-500">
                      {formatUSD(featuredResult.overtimeHourlyRate)}/hr ×{' '}
                      {formatHours(featuredResult.overtimeHours)} overtime hours
                    </div>
                  </div>
                  <span className="font-mono text-base font-semibold tabular-nums text-blue-700">
                    {formatUSD(featuredResult.weeklyOvertimePay)}
                  </span>
                </li>

                <li className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between bg-slate-50/80 px-3 -mx-3 rounded">
                  <div>
                    <span className="font-semibold text-navy-900">4. Total Weekly Gross Pay</span>
                    <div className="font-mono text-xs text-slate-500">
                      {formatUSD(featuredResult.weeklyRegularPay)} +{' '}
                      {formatUSD(featuredResult.weeklyOvertimePay)} (gross, before taxes)
                    </div>
                  </div>
                  <span className="font-mono text-lg font-bold tabular-nums text-navy-900">
                    {formatUSD(featuredResult.weeklyTotalGross)}
                  </span>
                </li>
              </ol>
            </div>

            {/* Resulting Multi-Period Gross Summary */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-5">
              <div>
                <h3 className="font-display text-base font-semibold text-navy-900">
                  Projected Gross Income Estimates
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Based on a consistent 50-hour schedule before taxes &amp; deductions.
                </p>

                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-baseline justify-between border-b border-slate-200/80 pb-2.5">
                    <dt className="text-slate-600">Total Weekly Gross Pay</dt>
                    <dd className="font-mono font-semibold tabular-nums text-navy-900">
                      {formatUSD(featuredResult.weeklyTotalGross)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-slate-200/80 pb-2.5">
                    <dt className="text-slate-600">Biweekly Gross Estimate (×2)</dt>
                    <dd className="font-mono font-semibold tabular-nums text-navy-900">
                      {formatUSD(featuredResult.biweeklyTotalGross)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-slate-200/80 pb-2.5">
                    <dt className="text-slate-600">Monthly Gross Estimate (×52 ÷ 12)</dt>
                    <dd className="font-mono font-semibold tabular-nums text-navy-900">
                      {formatUSD(featuredResult.monthlyTotalGross)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="font-medium text-navy-900">Annual Gross Estimate (×52)</dt>
                    <dd className="font-mono text-base font-bold tabular-nums text-blue-700">
                      {formatUSD(featuredResult.annualTotalGross)}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-slate-500">
                Effective blended hourly rate:{' '}
                <strong className="font-mono font-semibold text-navy-900">
                  {formatUSD(featuredResult.blendedHourlyRate)}/hr
                </strong>{' '}
                across all 50 hours.
              </p>
            </div>
          </div>
        </article>

        {/* Example B: Decimal Wage & Fractional Overtime Hours */}
        <article className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-navy-900">
                Example B: Decimal Wage &amp; Fractional Hours ($22.50/hr · 40 Reg + 6.5 OT @ 1.5×)
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Regular pay is{' '}
                <span className="font-mono font-medium text-navy-900">
                  $22.50 × 40 = {formatUSD(decimalResult.weeklyRegularPay)}
                </span>
                . The 1.5× overtime rate is{' '}
                <span className="font-mono font-medium text-blue-700">
                  {formatUSD(decimalResult.overtimeHourlyRate)}/hr
                </span>{' '}
                ($22.50 × 1.5), producing{' '}
                <span className="font-mono font-medium text-blue-700">
                  {formatUSD(decimalResult.weeklyOvertimePay)}
                </span>{' '}
                for 6.5 overtime hours and{' '}
                <span className="font-mono font-semibold text-navy-900">
                  {formatUSD(decimalResult.weeklyTotalGross)}
                </span>{' '}
                in weekly gross pay ({formatUSD(decimalResult.annualTotalGross)} estimated annual
                gross).
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onLoadScenario(
                  DECIMAL_EXAMPLE_INPUTS,
                  'Loaded decimal shift example ($22.50/hr, 40 reg + 6.5 OT hrs at 1.5x) into calculator.',
                )
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-navy-900 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>Load Decimal Example</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Additional One-Click Interactive Presets */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-navy-900">
            Load Another Overtime Scenario Into the Calculator
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
            {SAMPLE_SCENARIOS.map((scenario) => {
              const scenarioResult = calculateOvertimePay(scenario.inputs);
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() =>
                    onLoadScenario(
                      scenario.inputs,
                      `Loaded "${scenario.title}" (${scenario.role}) into the calculator.`,
                    )
                  }
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-all duration-150 hover:border-blue-300 hover:shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-500">
                        {scenario.role}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-navy-900 group-hover:text-blue-700 transition-colors">
                      {scenario.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {scenario.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-3">
                    <span className="text-xs text-slate-500">
                      {scenarioResult.periodLabel} Gross
                    </span>
                    <span className="font-mono text-sm font-semibold tabular-nums text-navy-900">
                      {formatUSD(scenarioResult.periodTotalGross)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export const SampleCalculationSection = memo(SampleCalculationSectionComponent);
export default SampleCalculationSection;
