import { memo, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';

type FaqCategory = 'all' | 'formulas' | 'rules' | 'schedules' | 'taxes';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  question: string;
  answer: string;
}

const CATEGORY_TABS: Array<{ id: FaqCategory; label: string }> = [
  { id: 'all', label: 'All Questions (20)' },
  { id: 'formulas', label: 'Formulas & Pay' },
  { id: 'rules', label: 'Federal & State Rules' },
  { id: 'schedules', label: 'Schedules & Paychecks' },
  { id: 'taxes', label: 'Taxes & Deductions' },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-is-overtime-calculated',
    category: 'formulas',
    question: 'How is overtime pay calculated?',
    answer:
      'Overtime pay is calculated by multiplying your regular hourly wage by your overtime multiplier (typically 1.5 under the federal FLSA baseline) and then multiplying by the number of overtime hours worked: Overtime Pay = Hourly Rate × Multiplier × Overtime Hours. Adding your Regular Pay (Hourly Rate × Regular Hours) gives your total weekly gross pay before taxes and deductions.',
  },
  {
    id: 'what-is-time-and-a-half',
    category: 'formulas',
    question: 'What is time and a half?',
    answer:
      'Time and a half means 1.5 times your regular hourly rate of pay—your normal hourly wage plus an extra 50% premium per overtime hour. Under the federal Fair Labor Standards Act (FLSA), 1.5× is the standard minimum overtime multiplier for eligible nonexempt employees working beyond 40 hours in a single workweek.',
  },
  {
    id: 'is-overtime-after-40-hours',
    category: 'rules',
    question: 'Is overtime always calculated after 40 hours per week?',
    answer:
      'Under the federal FLSA baseline, overtime applies to hours worked beyond 40 in a single 7-day workweek for eligible nonexempt employees. However, several U.S. states—including California, Alaska, Nevada, and Colorado—enforce daily overtime thresholds (such as after 8 or 12 hours in a single workday). Because state-specific daily rules vary, check your state labor department in addition to using this weekly estimator.',
  },
  {
    id: 'overtime-for-15-an-hour',
    category: 'formulas',
    question: 'How much is overtime for $15 an hour?',
    answer:
      'At the standard 1.5× time-and-a-half rate, overtime for $15.00 an hour is $22.50 per overtime hour ($15.00 × 1.5). Working 40 regular hours ($600.00) plus 10 overtime hours ($225.00) produces $825.00 in total weekly gross pay, $1,650.00 biweekly, and $42,900.00 estimated annual gross pay before taxes. At 2× double time, $15.00 an hour equals $30.00 per overtime hour.',
  },
  {
    id: 'overtime-for-20-an-hour',
    category: 'formulas',
    question: 'How much is overtime for $20 an hour?',
    answer:
      'At the standard 1.5× time-and-a-half rate, overtime for $20.00 an hour is $30.00 per overtime hour ($20.00 × 1.5). Working 40 regular hours ($800.00) plus 10 overtime hours ($300.00) yields $1,100.00 in weekly gross pay, $2,200.00 biweekly, $4,766.67 estimated monthly, and $57,200.00 estimated annual gross income before taxes. At 2× double time, $20.00 an hour equals $40.00 per overtime hour.',
  },
  {
    id: 'what-is-double-time',
    category: 'formulas',
    question: 'What is double-time pay and when does it apply?',
    answer:
      'Double-time pay compensates eligible employees at 2 times (2×) their regular hourly rate. Federal FLSA law does not require double-time pay under any circumstances. Instead, 2× pay applies through employer holiday or emergency-shift policies, union collective bargaining agreements, or specific state labor laws—most notably California’s rules for hours beyond 12 in a single workday or beyond 8 hours on a seventh consecutive workday.',
  },
  {
    id: 'what-is-blended-hourly-rate',
    category: 'formulas',
    question: 'What is my effective blended hourly rate?',
    answer:
      'Your blended hourly rate is your total weekly gross pay divided by your total hours worked (regular hours plus overtime hours). For example, earning $1,100.00 gross across 50 total hours ($20/hr for 40 regular hours and $30/hr for 10 overtime hours) results in a blended hourly rate of $22.00/hr. It helps you see how much each worked hour averages across the full week.',
  },
  {
    id: 'why-monthly-uses-52-divided-by-12',
    category: 'formulas',
    question: 'Why does the monthly income estimate multiply weekly pay by 52 and divide by 12?',
    answer:
      'A standard calendar year contains 52 weeks across 12 months, which averages approximately 4.333 weeks per month rather than exactly 4 weeks. Multiplying Weekly Gross Pay by 4 understates monthly earnings by roughly 7.7% over a full year. Using (Weekly Gross Pay × 52) ÷ 12 aligns monthly projections accurately with annual gross pay.',
  },
  {
    id: 'custom-overtime-multipliers',
    category: 'formulas',
    question: 'When would I use a custom overtime multiplier like 1.75× or 2.5×?',
    answer:
      'While federal FLSA overtime sets a 1.5× floor, union contracts, healthcare staffing policies, utility companies, and holiday premium schedules sometimes pay custom tiers such as 1.75× for extended weekend shifts or 2.5× for working on major holidays. Selecting "Custom" in OvertimePayCalc lets you enter any positive multiplier to model those agreements.',
  },
  {
    id: 'does-every-employee-qualify',
    category: 'rules',
    question: 'Does every U.S. employee qualify for overtime pay?',
    answer:
      'No. Overtime eligibility depends on whether a position is classified as nonexempt or exempt under federal FLSA criteria and applicable state laws. Exemptions typically require meeting specific job-duties tests (such as executive, administrative, professional, computer, or outside sales duties) and, for most categories, salary basis and minimum salary level requirements. Always verify your classification with HR or official DOL Fact Sheet #17A.',
  },
  {
    id: 'salaried-nonexempt-overtime',
    category: 'rules',
    question: 'Can salaried employees qualify for overtime pay?',
    answer:
      'Yes. Being paid a fixed salary does not automatically make an employee exempt from overtime. Salaried employees who do not meet both the applicable federal or state duties tests and minimum salary thresholds are classified as "salaried nonexempt" and remain eligible for overtime pay for hours worked beyond 40 in a workweek.',
  },
  {
    id: 'shift-differentials-and-bonuses',
    category: 'rules',
    question: 'Do shift differentials or bonuses affect my overtime rate?',
    answer:
      'Often yes. Under federal FLSA rules (DOL Fact Sheet #56A), non-discretionary payments—such as night-shift differentials, weekend premiums, and promised attendance or production bonuses—generally must be included when calculating your "regular rate of pay" for overtime. Truly discretionary bonuses (unannounced holiday gifts decided solely by the employer) are typically excluded.',
  },
  {
    id: 'is-mandatory-overtime-legal',
    category: 'rules',
    question: 'Is mandatory overtime legal under federal law?',
    answer:
      'In general, the federal FLSA does not limit the number of hours employees aged 16 and older may be scheduled to work in a week, provided eligible nonexempt workers receive at least 1.5× overtime pay for all hours over 40. However, certain industries (such as commercial trucking, aviation, and healthcare in specific states), union agreements, and state rest-day statutes may impose stricter scheduling limits.',
  },
  {
    id: 'working-two-jobs-overtime',
    category: 'rules',
    question: 'If I work two part-time jobs totaling over 40 hours, do I get overtime?',
    answer:
      'If you work for two completely separate, unrelated employers (for example, 25 hours at Company A and 25 hours at Company B), each employer calculates overtime independently—so neither owes overtime unless you exceed 40 hours at that specific company. However, if you work two roles for the same employer (or legally "joint employers"), your hours generally must be combined when determining weekly overtime.',
  },
  {
    id: 'pto-holiday-overtime-count',
    category: 'schedules',
    question: 'Do paid holidays, vacation, or sick days count toward the 40-hour overtime threshold?',
    answer:
      'Under federal FLSA rules, only hours actually worked count toward the 40-hour weekly overtime threshold. Paid vacation, sick leave, bereavement time, and unworked paid holidays usually do not trigger federal overtime unless your employer’s written handbook or collective bargaining agreement explicitly counts paid leave toward overtime.',
  },
  {
    id: 'biweekly-averaging-rules',
    category: 'schedules',
    question: 'Can an employer average hours across a two-week biweekly pay period?',
    answer:
      'Under standard federal FLSA rules for covered nonexempt employees, each 7-day workweek stands alone and employers cannot average hours across two weeks of a biweekly pay period to avoid overtime. For example, working 48 hours in Week 1 and 32 hours in Week 2 still requires 8 hours of overtime pay for Week 1 (narrow statutory exceptions exist for certain hospital/healthcare "8 and 80" agreements and public-sector schedules).',
  },
  {
    id: 'meal-and-rest-breaks',
    category: 'schedules',
    question: 'Do lunch breaks and short rest breaks count as worked hours?',
    answer:
      'Under federal FLSA guidance, short rest breaks (typically 5 to 20 minutes) are generally considered compensable work time and count toward weekly hours worked. Bona fide meal periods (typically 30 minutes or more) where an employee is completely relieved of duties are generally unpaid and do not count toward the 40-hour threshold. State meal-break laws may provide additional protections.',
  },
  {
    id: 'pay-stub-overtime-premium-format',
    category: 'schedules',
    question: 'Why does my pay stub show a 0.5× "OT Premium" line instead of 1.5×?',
    answer:
      'Many U.S. payroll providers display all hours worked (for example, 50 hours) at your 1.0× base rate on one line, and then list the overtime hours (10 hours) on a separate "OT Premium" line at 0.5× your regular rate. Because 1.0× + 0.5× equals 1.5× on the overtime hours, both pay-stub layouts produce the exact same total gross pay.',
  },
  {
    id: 'is-overtime-taxable',
    category: 'taxes',
    question: 'Is overtime pay taxed at a higher tax rate than regular pay?',
    answer:
      'No. In the United States, overtime pay is taxed as ordinary income under the exact same graduated federal income tax brackets as regular wages, plus applicable state/local income taxes and FICA (Social Security and Medicare). A paycheck with heavy overtime can occasionally experience higher temporary tax withholding because payroll systems estimate withholding as if you earned that larger amount every pay period—any excess withholding is settled when you file your annual tax return.',
  },
  {
    id: 'gross-vs-net-discrepancy',
    category: 'taxes',
    question: 'Why is my actual deposit lower than the calculator result—and what if my pay stub looks wrong?',
    answer:
      'OvertimePayCalc estimates gross (pre-tax) wages, whereas your paycheck deposit is net take-home pay after federal and state income tax withholding, FICA taxes (6.2% Social Security up to the annual IRS cap and 1.45% Medicare), and benefit deductions like health insurance or 401(k) contributions. If your gross overtime math still does not match your pay stub, compare your workweek start/end dates and ask HR or payroll for a line-item breakdown—or review official guidance from the U.S. Department of Labor Wage and Hour Division.',
  },
];

function FaqSectionComponent() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    [FAQ_ITEMS[0].id]: true,
    [FAQ_ITEMS[1].id]: true,
  });

  const visibleItems = useMemo(
    () =>
      activeCategory === 'all'
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const allVisibleOpen = visibleItems.every((item) => Boolean(openIds[item.id]));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleAll = () => {
    const nextState = !allVisibleOpen;
    setOpenIds((prev) => {
      const updated = { ...prev };
      for (const item of visibleItems) {
        updated[item.id] = nextState;
      }
      return updated;
    });
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-blue-700">Section 11</div>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Detailed, accurate answers to 20 essential questions about U.S. overtime pay formulas,
              federal FLSA standards, state rules, paychecks, and tax withholding.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-navy-900 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {allVisibleOpen ? 'Collapse All Answers' : 'Expand All Answers'}
          </button>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter FAQ by topic"
          className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4"
        >
          {CATEGORY_TABS.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isSelected
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* All 20 Q&As remain mounted in DOM when viewing All for full search-engine crawlability */}
        <div className="mt-6 divide-y divide-slate-200 border border-slate-200 bg-white rounded-xl px-5 sm:px-6">
          {visibleItems.map((item, idx) => {
            const isOpen = Boolean(openIds[item.id]);
            const displayIndex = String(
              activeCategory === 'all' ? idx + 1 : FAQ_ITEMS.findIndex((f) => f.id === item.id) + 1,
            ).padStart(2, '0');
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 py-4.5 text-left transition-colors hover:text-blue-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset rounded"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-blue-700/80 shrink-0">
                        {displayIndex}.
                      </span>
                      <span className="font-display text-sm sm:text-base font-semibold text-navy-900">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-label={item.question}
                  hidden={!isOpen}
                  className="pb-5 pl-7 pr-4 sm:pr-8 text-sm leading-relaxed text-slate-600"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export const FaqSection = memo(FaqSectionComponent);
export default FaqSection;
