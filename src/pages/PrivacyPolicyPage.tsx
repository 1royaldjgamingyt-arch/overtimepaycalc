import { memo } from 'react';
import { PageShell } from '../components/PageShell';
import { AppRoute } from '../types/routes';

interface PageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const CONFIGURED_CONTACT_EMAIL = (import.meta.env?.VITE_CONTACT_EMAIL ?? '').trim();

function PrivacyPolicyPageComponent({ onNavigate }: PageProps) {
  return (
    <PageShell
      kicker="Privacy & Data Practices"
      title="Privacy Policy"
      lead="This Privacy Policy explains how OvertimePayCalc handles information when you use our U.S. overtime pay calculator, including our browser-local architecture, cookies, and disclosures regarding future advertising partners."
      lastUpdated="December 2026"
      breadcrumbLabel="Privacy Policy"
      onNavigate={onNavigate}
    >
      <section aria-labelledby="priv-collection" className="space-y-3">
        <h2
          id="priv-collection"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          1. Information Collection
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          <strong className="font-semibold text-navy-900">Calculator Inputs:</strong> All hourly
          rates, regular hours, overtime hours, multipliers, and PDF exports entered into
          OvertimePayCalc are processed locally inside your web browser. We do not collect, store,
          or transmit your wage calculations to a database or external server.
        </p>
        <p className="text-base leading-relaxed text-slate-600">
          <strong className="font-semibold text-navy-900">Voluntary Communications:</strong> If you
          choose to prepare a message on our Contact Us page and send it via a configured email
          channel, you voluntarily provide details such as your name, email address, subject, and
          message content so we can respond to your inquiry.
        </p>
        <p className="text-base leading-relaxed text-slate-600">
          <strong className="font-semibold text-navy-900">Standard Hosting Logs:</strong> Like most
          websites, the hosting infrastructure delivering this web application may automatically
          record standard technical access logs (such as IP address, browser type, requested URL,
          and timestamp) strictly for security, reliability, and abuse prevention.
        </p>
      </section>

      <section aria-labelledby="priv-cookies" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="priv-cookies"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          2. Cookies and Analytics
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          OvertimePayCalc uses <strong className="font-semibold text-navy-900">Google Analytics 4</strong>{' '}
          to measure aggregate page views, site navigation, and anonymous calculator feature usage
          (such as resetting the calculator, copying results, or downloading a PDF summary). We do{' '}
          <strong className="font-semibold text-navy-900">not</strong> transmit your hourly pay
          rates, hours worked, dollar estimates, name, email address, or other personal information
          to Google Analytics.
        </p>
        <p className="text-base leading-relaxed text-slate-600">
          Google Analytics may set first-party analytics cookies to distinguish aggregate sessions.
          You can disable or delete cookies at any time through your web browser settings or use
          the official Google Analytics Opt-out Browser Add-on. Overtime pay calculations continue
          to work locally in your browser even if cookies are blocked.
        </p>
      </section>

      <section aria-labelledby="priv-adsense" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="priv-adsense"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          3. Google AdSense Advertising
        </h2>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-600">
          <strong className="font-semibold text-navy-900">Advertising Status:</strong>{' '}
          OvertimePayCalc includes Google AdSense site verification metadata, and display
          advertisements are shown only when approved and enabled by the publisher. Any future
          advertisements are kept strictly separate from calculator input fields, buttons, and
          wage output controls to prevent accidental clicks.
        </div>
        <p className="text-base leading-relaxed text-slate-600">
          When Google AdSense advertising is enabled to help keep this calculator free, Google may
          display advertisements on pages of OvertimePayCalc in compliance with Google Publisher
          Policies and applicable privacy regulations.
        </p>
      </section>

      <section aria-labelledby="priv-partners" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="priv-partners"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          4. Third-Party Advertising Partners
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          No third-party advertising networks are currently active on this site. Should third-party
          ad servers or advertising networks be enabled after future configuration, those partners
          may automatically receive your IP address or use technologies such as cookies, JavaScript,
          or web beacons within their advertisements to measure ad effectiveness or personalize
          content. OvertimePayCalc has no access to or control over cookies set by third-party
          advertisers; their practices are governed by their respective privacy policies.
        </p>
      </section>

      <section aria-labelledby="priv-google-cookies" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="priv-google-cookies"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          5. Google Advertising Cookies
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          If Google AdSense is activated on OvertimePayCalc in the future, Google—as a third-party
          vendor—uses advertising cookies to serve ads based on a visitor&apos;s prior visits to
          this website or other websites on the internet. Google&apos;s use of advertising cookies
          enables it and its partners to serve relevant ads to users.
        </p>
        <p className="text-base leading-relaxed text-slate-600">
          When Google advertising is active, users may opt out of personalized advertising by
          visiting{' '}
          <a
            href="https://myadcenter.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800"
          >
            Google Ads Settings
          </a>{' '}
          or by visiting an industry opt-out portal such as the{' '}
          <a
            href="https://optout.aboutads.info/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800"
          >
            Digital Advertising Alliance
          </a>{' '}
          or{' '}
          <a
            href="https://optout.networkadvertising.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800"
          >
            Network Advertising Initiative
          </a>
          .
        </p>
      </section>

      <section aria-labelledby="priv-security" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="priv-security"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          6. Data Security
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          We design OvertimePayCalc around data minimization: because wage and hour calculations
          execute exclusively in your browser, your pay figures are never stored on remote
          application servers. Connections to this website are protected using standard HTTPS/TLS
          encryption where supported by the host environment. However, no method of electronic
          transmission or storage is 100% secure, and we cannot guarantee absolute security.
        </p>
      </section>

      <section aria-labelledby="priv-rights" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="priv-rights"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          7. User Privacy Rights
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          Depending on your U.S. state or jurisdiction (including California, Virginia, Colorado,
          Connecticut, and similar privacy frameworks), you may have rights to know what personal
          information is collected, request deletion of personal information you have directly
          submitted, correct inaccurate data, or opt out of targeted advertising. Because
          OvertimePayCalc does not collect or store calculator inputs on a backend database, no
          personal wage profile is retained by the calculator.
        </p>
      </section>

      <section aria-labelledby="priv-contact" className="space-y-3 border-t border-slate-200 pt-8">
        <h2
          id="priv-contact"
          className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
        >
          8. Contact Information
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          If you have questions about this Privacy Policy or how information is handled, please
          visit our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800"
          >
            Contact Us
          </a>{' '}
          page.
        </p>
        {CONFIGURED_CONTACT_EMAIL && (
          <p className="text-sm text-slate-600">
            <strong className="font-semibold text-navy-900">Direct Contact Email:</strong>{' '}
            <a
              href={`mailto:${CONFIGURED_CONTACT_EMAIL}`}
              className="font-mono text-blue-700 underline underline-offset-4 hover:text-blue-800"
            >
              {CONFIGURED_CONTACT_EMAIL}
            </a>
          </p>
        )}
      </section>
    </PageShell>
  );
}

export const PrivacyPolicyPage = memo(PrivacyPolicyPageComponent);
export default PrivacyPolicyPage;
