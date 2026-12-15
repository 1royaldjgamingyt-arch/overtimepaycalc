export type MultiplierMode = '1.5' | '2' | 'custom';

export type PayFrequency = 'weekly' | 'biweekly' | 'monthly';

export interface CalculatorInputs {
  hourlyPay: string;
  regularHours: string;
  overtimeHours: string;
  multiplierMode: MultiplierMode;
  customMultiplier: string;
  payFrequency: PayFrequency;
}

export interface ValidationIssue {
  field: 'hourlyPay' | 'regularHours' | 'overtimeHours' | 'customMultiplier' | 'totalHours';
  severity: 'error' | 'advisory';
  message: string;
}

export interface CalculationResult {
  isValid: boolean;
  hourlyRate: number;
  regularHours: number;
  overtimeHours: number;
  totalWeeklyHours: number;
  effectiveMultiplier: number;
  overtimeHourlyRate: number;
  blendedHourlyRate: number;
  overtimeSharePercent: number;

  // Weekly baseline figures
  weeklyRegularPay: number;
  weeklyOvertimePay: number;
  weeklyTotalGross: number;

  // Selected pay frequency figures
  periodLabel: string;
  periodMultiplierWeeks: number;
  periodRegularPay: number;
  periodOvertimePay: number;
  periodTotalGross: number;

  // Multi-horizon gross projections
  biweeklyRegularPay: number;
  biweeklyOvertimePay: number;
  biweeklyTotalGross: number;

  monthlyRegularPay: number;
  monthlyOvertimePay: number;
  monthlyTotalGross: number;

  annualRegularPay: number;
  annualOvertimePay: number;
  annualTotalGross: number;

  issues: ValidationIssue[];
}

export interface SampleScenario {
  id: string;
  title: string;
  role: string;
  summary: string;
  inputs: CalculatorInputs;
}

export const DEFAULT_INPUTS: CalculatorInputs = {
  hourlyPay: '25.00',
  regularHours: '40',
  overtimeHours: '8',
  multiplierMode: '1.5',
  customMultiplier: '1.75',
  payFrequency: 'weekly',
};

export const PAY_FREQUENCY_CONFIG: Record<
  PayFrequency,
  { label: string; shortLabel: string; weeksPerPeriod: number; periodsPerYear: number; periodNote: string }
> = {
  weekly: {
    label: 'Weekly',
    shortLabel: 'per week',
    weeksPerPeriod: 1,
    periodsPerYear: 52,
    periodNote: '52 pay periods per year',
  },
  biweekly: {
    label: 'Biweekly',
    shortLabel: 'per 2 weeks',
    weeksPerPeriod: 2,
    periodsPerYear: 26,
    periodNote: '26 pay periods per year',
  },
  monthly: {
    label: 'Monthly',
    shortLabel: 'per month',
    weeksPerPeriod: 52 / 12,
    periodsPerYear: 12,
    periodNote: '12 monthly estimates (weekly × 52 ÷ 12)',
  },
};

export const SAMPLE_SCENARIOS: SampleScenario[] = [
  {
    id: 'standard-20-flsa',
    title: '$20/hr Standard 1.5x Week',
    role: 'Warehouse & Operations',
    summary: '$20.00/hr · 40 regular hrs + 10 overtime hrs at 1.5x',
    inputs: {
      hourlyPay: '20.00',
      regularHours: '40',
      overtimeHours: '10',
      multiplierMode: '1.5',
      customMultiplier: '1.75',
      payFrequency: 'weekly',
    },
  },
  {
    id: 'entry-15-biweekly',
    title: '$15/hr Biweekly Shift',
    role: 'Customer Support / Retail',
    summary: '$15.00/hr · 40 regular hrs + 8 overtime hrs at 1.5x (Biweekly)',
    inputs: {
      hourlyPay: '15.00',
      regularHours: '40',
      overtimeHours: '8',
      multiplierMode: '1.5',
      customMultiplier: '1.75',
      payFrequency: 'biweekly',
    },
  },
  {
    id: 'double-time-trades',
    title: '$36/hr Double-Time Shift',
    role: 'Electrical Technician',
    summary: '$36.00/hr · 40 regular hrs + 8 overtime hrs at 2x',
    inputs: {
      hourlyPay: '36.00',
      regularHours: '40',
      overtimeHours: '8',
      multiplierMode: '2',
      customMultiplier: '1.75',
      payFrequency: 'weekly',
    },
  },
];
