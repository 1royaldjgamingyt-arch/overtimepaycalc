import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Info,
  RotateCcw,
} from 'lucide-react';
import {
  CalculationResult,
  CalculatorInputs,
  MultiplierMode,
  PAY_FREQUENCY_CONFIG,
  PayFrequency,
} from '../types/calculator';
import {
  buildClipboardSummary,
  formatHours,
  formatMultiplier,
  formatUSD,
} from '../utils/calculations';

interface CalculatorSectionProps {
  inputs: CalculatorInputs;
  result: CalculationResult;
  onChange: (next: CalculatorInputs) => void;
  onReset: () => void;
  onDownloadPdf: () => void;
  onCopyResults?: () => void;
  activePresetNotice: string | null;
}

const MULTIPLIER_OPTIONS: Array<{ value: MultiplierMode; label: string; sub: string }> = [
  { value: '1.5', label: '1.5x', sub: 'FLSA Standard' },
  { value: '2', label: '2x', sub: 'Double Time' },
  { value: 'custom', label: 'Custom', sub: 'Your Rate' },
];

const FREQUENCY_OPTIONS: Array<{ value: PayFrequency; label: string }> = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'biweekly', label: 'Biweekly' },
  { value: 'monthly', label: 'Monthly' },
];

export function CalculatorSection({
  inputs,
  result,
  onChange,
  onReset,
  onDownloadPdf,
  onCopyResults,
  activePresetNotice,
}: CalculatorSectionProps) {
  const [copied, setCopied] = useState(false);
  const [resetFeedback, setResetFeedback] = useState(false);

  const fieldIssue = (field: string) =>
    result.issues.find((issue) => issue.field === field);

  const totalHoursIssue = fieldIssue('totalHours');
  const hourlyIssue = fieldIssue('hourlyPay');
  const regularIssue = fieldIssue('regularHours');
  const overtimeIssue = fieldIssue('overtimeHours');
  const customMultiplierIssue = fieldIssue('customMultiplier');

  const updateField = <K extends keyof CalculatorInputs>(
    field: K,
    value: CalculatorInputs[K],
  ) => {
    onChange({ ...inputs, [field]: value });
  };

  const handleCopyResults = async () => {
    if (!result.isValid) return;
    const summary = buildClipboardSummary(result);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = summary;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      onCopyResults?.();
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onCopyResults?.();
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleResetClick = () => {
    onReset();
    setResetFeedback(true);
    window.setTimeout(() => setResetFeedback(false), 1800);
  };

  const regularSharePercent =
    result.isValid && result.weeklyTotalGross > 0
      ? Math.max(0, 100 - result.overtimeSharePercent)
      : 0;
  const freqConfig = PAY_FREQUENCY_CONFIG[inputs.payFrequency];

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="border-b border-slate-200 bg-gradient-to-b from-slate-50/90 via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
            <span className="text-blue-700 font-semibold">U.S. Employee Wage Tool</span>
            <span aria-hidden="true">·</span>
            <span>Federal FLSA 1.5x Baseline</span>
            <span aria-hidden="true">·</span>
            <span>Gross Pay Estimates in USD</span>
          </div>

          <h1
            id="calculator-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] [text-wrap:balance]"
          >
            Overtime Pay Calculator for U.S. Employees
          </h1>

          <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg max-w-2xl">
            Use this free Overtime Pay Calculator USA to calculate regular hourly wages, time and a
            half or double-time overtime pay, weekly and biweekly earnings, and estimated monthly
            and annual gross income instantly.
          </p>

          {activePresetNotice && (
            <p
              role="status"
              aria-live="polite"
              className="animate-value-settle mt-3 inline-flex items-center gap-2 text-sm font-medium text-blue-700"
            >
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{activePresetNotice}</span>
            </p>
          )}
        </div>

        {/* Main 2-Column Calculator Workspace */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT PANEL: Inputs Card */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-navy-900">
                  Pay &amp; Hours Details
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Results update automatically as you enter values.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetClick}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-navy-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {resetFeedback ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span className="text-emerald-700">Calculator Reset</span>
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Calculator</span>
                  </>
                )}
              </button>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 space-y-5"
              noValidate
            >
              {/* 1. Hourly Pay ($) */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="hourly-pay"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Hourly Pay ($)
                  </label>
                  <span className="text-xs text-slate-500">USD per hour</span>
                </div>
                <div className="relative mt-1.5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 font-mono text-sm font-medium text-slate-500"
                  >
                    $
                  </span>
                  <input
                    id="hourly-pay"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={inputs.hourlyPay}
                    onChange={(e) => updateField('hourlyPay', e.target.value)}
                    placeholder="25.00"
                    aria-invalid={hourlyIssue?.severity === 'error'}
                    aria-describedby={hourlyIssue ? 'hourly-pay-msg' : undefined}
                    className={`block w-full rounded-lg border bg-white py-2.5 pl-8 pr-12 font-mono text-base font-medium tabular-nums text-navy-900 transition-colors focus:outline-none focus:ring-2 ${
                      hourlyIssue?.severity === 'error'
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-xs font-medium text-slate-400"
                  >
                    / hr
                  </span>
                </div>
                {hourlyIssue && (
                  <p
                    id="hourly-pay-msg"
                    className={`mt-1.5 flex items-start gap-1.5 text-xs ${
                      hourlyIssue.severity === 'error' ? 'text-red-600' : 'text-amber-700'
                    }`}
                  >
                    {hourlyIssue.severity === 'error' ? (
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{hourlyIssue.message}</span>
                  </p>
                )}
              </div>

              {/* 2 & 3. Regular Hours & Overtime Hours */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="regular-hours"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Regular Hours / Week
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="regular-hours"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      value={inputs.regularHours}
                      onChange={(e) => updateField('regularHours', e.target.value)}
                      placeholder="40"
                      aria-invalid={
                        regularIssue?.severity === 'error' ||
                        totalHoursIssue?.severity === 'error'
                      }
                      aria-describedby={
                        regularIssue || totalHoursIssue ? 'hours-validation-msg' : undefined
                      }
                      className={`block w-full rounded-lg border bg-white py-2.5 pl-3.5 pr-11 font-mono text-base font-medium tabular-nums text-navy-900 transition-colors focus:outline-none focus:ring-2 ${
                        regularIssue?.severity === 'error' ||
                        totalHoursIssue?.severity === 'error'
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-xs font-medium text-slate-400"
                    >
                      hrs
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="overtime-hours"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Overtime Hours / Week
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="overtime-hours"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      value={inputs.overtimeHours}
                      onChange={(e) => updateField('overtimeHours', e.target.value)}
                      placeholder="8"
                      aria-invalid={
                        overtimeIssue?.severity === 'error' ||
                        totalHoursIssue?.severity === 'error'
                      }
                      aria-describedby={
                        overtimeIssue || totalHoursIssue ? 'hours-validation-msg' : undefined
                      }
                      className={`block w-full rounded-lg border bg-white py-2.5 pl-3.5 pr-11 font-mono text-base font-medium tabular-nums text-navy-900 transition-colors focus:outline-none focus:ring-2 ${
                        overtimeIssue?.severity === 'error' ||
                        totalHoursIssue?.severity === 'error'
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-xs font-medium text-slate-400"
                    >
                      hrs
                    </span>
                  </div>
                </div>
              </div>

              {/* Validation or FLSA advisory messages for hours */}
              {(regularIssue || overtimeIssue || totalHoursIssue) && (
                <div id="hours-validation-msg" className="space-y-1.5">
                  {[totalHoursIssue, regularIssue, overtimeIssue]
                    .filter((item): item is NonNullable<typeof item> => Boolean(item))
                    .map((issue) => (
                      <p
                        key={`${issue.field}-${issue.message}`}
                        className={`flex items-start gap-1.5 text-xs ${
                          issue.severity === 'error' ? 'text-red-600' : 'text-amber-700'
                        }`}
                      >
                        {issue.severity === 'error' ? (
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{issue.message}</span>
                      </p>
                    ))}
                </div>
              )}

              {/* 4. Overtime Multiplier */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="block text-sm font-medium text-slate-800">
                    Overtime Multiplier
                  </span>
                  {result.isValid && (
                    <span className="font-mono text-xs tabular-nums text-blue-700 font-medium">
                      OT rate: {formatUSD(result.overtimeHourlyRate)}/hr
                    </span>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Overtime multiplier options"
                  className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1"
                >
                  {MULTIPLIER_OPTIONS.map((option) => {
                    const isActive = inputs.multiplierMode === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => updateField('multiplierMode', option.value)}
                        aria-pressed={isActive}
                        className={`rounded-md px-3 py-2 text-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          isActive
                            ? 'bg-white text-navy-900 shadow-xs'
                            : 'text-slate-600 hover:text-navy-900'
                        }`}
                      >
                        <span className="block text-sm font-semibold leading-tight whitespace-nowrap">
                          {option.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500 whitespace-nowrap">
                          {option.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {inputs.multiplierMode === 'custom' && (
                  <div className="mt-3">
                    <label
                      htmlFor="custom-multiplier"
                      className="block text-xs font-medium text-slate-600"
                    >
                      Custom Overtime Multiplier (e.g., 1.75 for 1.75×)
                    </label>
                    <div className="relative mt-1">
                      <input
                        id="custom-multiplier"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        value={inputs.customMultiplier}
                        onChange={(e) => updateField('customMultiplier', e.target.value)}
                        placeholder="1.75"
                        aria-invalid={customMultiplierIssue?.severity === 'error'}
                        aria-describedby={
                          customMultiplierIssue ? 'custom-multiplier-msg' : undefined
                        }
                        className={`block w-full rounded-lg border bg-white py-2 pl-3.5 pr-10 font-mono text-sm font-medium tabular-nums text-navy-900 transition-colors focus:outline-none focus:ring-2 ${
                          customMultiplierIssue?.severity === 'error'
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 font-mono text-xs font-semibold text-slate-400"
                      >
                        ×
                      </span>
                    </div>
                    {customMultiplierIssue && (
                      <p
                        id="custom-multiplier-msg"
                        className={`mt-1.5 flex items-start gap-1.5 text-xs ${
                          customMultiplierIssue.severity === 'error'
                            ? 'text-red-600'
                            : 'text-amber-700'
                        }`}
                      >
                        {customMultiplierIssue.severity === 'error' ? (
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{customMultiplierIssue.message}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* 5. Pay Frequency */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="block text-sm font-medium text-slate-800">
                    Pay Frequency
                  </span>
                  <span className="text-xs text-slate-500">{freqConfig.periodNote}</span>
                </div>

                <div
                  role="group"
                  aria-label="Pay frequency options"
                  className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1"
                >
                  {FREQUENCY_OPTIONS.map((option) => {
                    const isActive = inputs.payFrequency === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => updateField('payFrequency', option.value)}
                        aria-pressed={isActive}
                        className={`rounded-md px-3 py-2 text-sm font-medium transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          isActive
                            ? 'bg-navy-900 text-white shadow-xs'
                            : 'text-slate-600 hover:text-navy-900'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </form>

            {/* Quiet FLSA & State Rules Scope Note */}
            <div className="mt-6 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
              <strong className="font-semibold text-slate-700">Federal FLSA Baseline Only:</strong>{' '}
              Uses the standard U.S. federal baseline of 1.5× the regular rate for eligible
              nonexempt employees working over 40 hours in a workweek. Not every employee qualifies
              for overtime, and state-specific overtime laws (such as daily overtime or
              double-time rules) are not built into this estimator.
            </div>
          </div>

          {/* RIGHT PANEL: Results Dashboard */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            {/* Primary Gross Pay Hero Band */}
            <div className="bg-navy-900 px-6 py-7 text-white sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-blue-200">
                <span className="font-medium tracking-wide">
                  Estimated {result.periodLabel} Gross Pay
                </span>
                <span>Before Taxes &amp; Payroll Deductions</span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <div
                  key={result.isValid ? result.periodTotalGross.toFixed(2) : 'invalid'}
                  className="animate-value-settle font-mono text-3xl font-semibold tracking-tight tabular-nums text-white sm:text-5xl"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {result.isValid ? formatUSD(result.periodTotalGross) : '—'}
                </div>

                {result.isValid && (
                  <p className="sr-only" aria-live="polite">
                    Estimated {result.periodLabel} gross pay is {formatUSD(result.periodTotalGross)},
                    including {formatUSD(result.periodRegularPay)} regular pay and{' '}
                    {formatUSD(result.periodOvertimePay)} overtime pay. Weekly gross pay is{' '}
                    {formatUSD(result.weeklyTotalGross)}, biweekly estimate is{' '}
                    {formatUSD(result.biweeklyTotalGross)}, monthly estimate is{' '}
                    {formatUSD(result.monthlyTotalGross)}, and annual estimate is{' '}
                    {formatUSD(result.annualTotalGross)} before taxes and deductions.
                  </p>
                )}

                {result.isValid && (
                  <div className="text-right">
                    <div className="text-xs text-blue-200">Blended Hourly Rate</div>
                    <div className="font-mono text-lg font-semibold tabular-nums text-white">
                      {formatUSD(result.blendedHourlyRate)}
                      <span className="text-xs font-normal text-blue-200">/hr</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Regular vs Overtime Proportion Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-blue-100">
                  <span>
                    Regular Pay ({regularSharePercent.toFixed(1)}%)
                  </span>
                  <span>
                    Overtime Pay ({result.isValid ? result.overtimeSharePercent.toFixed(1) : '0.0'}%)
                  </span>
                </div>
                <div
                  className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-navy-800"
                  role="img"
                  aria-label={`Regular pay makes up ${regularSharePercent.toFixed(1)}% and overtime pay makes up ${result.overtimeSharePercent.toFixed(1)}% of total gross pay`}
                >
                  <div
                    className="h-full bg-blue-300 transition-all duration-200"
                    style={{ width: `${regularSharePercent}%` }}
                  />
                  <div
                    className="h-full bg-blue-500 transition-all duration-200"
                    style={{ width: `${result.isValid ? result.overtimeSharePercent : 0}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Detailed Results Body */}
            <div className="p-6 sm:p-8">
              {!result.isValid ? (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50/70 p-4 text-sm text-red-800"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-red-900">
                        Please review your calculator inputs
                      </p>
                      <p className="mt-1 text-xs text-red-700">
                        Fix the highlighted input error on the left to view your updated gross
                        pay breakdown and annual projections.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Primary Itemized Pay Metrics (Selected Frequency) */}
                  <div className="grid grid-cols-1 divide-y divide-slate-200 border-b border-slate-200 pb-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    <div className="pb-4 sm:pb-0 sm:pr-5 min-w-0">
                      <div className="text-xs font-medium text-slate-500">
                        Regular Pay ({result.periodLabel})
                      </div>
                      <div className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-navy-900 xl:text-2xl">
                        {formatUSD(result.periodRegularPay)}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 tabular-nums">
                        {formatHours(result.regularHours)} hrs/wk at {formatUSD(result.hourlyRate)}/hr
                      </div>
                    </div>

                    <div className="py-4 sm:py-0 sm:px-5 min-w-0">
                      <div className="text-xs font-medium text-blue-700">
                        Overtime Pay ({result.periodLabel})
                      </div>
                      <div className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-blue-700 xl:text-2xl">
                        {formatUSD(result.periodOvertimePay)}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 tabular-nums">
                        {formatHours(result.overtimeHours)} hrs/wk at{' '}
                        {formatUSD(result.overtimeHourlyRate)}/hr ({formatMultiplier(result.effectiveMultiplier)})
                      </div>
                    </div>

                    <div className="pt-4 sm:pt-0 sm:pl-5 min-w-0">
                      <div className="text-xs font-medium text-slate-500">
                        Total Gross Pay ({result.periodLabel})
                      </div>
                      <div className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-navy-900 xl:text-2xl">
                        {formatUSD(result.periodTotalGross)}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 tabular-nums">
                        {formatHours(result.totalWeeklyHours)} total hrs/wk · Gross
                      </div>
                    </div>
                  </div>

                  {/* Multi-Period Gross Estimates Grid (Weekly, Biweekly, Monthly, Annual) */}
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-lg bg-slate-50 p-4 border border-slate-200/80">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-600">
                          Total Weekly Gross Pay
                        </span>
                        <span className="text-xs font-medium text-slate-500">1 week</span>
                      </div>
                      <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-navy-900">
                        {formatUSD(result.weeklyTotalGross)}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 tabular-nums">
                        {formatUSD(result.weeklyRegularPay)} regular + {formatUSD(result.weeklyOvertimePay)} overtime
                      </div>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4 border border-slate-200/80">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-600">
                          Biweekly Gross Estimate
                        </span>
                        <span className="text-xs font-medium text-slate-500">Weekly × 2</span>
                      </div>
                      <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-navy-900">
                        {formatUSD(result.biweeklyTotalGross)}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 tabular-nums">
                        Includes {formatUSD(result.biweeklyOvertimePay)} in overtime wages
                      </div>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4 border border-slate-200/80">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-600">
                          Monthly Gross Estimate
                        </span>
                        <span className="text-xs font-medium text-slate-500">Weekly × 52 ÷ 12</span>
                      </div>
                      <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-navy-900">
                        {formatUSD(result.monthlyTotalGross)}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 tabular-nums">
                        Includes {formatUSD(result.monthlyOvertimePay)}/mo in overtime wages
                      </div>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4 border border-slate-200/80">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-600">
                          Annual Gross Estimate
                        </span>
                        <span className="text-xs font-medium text-slate-500">Weekly × 52</span>
                      </div>
                      <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-navy-900">
                        {formatUSD(result.annualTotalGross)}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 tabular-nums">
                        Includes {formatUSD(result.annualOvertimePay)}/yr in overtime wages
                      </div>
                    </div>
                  </div>

                  {/* Full Multi-Period Earnings Comparison Table */}
                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-navy-900">
                      Pay Period Breakdown (Gross Wages)
                    </h3>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <caption className="sr-only">
                          Gross overtime earnings breakdown across weekly, biweekly, monthly, and
                          annual pay schedules.
                        </caption>
                        <thead>
                          <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                            <th scope="col" className="py-2.5 pr-4 font-medium">
                              Pay Schedule
                            </th>
                            <th scope="col" className="py-2.5 px-3 text-right font-medium">
                              Regular
                            </th>
                            <th scope="col" className="py-2.5 px-3 text-right font-medium">
                              Overtime
                            </th>
                            <th scope="col" className="py-2.5 pl-3 text-right font-semibold text-navy-900">
                              Total Gross
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-mono text-xs sm:text-sm tabular-nums">
                          <tr
                            className={
                              inputs.payFrequency === 'weekly'
                                ? 'bg-blue-50/60 font-medium'
                                : 'hover:bg-slate-50/70'
                            }
                          >
                            <td className="py-2.5 pr-4 font-sans text-slate-800">
                              Weekly
                              {inputs.payFrequency === 'weekly' && (
                                <span className="ml-2 text-xs font-medium text-blue-700">
                                  Selected
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-right text-slate-600">
                              {formatUSD(result.weeklyRegularPay)}
                            </td>
                            <td className="py-2.5 px-3 text-right text-blue-700">
                              {formatUSD(result.weeklyOvertimePay)}
                            </td>
                            <td className="py-2.5 pl-3 text-right font-semibold text-navy-900">
                              {formatUSD(result.weeklyTotalGross)}
                            </td>
                          </tr>

                          <tr
                            className={
                              inputs.payFrequency === 'biweekly'
                                ? 'bg-blue-50/60 font-medium'
                                : 'hover:bg-slate-50/70'
                            }
                          >
                            <td className="py-2.5 pr-4 font-sans text-slate-800">
                              Biweekly
                              {inputs.payFrequency === 'biweekly' && (
                                <span className="ml-2 text-xs font-medium text-blue-700">
                                  Selected
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-right text-slate-600">
                              {formatUSD(result.biweeklyRegularPay)}
                            </td>
                            <td className="py-2.5 px-3 text-right text-blue-700">
                              {formatUSD(result.biweeklyOvertimePay)}
                            </td>
                            <td className="py-2.5 pl-3 text-right font-semibold text-navy-900">
                              {formatUSD(result.biweeklyTotalGross)}
                            </td>
                          </tr>

                          <tr
                            className={
                              inputs.payFrequency === 'monthly'
                                ? 'bg-blue-50/60 font-medium'
                                : 'hover:bg-slate-50/70'
                            }
                          >
                            <td className="py-2.5 pr-4 font-sans text-slate-800">
                              Monthly Est.
                              {inputs.payFrequency === 'monthly' && (
                                <span className="ml-2 text-xs font-medium text-blue-700">
                                  Selected
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-right text-slate-600">
                              {formatUSD(result.monthlyRegularPay)}
                            </td>
                            <td className="py-2.5 px-3 text-right text-blue-700">
                              {formatUSD(result.monthlyOvertimePay)}
                            </td>
                            <td className="py-2.5 pl-3 text-right font-semibold text-navy-900">
                              {formatUSD(result.monthlyTotalGross)}
                            </td>
                          </tr>

                          <tr className="hover:bg-slate-50/70">
                            <td className="py-2.5 pr-4 font-sans text-slate-800">
                              Annual Est. (52 wks)
                            </td>
                            <td className="py-2.5 px-3 text-right text-slate-600">
                              {formatUSD(result.annualRegularPay)}
                            </td>
                            <td className="py-2.5 px-3 text-right text-blue-700">
                              {formatUSD(result.annualOvertimePay)}
                            </td>
                            <td className="py-2.5 pl-3 text-right font-semibold text-navy-900">
                              {formatUSD(result.annualTotalGross)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {/* Action Toolbar: Copy Results & Download PDF */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
                <button
                  type="button"
                  onClick={handleCopyResults}
                  disabled={!result.isValid}
                  className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-navy-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span className="text-emerald-700">Results Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-600" aria-hidden="true" />
                      <span>Copy Results</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onDownloadPdf}
                  disabled={!result.isValid}
                  className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Results as PDF</span>
                </button>
              </div>

              {/* Explicit Gross Pay, Estimate Assumptions & Legal Notice */}
              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600 space-y-1.5">
                <p>
                  <strong className="font-semibold text-navy-900">
                    Gross Pay vs. Take-Home Pay:
                  </strong>{' '}
                  All results above show <strong>gross wages</strong> before payroll deductions.
                  These estimates do <em>not</em> subtract federal, state, or local income taxes,
                  Social Security and Medicare (FICA), health insurance, or retirement
                  contributions. Your actual take-home (net) paycheck will be lower.
                </p>
                <p>
                  <strong className="font-semibold text-navy-900">
                    Estimate Assumptions &amp; Disclaimer:
                  </strong>{' '}
                  Biweekly (×2), monthly (×52 ÷ 12), and annual (×52) figures are projections
                  assuming your entered weekly hours and rates remain consistent across a 52-week
                  year. This tool is for informational estimation only and does not provide legal,
                  tax, or payroll advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
