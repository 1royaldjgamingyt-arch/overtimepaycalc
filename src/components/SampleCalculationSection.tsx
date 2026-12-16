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

const BIWEEKLY_RN_EXAMPLE_INPUTS: CalculatorInputs = {
  hourlyPay: '42.00',
  regularHours: '40',
  overtimeHours: '6',
  multiplierMode: '1.5',
  customMultiplier: '1.75',
  payFrequency: 'biweekly',
};

const DOUBLE_TIME_EXAMPLE_INPUTS: CalculatorInputs = {
  hourlyPay: '34.00',
  regularHours: '40',
  overtimeHours: '8',
  multiplierMode: '2',
  customMultiplier: '1.75',
  payFrequency: 'weekly',
};

function SampleCalculationSectionComponent({
  onLoadScenario,
}: SampleCalculationSectionProps) {
  const featuredScenario: SampleScenario = SAMPLE_SCENARIOS[0];
  const featuredResult = calculateOvertimePay(featuredScenario.inputs);
  const decimalResult = calculateOvertimePay(DECIMAL_EXAMPLE_INPUTS);
  const rnResult = calculateOvertimePay(BIWEEKLY_RN_EXAMPLE_INPUTS);
  const doubleTimeResult = calculateOvertimePay(DOUBLE_TIME_EXAMPLE_INPUTS);

  const secondaryExamples = [
    {
      id: 'example-b',
      badge: 'Example B · Decimal Wage & Fractional Hours',
      title: '$22.50/hr · 40 Regular + 6.5 Overtime Hours (1.5×)',
      roleContext: 'Warehouse Logistics Coordinator · Weekly Payroll',
      inputs: DECIMAL_EXAMPLE_INPUTS,
      result: decimalResult,
      buttonLabel: 'Load Decimal Example',
      notice:
        'Loaded decimal shift example ($22.50/hr, 40 reg + 6.5 OT hrs at 1.5x) into calculator.',
      walkthrough: `Regular pay is $22.50 × 40 = ${formatUSD(decimalResult.weeklyRegularPay)}. The 1.5× overtime rate is ${formatUSD(decimalResult.overtimeHourlyRate)}/hr, producing ${formatUSD(decimalResult.weeklyOvertimePay)} for 6.5 overtime hours and ${formatUSD(decimalResult.weeklyTotalGross)} in weekly gross pay.`,
    },
    {
      id: 'example-c',
      badge: 'Example C · Biweekly Healthcare Shift',
      title: '$42.00/hr · 40 Regular + 6 Overtime Hours (1.5×)',
      roleContext: 'Hospital Registered Nurse · Biweekly Payroll (26 Paychecks/Yr)',
      inputs: BIWEEKLY_RN_EXAMPLE_INPUTS,
      result: rnResult,
      buttonLabel: 'Load Biweekly RN Example',
      notice:
        'Loaded biweekly RN example ($42.00/hr, 40 reg + 6 OT hrs at 1.5x, Biweekly) into calculator.',
      walkthrough: `Weekly regular pay is $42.00 × 40 = ${formatUSD(rnResult.weeklyRegularPay)}. At 1.5× (${formatUSD(rnResult.overtimeHourlyRate)}/hr), 6 overtime hours add ${formatUSD(rnResult.weeklyOvertimePay)} per week—totaling ${formatUSD(rnResult.weeklyTotalGross)} weekly or ${formatUSD(rnResult.biweeklyTotalGross)} per biweekly paycheck.`,
    },
    {
      id: 'example-d',
      badge: 'Example D · Double-Time Holiday Shift',
      title: '$34.00/hr · 40 Regular + 8 Holiday Hours (2×)',
      roleContext: 'Industrial Maintenance Technician · 2× Holiday Policy',
      inputs: DOUBLE_TIME_EXAMPLE_INPUTS,
      result: doubleTimeResult,
      buttonLabel: 'Load Double-Time Example',
      notice:
        'Loaded double-time holiday example ($34.00/hr, 40 reg + 8 OT hrs at 2x) into calculator.',
      walkthrough: `Regular pay is $34.00 × 40 = ${formatUSD(doubleTimeResult.weeklyRegularPay)}. Under a 2× double-time rate (${formatUSD(doubleTimeResult.overtimeHourlyRate)}/hr), an 8-hour holiday shift adds ${formatUSD(doubleTimeResult.weeklyOvertimePay)}, bringing total weekly gross pay to ${formatUSD(doubleTimeResult.weeklyTotalGross)}.`,
    },
  ];

  return (
    <section
      id="examples"
      aria-labelledby="examples-heading"
      className="border-b border-slate-200 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-blue-700">Section 06</div>
            <h2
              id="examples-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              Realistic Overtime Calculation Examples
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Walk through four realistic U.S. hourly wage examples step by step—covering whole
              dollars, decimal shifts, biweekly healthcare paychecks, and double-time holiday
              schedules—or load any scenario straight into the calculator.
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
              <div className="text-xs font-semibold text-blue-700">
                Example A · Standard 50-Hour Workweek
              </div>
              <h3 className="mt-1 font-display text-base font-semibold text-navy-900">
                $20.00/hr · 40 Regular + 10 Overtime Hours (1.5×)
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

        {/* Examples B, C, and D: Realistic Step-by-Step Scenarios */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {secondaryExamples.map((example) => (
            <article
              key={example.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6"
            >
              <div>
                <div className="text-xs font-semibold text-blue-700">{example.badge}</div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-navy-900">
                  {example.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{example.roleContext}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{example.walkthrough}</p>

                <dl className="mt-4 divide-y divide-slate-200/80 border-t border-b border-slate-200 text-xs">
                  <div className="flex items-baseline justify-between py-2">
                    <dt className="text-slate-600">Weekly Gross</dt>
                    <dd className="font-mono font-semibold tabular-nums text-navy-900">
                      {formatUSD(example.result.weeklyTotalGross)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-2">
                    <dt className="text-slate-600">Biweekly Estimate</dt>
                    <dd className="font-mono font-semibold tabular-nums text-navy-900">
                      {formatUSD(example.result.biweeklyTotalGross)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-2">
                    <dt className="text-slate-600">Monthly Estimate</dt>
                    <dd className="font-mono font-semibold tabular-nums text-navy-900">
                      {formatUSD(example.result.monthlyTotalGross)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-2">
                    <dt className="font-medium text-navy-900">Annual Estimate</dt>
                    <dd className="font-mono font-bold tabular-nums text-blue-700">
                      {formatUSD(example.result.annualTotalGross)}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onLoadScenario(example.inputs, example.notice)}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-navy-900 transition-colors hover:bg-slate-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>{example.buttonLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Additional One-Click Interactive Presets */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-navy-900">
            Quick-Load Preset Schedules Into the Calculator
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
