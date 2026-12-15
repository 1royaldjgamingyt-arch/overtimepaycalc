import { jsPDF } from 'jspdf';
import { CalculationResult, PAY_FREQUENCY_CONFIG, PayFrequency } from '../types/calculator';
import { formatHours, formatMultiplier, formatUSD } from './calculations';

export function exportCalculationToPDF(
  result: CalculationResult,
  payFrequency: PayFrequency,
): void {
  if (!result.isValid) {
    return;
  }

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  const freqConfig = PAY_FREQUENCY_CONFIG[payFrequency];
  const dateStr = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  // Header Navy Band
  doc.setFillColor(11, 31, 58); // #0B1F3A
  doc.rect(0, 0, pageWidth, 92, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('OvertimePayCalc', margin, 40);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(191, 219, 254); // light blue
  doc.text('U.S. Overtime & Gross Earnings Estimate Summary', margin, 58);

  doc.setTextColor(226, 232, 240);
  doc.setFontSize(9);
  doc.text(`Generated ${dateStr}  |  Currency: USD (Gross Pre-Tax)`, margin, 74);

  let y = 122;

  // Highlighted Selected Period Gross Pay Banner
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 78, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(29, 78, 216);
  doc.text(
    `TOTAL ${result.periodLabel.toUpperCase()} GROSS PAY (BEFORE TAXES & DEDUCTIONS)`,
    margin + 18,
    y + 24,
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(11, 31, 58);
  doc.text(formatUSD(result.periodTotalGross), margin + 18, y + 54);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Regular: ${formatUSD(result.periodRegularPay)}   +   Overtime: ${formatUSD(result.periodOvertimePay)}`,
    margin + 18,
    y + 69,
  );

  // Right-aligned blended rate inside banner
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('BLENDED HOURLY RATE', pageWidth - margin - 18, y + 26, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(11, 31, 58);
  doc.text(`${formatUSD(result.blendedHourlyRate)}/hr`, pageWidth - margin - 18, y + 46, {
    align: 'right',
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `${formatHours(result.totalWeeklyHours)} hrs/wk (${result.overtimeSharePercent.toFixed(1)}% OT pay)`,
    pageWidth - margin - 18,
    y + 63,
    { align: 'right' },
  );

  y += 104;

  // Section 1: Input Parameters
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(11, 31, 58);
  doc.text('1. Calculator Input Parameters', margin, y);
  y += 10;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, y, pageWidth - margin, y);
  y += 18;

  const inputRows: Array<[string, string]> = [
    ['Base Hourly Pay Rate', `${formatUSD(result.hourlyRate)} per hour`],
    ['Regular Hours Per Week', `${formatHours(result.regularHours)} hours`],
    ['Overtime Hours Per Week', `${formatHours(result.overtimeHours)} hours`],
    [
      'Overtime Multiplier & Rate',
      `${formatMultiplier(result.effectiveMultiplier)} (${formatUSD(result.overtimeHourlyRate)} per overtime hour)`,
    ],
    ['Selected Pay Frequency', `${freqConfig.label} (${freqConfig.periodNote})`],
  ];

  doc.setFontSize(10);
  inputRows.forEach(([label, value], index) => {
    if (index % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y - 12, contentWidth, 22, 'F');
    }
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(label, margin + 10, y + 2);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(value, pageWidth - margin - 10, y + 2, { align: 'right' });
    y += 22;
  });

  y += 18;

  // Section 2: Earnings Breakdown Across Pay Periods
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(11, 31, 58);
  doc.text('2. Estimated Gross Earnings Breakdown', margin, y);
  y += 10;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, y, pageWidth - margin, y);
  y += 20;

  // Table header
  const col1 = margin + 10;
  const col2 = margin + 210;
  const col3 = margin + 350;
  const col4 = pageWidth - margin - 10;

  doc.setFillColor(11, 31, 58);
  doc.rect(margin, y - 13, contentWidth, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text('Pay Period', col1, y + 2);
  doc.text('Regular Pay', col2, y + 2, { align: 'right' });
  doc.text('Overtime Pay', col3, y + 2, { align: 'right' });
  doc.text('Total Gross Pay', col4, y + 2, { align: 'right' });
  y += 25;

  const periodRows: Array<[string, number, number, number, boolean]> = [
    [
      'Weekly (1 week)',
      result.weeklyRegularPay,
      result.weeklyOvertimePay,
      result.weeklyTotalGross,
      payFrequency === 'weekly',
    ],
    [
      'Biweekly (2 weeks)',
      result.biweeklyRegularPay,
      result.biweeklyOvertimePay,
      result.biweeklyTotalGross,
      payFrequency === 'biweekly',
    ],
    [
      'Estimated Monthly (52 ÷ 12 wks)',
      result.monthlyRegularPay,
      result.monthlyOvertimePay,
      result.monthlyTotalGross,
      payFrequency === 'monthly',
    ],
    [
      'Estimated Annual (52 weeks)',
      result.annualRegularPay,
      result.annualOvertimePay,
      result.annualTotalGross,
      false,
    ],
  ];

  periodRows.forEach(([label, reg, ot, total, isSelected], idx) => {
    if (isSelected) {
      doc.setFillColor(239, 246, 255);
      doc.rect(margin, y - 13, contentWidth, 24, 'F');
    } else if (idx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y - 13, contentWidth, 24, 'F');
    }

    doc.setFont('helvetica', isSelected ? 'bold' : 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(isSelected ? 29 : 15, isSelected ? 78 : 23, isSelected ? 216 : 42);
    doc.text(isSelected ? `${label} *` : label, col1, y + 2);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(formatUSD(reg), col2, y + 2, { align: 'right' });
    doc.text(formatUSD(ot), col3, y + 2, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(11, 31, 58);
    doc.text(formatUSD(total), col4, y + 2, { align: 'right' });
    y += 24;
  });

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('* Selected pay frequency in OvertimePayCalc.', margin, y + 4);

  y += 28;

  // Section 3: Calculation Formulas Applied
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(11, 31, 58);
  doc.text('3. Formulas Applied', margin, y);
  y += 10;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, y, pageWidth - margin, y);
  y += 18;

  const formulas = [
    `Weekly Regular Pay = ${formatUSD(result.hourlyRate)}/hr × ${formatHours(result.regularHours)} hrs = ${formatUSD(result.weeklyRegularPay)}`,
    `Overtime Hourly Rate = ${formatUSD(result.hourlyRate)}/hr × ${formatMultiplier(result.effectiveMultiplier)} = ${formatUSD(result.overtimeHourlyRate)}/hr`,
    `Weekly Overtime Pay = ${formatUSD(result.overtimeHourlyRate)}/hr × ${formatHours(result.overtimeHours)} hrs = ${formatUSD(result.weeklyOvertimePay)}`,
    `Estimated Annual Gross = ${formatUSD(result.weeklyTotalGross)}/wk × 52 weeks = ${formatUSD(result.annualTotalGross)}`,
    `Estimated Monthly Gross = ${formatUSD(result.annualTotalGross)} ÷ 12 months = ${formatUSD(result.monthlyTotalGross)}`,
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  formulas.forEach((line) => {
    doc.text(`•  ${line}`, margin + 6, y);
    y += 16;
  });

  y += 18;

  // Important Legal & Gross-vs-Net Disclaimer Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 96, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(11, 31, 58);
  doc.text('Important Gross Pay & Regulatory Notice', margin + 14, y + 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  const disclaimerText =
    '1. Gross Pay Estimate Only: All figures shown are estimates of gross wages before payroll deductions. They do not account for federal, state, or local income taxes, FICA (Social Security and Medicare), health insurance premiums, 401(k)/retirement deferrals, or wage garnishments. Actual take-home (net) pay will be lower.\n' +
    '2. Federal FLSA Baseline & State Rules: Calculations follow the standard U.S. federal Fair Labor Standards Act (FLSA) baseline of 1.5x overtime after 40 hours per workweek for eligible nonexempt employees. Not every employee qualifies for overtime, and state-specific overtime laws (such as daily overtime or double-time mandates) are not implemented in this estimator. Verify your status with HR/payroll or official labor agency guidance.';

  const wrappedDisclaimer = doc.splitTextToSize(disclaimerText, contentWidth - 28);
  doc.text(wrappedDisclaimer, margin + 14, y + 36);

  // Quiet footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    'OvertimePayCalc — Informational U.S. Overtime Wage Estimator (Not Legal, Tax, or Payroll Advice)',
    pageWidth / 2,
    doc.internal.pageSize.getHeight() - 28,
    { align: 'center' },
  );

  doc.save(`OvertimePayCalc-${payFrequency}-estimate.pdf`);
}
