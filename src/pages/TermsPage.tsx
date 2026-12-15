import { memo } from 'react';
import { PageShell } from '../components/PageShell';
import { AppRoute } from '../types/routes';

interface PageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

function TermsPageComponent({ onNavigate }: PageProps) {
  return (
    <PageShell
      kicker="Legal Agreement"
      title="Terms and Conditions"
      lead="By accessing or using OvertimePayCalc, you agree to the following terms governing your use of our overtime wage calculator and educational resources."
      lastUpdated="December 2026"
      breadcrumbLabel="Terms and Conditions"
      onNavigate={onNavigate}
    >
      <section aria-labelledby="terms-usage" className="space-y-3">
        <h2
          id="terms-usage"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          1. Website Usage Terms
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          OvertimePayCalc is provided free of charge for lawful, personal, and informational use.
          You agree not to misuse the website, attempt to disrupt or overload its hosting
          infrastructure, scrape or republish its content in bulk without permission, or represent
          automated calculator outputs as official payroll records or legal determinations.
        </p>
      </section>

      <section aria-labelledby="terms-limitations" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="terms-limitations"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          2. Calculator Limitations
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          This tool computes estimated <strong className="font-semibold text-navy-900">gross pay</strong>{' '}
          only using straightforward weekly arithmetic and the standard U.S. federal Fair Labor
          Standards Act (FLSA) 1.5× overtime baseline (or a user-selected 2× or custom multiplier).
          It does not model federal, state, or local tax withholdings, FICA deductions, benefit
          premiums, blended multi-rate shifts, non-discretionary bonuses, or state-specific daily
          overtime laws.
        </p>
      </section>

      <section aria-labelledby="terms-accuracy" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="terms-accuracy"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          3. Accuracy Disclaimer
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          While we make every reasonable effort to maintain clear formulas, input validation, and
          accurate U.S. payroll explanations, OvertimePayCalc is provided on an &ldquo;as-is&rdquo;
          and &ldquo;as-available&rdquo; basis without warranties of any kind, express or implied.
          We do not warrant that estimates will match your employer&apos;s payroll system or reflect
          recent federal, state, or local statutory changes. Please review our full{' '}
          <a
            href="/disclaimer"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/disclaimer');
            }}
            className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800"
          >
            Disclaimer
          </a>{' '}
          for additional details.
        </p>
      </section>

      <section aria-labelledby="terms-ip" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="terms-ip"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          4. Intellectual Property
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          All original text, layout design, calculator code, graphics, and compiled educational
          guides on OvertimePayCalc are owned by or licensed to OvertimePayCalc and protected by
          applicable copyright and intellectual property laws. You may copy or export your own
          calculation results (including PDF summaries) for personal reference, but you may not
          reproduce, redistribute, or commercially republish the website&apos;s source code or
          editorial content without prior written authorization.
        </p>
      </section>

      <section aria-labelledby="terms-liability" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="terms-liability"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          5. Limitation of Liability
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          To the fullest extent permitted by applicable law, OvertimePayCalc and its operators
          shall not be liable for any direct, indirect, incidental, consequential, or special
          damages—including lost wages, budgeting discrepancies, payroll disputes, or tax
          penalties—arising out of or relating to your use of, or inability to use, this website or
          any estimates generated by the calculator.
        </p>
      </section>

      <section aria-labelledby="terms-changes" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="terms-changes"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          6. Changes to Terms
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          We may update these Terms and Conditions periodically to reflect improvements to the
          calculator, legal developments, or operational changes. Any updates take effect when
          posted on this page with a revised &ldquo;Last updated&rdquo; date. Continued use of
          OvertimePayCalc after changes are posted constitutes acceptance of the updated terms.
        </p>
      </section>
    </PageShell>
  );
}

export const TermsPage = memo(TermsPageComponent);
export default TermsPage;
