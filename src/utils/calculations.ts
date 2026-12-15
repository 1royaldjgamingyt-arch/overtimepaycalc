import {
  CalculationResult,
  CalculatorInputs,
  PAY_FREQUENCY_CONFIG,
  ValidationIssue,
} from '../types/calculator';

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatUSD(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '$0.00';
  }
  return usdFormatter.format(amount);
}

export function formatHours(hours: number): string {
  if (!Number.isFinite(hours)) {
    return '0';
  }
  return numberFormatter.format(hours);
}

export function formatMultiplier(multiplier: number): string {
  if (!Number.isFinite(multiplier)) {
    return '1.5x';
  }
  return `${numberFormatter.format(multiplier)}x`;
}

const STRICT_NUMBER_PATTERN = /^[+-]?(\d+\.?\d*|\.\d+)$/;

function parseStrictNumber(raw: string): { isEmpty: boolean; value: number } {
  const cleaned = raw.trim();
  if (cleaned === '') {
    return { isEmpty: true, value: NaN };
  }
  if (!STRICT_NUMBER_PATTERN.test(cleaned)) {
    return { isEmpty: false, value: NaN };
  }
  const value = Number(cleaned);
  return { isEmpty: false, value: Number.isFinite(value) ? value : NaN };
}

export function calculateOvertimePay(inputs: CalculatorInputs): CalculationResult {
  const issues: ValidationIssue[] = [];

  const parsedHourly = parseStrictNumber(inputs.hourlyPay);
  const parsedRegular = parseStrictNumber(inputs.regularHours);
  const parsedOvertime = parseStrictNumber(inputs.overtimeHours);
  const parsedCustomMultiplier = parseStrictNumber(inputs.customMultiplier);

  const hourlyRate = parsedHourly.value;
  const regularHours = parsedRegular.value;
  const overtimeHours = parsedOvertime.value;

  const effectiveMultiplier =
    inputs.multiplierMode === '1.5'
      ? 1.5
      : inputs.multiplierMode === '2'
        ? 2
        : parsedCustomMultiplier.value;

  // 1. Hourly Pay validation (must be a valid number > 0)
  if (parsedHourly.isEmpty) {
    issues.push({
      field: 'hourlyPay',
      severity: 'error',
      message: 'Enter an hourly pay rate greater than $0.00.',
    });
  } else if (Number.isNaN(hourlyRate)) {
    issues.push({
      field: 'hourlyPay',
      severity: 'error',
      message: 'Enter a valid numeric hourly pay rate (digits and decimal only).',
    });
  } else if (hourlyRate < 0) {
    issues.push({
      field: 'hourlyPay',
      severity: 'error',
      message: 'Hourly pay cannot be negative.',
    });
  } else if (hourlyRate === 0) {
    issues.push({
      field: 'hourlyPay',
      severity: 'error',
      message: 'Hourly pay must be greater than $0.00.',
    });
  } else if (hourlyRate > 10000) {
    issues.push({
      field: 'hourlyPay',
      severity: 'error',
      message: 'Enter an hourly rate of $10,000.00 or less.',
    });
  } else if (hourlyRate < 7.25) {
    issues.push({
      field: 'hourlyPay',
      severity: 'advisory',
      message:
        'Below the $7.25 federal minimum wage (some tipped or specialized roles use different base rules).',
    });
  }

  // 2. Regular Hours validation (valid number >= 0, <= 168)
  if (parsedRegular.isEmpty) {
    issues.push({
      field: 'regularHours',
      severity: 'error',
      message: 'Enter regular hours per week (0 or more).',
    });
  } else if (Number.isNaN(regularHours)) {
    issues.push({
      field: 'regularHours',
      severity: 'error',
      message: 'Enter a valid number for regular hours.',
    });
  } else if (regularHours < 0) {
    issues.push({
      field: 'regularHours',
      severity: 'error',
      message: 'Regular hours cannot be negative.',
    });
  } else if (regularHours > 168) {
    issues.push({
      field: 'regularHours',
      severity: 'error',
      message: 'Regular hours cannot exceed 168 hours in a week.',
    });
  } else if (regularHours > 40) {
    issues.push({
      field: 'regularHours',
      severity: 'advisory',
      message:
        'Under the federal FLSA baseline, eligible nonexempt employees generally earn overtime after 40 hours per workweek.',
    });
  }

  // 3. Overtime Hours validation (valid number >= 0, <= 168)
  if (parsedOvertime.isEmpty) {
    issues.push({
      field: 'overtimeHours',
      severity: 'error',
      message: 'Enter overtime hours per week (0 or more).',
    });
  } else if (Number.isNaN(overtimeHours)) {
    issues.push({
      field: 'overtimeHours',
      severity: 'error',
      message: 'Enter a valid number for overtime hours.',
    });
  } else if (overtimeHours < 0) {
    issues.push({
      field: 'overtimeHours',
      severity: 'error',
      message: 'Overtime hours cannot be negative.',
    });
  } else if (overtimeHours > 168) {
    issues.push({
      field: 'overtimeHours',
      severity: 'error',
      message: 'Overtime hours cannot exceed 168 hours in a week.',
    });
  }

  // Combined weekly hours cap (168 hours in a week)
  if (
    !Number.isNaN(regularHours) &&
    !Number.isNaN(overtimeHours) &&
    regularHours >= 0 &&
    overtimeHours >= 0 &&
    regularHours + overtimeHours > 168
  ) {
    issues.push({
      field: 'totalHours',
      severity: 'error',
      message: 'Combined regular and overtime hours cannot exceed 168 hours in a single week.',
    });
  }

  // 4. Custom Multiplier validation (valid number > 0, <= 10)
  if (inputs.multiplierMode === 'custom') {
    if (parsedCustomMultiplier.isEmpty) {
      issues.push({
        field: 'customMultiplier',
        severity: 'error',
        message: 'Enter a custom overtime multiplier greater than 0 (for example, 1.75).',
      });
    } else if (Number.isNaN(effectiveMultiplier)) {
      issues.push({
        field: 'customMultiplier',
        severity: 'error',
        message: 'Enter a valid numeric overtime multiplier (for example, 1.75).',
      });
    } else if (effectiveMultiplier < 0) {
      issues.push({
        field: 'customMultiplier',
        severity: 'error',
        message: 'Custom overtime multiplier cannot be negative.',
      });
    } else if (effectiveMultiplier === 0) {
      issues.push({
        field: 'customMultiplier',
        severity: 'error',
        message: 'Custom overtime multiplier must be greater than 0.',
      });
    } else if (effectiveMultiplier > 10) {
      issues.push({
        field: 'customMultiplier',
        severity: 'error',
        message: 'Enter a multiplier of 10x or less.',
      });
    } else if (effectiveMultiplier < 1.5) {
      issues.push({
        field: 'customMultiplier',
        severity: 'advisory',
        message:
          'Custom multiplier is below the 1.5x federal FLSA baseline required for eligible nonexempt overtime.',
      });
    }
  }

  const hasError = issues.some((issue) => issue.severity === 'error');
  const freq = PAY_FREQUENCY_CONFIG[inputs.payFrequency];

  if (hasError) {
    return {
      isValid: false,
      hourlyRate: Number.isFinite(hourlyRate) ? Math.max(0, hourlyRate) : 0,
      regularHours: Number.isFinite(regularHours) ? Math.max(0, regularHours) : 0,
      overtimeHours: Number.isFinite(overtimeHours) ? Math.max(0, overtimeHours) : 0,
      totalWeeklyHours: 0,
      effectiveMultiplier: Number.isFinite(effectiveMultiplier) ? effectiveMultiplier : 1.5,
      overtimeHourlyRate: 0,
      blendedHourlyRate: 0,
      overtimeSharePercent: 0,
      weeklyRegularPay: 0,
      weeklyOvertimePay: 0,
      weeklyTotalGross: 0,
      periodLabel: freq.label,
      periodMultiplierWeeks: freq.weeksPerPeriod,
      periodRegularPay: 0,
      periodOvertimePay: 0,
      periodTotalGross: 0,
      biweeklyRegularPay: 0,
      biweeklyOvertimePay: 0,
      biweeklyTotalGross: 0,
      monthlyRegularPay: 0,
      monthlyOvertimePay: 0,
      monthlyTotalGross: 0,
      annualRegularPay: 0,
      annualOvertimePay: 0,
      annualTotalGross: 0,
      issues,
    };
  }

  const safeHourly = Math.max(0, hourlyRate);
  const safeRegHours = Math.max(0, regularHours);
  const safeOtHours = Math.max(0, overtimeHours);
  const totalWeeklyHours = safeRegHours + safeOtHours;
  const overtimeHourlyRate = safeHourly * effectiveMultiplier;

  const weeklyRegularPay = safeHourly * safeRegHours;
  const weeklyOvertimePay = overtimeHourlyRate * safeOtHours;
  const weeklyTotalGross = weeklyRegularPay + weeklyOvertimePay;

  const periodRegularPay = weeklyRegularPay * freq.weeksPerPeriod;
  const periodOvertimePay = weeklyOvertimePay * freq.weeksPerPeriod;
  const periodTotalGross = weeklyTotalGross * freq.weeksPerPeriod;

  const biweeklyRegularPay = weeklyRegularPay * 2;
  const biweeklyOvertimePay = weeklyOvertimePay * 2;
  const biweeklyTotalGross = weeklyTotalGross * 2;

  const annualRegularPay = weeklyRegularPay * 52;
  const annualOvertimePay = weeklyOvertimePay * 52;
  const annualTotalGross = weeklyTotalGross * 52;

  const monthlyRegularPay = annualRegularPay / 12;
  const monthlyOvertimePay = annualOvertimePay / 12;
  const monthlyTotalGross = annualTotalGross / 12;

  const blendedHourlyRate = totalWeeklyHours > 0 ? weeklyTotalGross / totalWeeklyHours : safeHourly;
  const overtimeSharePercent =
    weeklyTotalGross > 0 ? (weeklyOvertimePay / weeklyTotalGross) * 100 : 0;

  return {
    isValid: true,
    hourlyRate: safeHourly,
    regularHours: safeRegHours,
    overtimeHours: safeOtHours,
    totalWeeklyHours,
    effectiveMultiplier,
    overtimeHourlyRate,
    blendedHourlyRate,
    overtimeSharePercent,
    weeklyRegularPay,
    weeklyOvertimePay,
    weeklyTotalGross,
    periodLabel: freq.label,
    periodMultiplierWeeks: freq.weeksPerPeriod,
    periodRegularPay,
    periodOvertimePay,
    periodTotalGross,
    biweeklyRegularPay,
    biweeklyOvertimePay,
    biweeklyTotalGross,
    monthlyRegularPay,
    monthlyOvertimePay,
    monthlyTotalGross,
    annualRegularPay,
    annualOvertimePay,
    annualTotalGross,
    issues,
  };
}

export function buildClipboardSummary(result: CalculationResult): string {
  const lines = [
    'OvertimePayCalc — U.S. Gross Overtime Pay Estimate',
    '==================================================',
    '',
    'WORKWEEK INPUTS',
    `• Hourly Pay Rate:        ${formatUSD(result.hourlyRate)}/hr`,
    `• Regular Hours / Week:   ${formatHours(result.regularHours)} hrs`,
    `• Overtime Hours / Week:  ${formatHours(result.overtimeHours)} hrs`,
    `• Overtime Multiplier:    ${formatMultiplier(result.effectiveMultiplier)} (${formatUSD(result.overtimeHourlyRate)}/hr overtime rate)`,
    `• Selected Pay Frequency: ${result.periodLabel}`,
    '',
    `GROSS PAY BREAKDOWN (${result.periodLabel.toUpperCase()})`,
    `• Regular Pay:            ${formatUSD(result.periodRegularPay)}`,
    `• Overtime Pay:           ${formatUSD(result.periodOvertimePay)}`,
    `• Total ${result.periodLabel} Gross:     ${formatUSD(result.periodTotalGross)}`,
    `• Blended Hourly Rate:    ${formatUSD(result.blendedHourlyRate)}/hr`,
    '',
    'GROSS INCOME ESTIMATES (BEFORE TAXES & DEDUCTIONS)',
    `• Total Weekly Gross Pay: ${formatUSD(result.weeklyTotalGross)}`,
    `• Biweekly Gross Estimate:${formatUSD(result.biweeklyTotalGross)}`,
    `• Monthly Gross Estimate: ${formatUSD(result.monthlyTotalGross)}`,
    `• Annual Gross Estimate:  ${formatUSD(result.annualTotalGross)}`,
    '',
    'IMPORTANT ESTIMATE & FLSA NOTICE',
    'All figures are estimates of GROSS pay before federal, state, and local taxes,',
    'FICA withholdings, insurance, or other payroll deductions. Take-home (net) pay will',
    'be lower. Calculations follow the standard federal FLSA overtime baseline (1.5x for',
    'eligible nonexempt employees working over 40 hours in a workweek). Eligibility is not',
    'guaranteed, and state-specific overtime laws are not implemented in this estimator.',
  ];

  return lines.join('\n');
}
