import { memo, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-is-overtime-calculated',
    question: 'How is overtime pay calculated?',
    answer:
      'Overtime pay is calculated by multiplying your regular hourly wage by your overtime multiplier (typically 1.5 under the federal FLSA baseline) and then multiplying by the number of overtime hours worked: Overtime Pay = Hourly Rate × Multiplier × Overtime Hours. Adding your Regular Pay (Hourly Rate × Regular Hours) gives your total weekly gross pay.',
  },
  {
    id: 'what-is-time-and-a-half',
    question: 'What is time and a half?',
    answer:
      'Time and a half means 1.5 times your regular hourly rate of pay—your normal hourly wage plus an extra 50% per overtime hour. Under federal law in the United States, 1.5x is the standard minimum overtime multiplier for eligible nonexempt employees working beyond 40 hours in a workweek.',
  },
  {
    id: 'is-overtime-after-40-hours',
    question: 'Is overtime calculated after 40 hours?',
    answer:
      'Under the federal Fair Labor Standards Act (FLSA) baseline, overtime applies to hours worked beyond 40 in a single 7-day workweek for eligible nonexempt employees. However, some U.S. states (such as California, Alaska, Nevada, and Colorado) enforce stricter daily overtime rules—for example, overtime after 8 or 12 hours in a single workday. State-specific rules are not built into this calculator and should be checked separately.',
  },
  {
    id: 'overtime-for-15-an-hour',
    question: 'How much is overtime for $15 an hour?',
    answer:
      'At the standard 1.5x time-and-a-half rate, overtime for $15.00 an hour is $22.50 per overtime hour ($15.00 × 1.5). For example, if you work 40 regular hours ($600.00) plus 10 overtime hours ($225.00), your total weekly gross pay estimate is $825.00 before taxes and deductions. At a 2x double-time rate, $15.00 an hour equals $30.00 per overtime hour.',
  },
  {
    id: 'overtime-for-20-an-hour',
    question: 'How much is overtime for $20 an hour?',
    answer:
      'At the standard 1.5x time-and-a-half rate, overtime for $20.00 an hour is $30.00 per overtime hour ($20.00 × 1.5). Working 40 regular hours ($800.00) plus 10 overtime hours ($300.00) produces $1,100.00 in weekly gross pay, $2,200.00 biweekly, $4,766.67 estimated monthly, and $57,200.00 estimated annual gross income before taxes. At 2x double time, $20.00 an hour equals $40.00 per overtime hour.',
  },
  {
    id: 'is-overtime-taxable',
    question: 'Is overtime pay taxable?',
    answer:
      'Yes. In the United States, overtime wages are generally taxable as ordinary income and subject to federal income tax, applicable state and local income taxes, and FICA taxes (Social Security and Medicare). A paycheck with heavy overtime can occasionally look more heavily taxed because payroll software withholds taxes based on that larger paycheck annualized, though any excess withholding is reconciled when you file your tax return. Note that OvertimePayCalc estimates gross pay before taxes.',
  },
  {
    id: 'what-is-double-time',
    question: 'What is double-time pay?',
    answer:
      'Double-time pay is 2 times (2x) your regular hourly rate for qualifying hours. While federal FLSA law does not mandate double time, employers often offer 2x pay for holidays, union contract provisions, or seventh-day shifts, and certain state labor laws (such as California’s rules for hours beyond 12 in a single workday) mandate double time in specific circumstances.',
  },
  {
    id: 'does-every-employee-qualify',
    question: 'Does every employee qualify for overtime?',
    answer:
      'No. Not every U.S. employee qualifies for overtime pay. Eligibility depends on whether your role is classified as nonexempt or exempt under federal FLSA criteria and state labor laws—factoring in job duties, salary basis, and specific industry exemptions. This calculator provides gross wage estimates only and cannot determine legal eligibility; confirm your status with HR, payroll, or official U.S. Department of Labor resources.',
  },
  {
    id: 'pto-holiday-overtime-count',
    question: 'Do paid holidays or vacation days count toward 40 hours for overtime?',
    answer:
      'Under federal FLSA rules, only hours actually worked count toward the 40-hour overtime threshold. Paid vacation, sick leave, and unworked paid holidays generally do not count as hours worked for federal overtime unless your employer’s written policy or union agreement specifically counts them.',
  },
  {
    id: 'biweekly-averaging-rules',
    question: 'Can an employer average hours across a two-week biweekly pay period?',
    answer:
      'Under standard federal FLSA rules for covered nonexempt employees, each 7-day workweek is calculated independently and hours cannot be averaged across two weeks of a biweekly pay period. For example, working 46 hours in Week 1 and 34 hours in Week 2 still requires 6 hours of overtime pay for Week 1.',
  },
];

function FaqSectionComponent() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-slate-50/50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-blue-700">Section 10</div>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl [text-wrap:balance]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Clear, accurate answers to the most common U.S. overtime pay, time-and-a-half,
            biweekly scheduling, and payroll estimation questions.
          </p>
        </div>

        <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-xl border px-5 sm:px-6">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-blue-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset rounded"
                  >
                    <span className="font-display text-base font-semibold text-navy-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-label={item.question}
                    className="pb-5 pr-8 text-sm leading-relaxed text-slate-600"
                  >
                    {item.answer}
                  </div>
                )}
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
