import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.quantum-sector.com/privacy" },
  title: "Privacy Policy | Quantum Sector",
  description: "Privacy policy for Quantum Sector.",
};

const sectionStyle = {
  margin: "0 0 22px",
} as const;

const headingStyle = {
  margin: "0 0 10px",
  fontSize: 20,
  color: "#e2e8f0",
} as const;

const paragraphStyle = {
  margin: "0 0 10px",
  lineHeight: 1.7,
  color: "#cbd5e1",
} as const;

const listStyle = {
  margin: "0 0 10px 18px",
  padding: 0,
  color: "#cbd5e1",
  lineHeight: 1.7,
} as const;

export default function PrivacyPage() {
  return (
    <main
      style={{
        width: "min(900px, calc(100% - 32px))",
        margin: "32px auto 56px",
        padding: "26px 22px",
        borderRadius: 18,
        border: "1px solid rgba(148, 163, 184, 0.22)",
        background:
          "linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(2, 6, 23, 0.94) 100%)",
      }}
    >
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ margin: "0 0 8px", fontSize: 32, color: "#f8fafc" }}>
          Privacy Policy
        </h1>
        <p style={{ margin: 0, color: "#94a3b8", lineHeight: 1.7 }}>
          Last updated December 25, 2026
        </p>
      </header>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>1. Who manages your data</h2>
        <p style={paragraphStyle}>
          Quantum Sector publishes news, market data and educational material about quantum technology. For questions about the use of your data, contact the site operator at <a href="mailto:contact@quantum-sector.com">contact@quantum-sector.com</a>.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>2. Browsing the site</h2>
        <p style={paragraphStyle}>
          When you open a page, Vercel hosts the content and processes technical information such as your IP address, browser, requested URL and request time. We use this information to deliver pages, investigate errors and protect the site against abuse. Our legitimate interests are keeping the site secure and understanding how readers use it.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>3. Accounts and Google sign-in</h2>
        <p style={paragraphStyle}>
          Clerk manages accounts and sessions. We use your email address and account identifier to provide the account you request. If you choose Google sign-in, Google shares an identifier, your email address and basic profile details such as your name and picture with Clerk. We use them to identify your account and display your profile. Google sign-in does not give us access to your Gmail messages.
        </p>
        <p style={paragraphStyle}>
          You can disconnect Quantum Sector in <a href="https://myaccount.google.com/connections">your Google account</a>. Removing access does not delete your Quantum Sector account. Contact us if you also want your account deleted.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>4. Ebook and newsletter</h2>
        <p style={paragraphStyle}>
          We use Brevo to email the ebook you request. Newsletter signup is optional and separate. If you opt in, we send a confirmation link and use your address for newsletters once you confirm. You can withdraw consent at any time using the unsubscribe link in an email.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>5. Support and sharing</h2>
        <p style={paragraphStyle}>
          IONOS forwards messages sent to our contact address to an inbox hosted by Google. We use your contact details and message to respond. Please do not send passwords or verification codes.
        </p>
        <p style={paragraphStyle}>
          We do not sell personal information. We share data with the providers described here to operate the site and with authorities when required by law. Providers may process data outside the European Economic Area. Contact us for details about applicable safeguards or to request a copy.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>6. Retention</h2>
        <p style={paragraphStyle}>
          We keep account details while your account is active and newsletter details until you unsubscribe. We may retain a record of your opt-out to respect it. We keep support correspondence and security records as needed to resolve requests or incidents. We may keep specific records longer to meet legal obligations or handle a dispute.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>7. Cookies and browser storage</h2>
        <ul style={listStyle}>
          <li>
            <strong>Sign-in and security.</strong> Clerk stores authentication
            data when its sign-in service loads, including before you sign in.
            Depending on the environment this can include the <code>__client_uat</code> and
            {" "}<code>__clerk_db_jwt</code> cookies and the
            {" "}<code>__clerk_environment</code> local storage entry. When you
            sign in, Clerk uses a session cookie to keep you signed in. Cloudflare
            also sets security cookies (<code>__cf_bm</code> and
            {" "}<code>_cfuvid</code>) on Clerk domains. Clearing authentication
            cookies may sign you out. See{" "}
            <a href="https://clerk.com/docs/guides/how-clerk-works/cookies">
              Clerk&apos;s cookie documentation
            </a>.
          </li>
          <li>
            <strong>Display preferences.</strong> When you switch between clear
            and dark mode in a stock chart or news article, we save your choice
            in your browser&apos;s local storage. The preference has no automatic
            expiry. You can change it using the same display control or remove
            it by clearing this site&apos;s data in your browser settings.
          </li>
          <li>
            <strong>Audience measurement.</strong> We use Vercel Web Analytics
            to count visits and see which pages are read. Page-view information
            includes the page URL and may include the referring site. Vercel
            describes this service as operating without cookies and using an
            identifier derived from the request that resets daily. See{" "}
            <a href="https://vercel.com/docs/analytics/privacy-policy">
              Vercel&apos;s Web Analytics privacy documentation
            </a>.
          </li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>8. Your choices and rights</h2>
        <p style={paragraphStyle}>
          Write to <a href="mailto:contact@quantum-sector.com">contact@quantum-sector.com</a> to request access, correction, erasure, restriction or a portable copy of your data, or to object to processing based on legitimate interests. We may need to verify your identity. Withdrawing consent does not affect earlier processing. You can also complain to your local data protection authority or the <a href="https://www.cnil.fr/fr/plaintes">CNIL in France</a>.
        </p>
      </section>

      <p style={{ margin: 0, color: "#94a3b8", lineHeight: 1.7 }}>
        See also: <Link href="/terms">Terms of Service</Link>
      </p>
    </main>
  );
}
