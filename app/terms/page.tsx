import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.quantum-sector.com/terms" },
  title: "Terms of Service | Quantum Sector",
  description: "Terms of service for Quantum Sector.",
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

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p style={{ margin: 0, color: "#94a3b8", lineHeight: 1.7 }}>
          Last updated December 25, 2026
        </p>
      </header>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>1. Using Quantum Sector</h2>
        <p style={paragraphStyle}>
          Quantum Sector publishes articles, educational resources, stock charts and market indicators. These terms apply when you use the site. If you disagree with them, please stop using the service.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>2. Market information</h2>
        <p style={paragraphStyle}>
          Articles, prices, charts and indicators are for general information. They do not provide personalized financial, tax or legal advice or a recommendation to trade. Quotes can be delayed, incomplete or incorrect. Check prices, dates and company announcements against primary sources before making a decision. Past performance does not predict future results.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>3. Your account</h2>
        <p style={paragraphStyle}>
          Provide accurate information and keep your sign-in details private. If you suspect unauthorized access, contact <a href="mailto:contact@quantum-sector.com">contact@quantum-sector.com</a>. You can request account closure at the same address.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>4. Ebook and email updates</h2>
        <p style={paragraphStyle}>
          You can request the ebook without joining the newsletter. If you subscribe, you can unsubscribe using the link in any newsletter.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>5. Content and permitted use</h2>
        <p style={paragraphStyle}>
          You may read, link to and use the material for personal study. Quantum Sector and its licensors retain their rights in original articles, graphics, software and market data. Obtain permission before republishing or redistributing protected material unless the law allows your use.
        </p>
        <p style={paragraphStyle}>
          Do not try to access other accounts, bypass access controls, interfere with site availability or use the service for fraud.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>6. Availability and third parties</h2>
        <p style={paragraphStyle}>
          We may temporarily limit access for maintenance, security or investigation of misuse. External sites and data providers control their own services. When you visit them, their terms and privacy policies apply.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>7. Your legal rights</h2>
        <p style={paragraphStyle}>
          Applicable law determines the rights and responsibilities of each party and which courts may hear a dispute. These terms preserve mandatory consumer protections and any liability that cannot lawfully be limited.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>8. Updates and contact</h2>
        <p style={paragraphStyle}>
          We revise the date on this page when these terms change and will notify you of material changes where required. For questions, corrections or permission to reuse content, email <a href="mailto:contact@quantum-sector.com">contact@quantum-sector.com</a>.
        </p>
      </section>

      <p style={{ margin: 0, color: "#94a3b8", lineHeight: 1.7 }}>
        See also: <Link href="/privacy">Privacy Policy</Link>
      </p>
    </main>
  );
}
