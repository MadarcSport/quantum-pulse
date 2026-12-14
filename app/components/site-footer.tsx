import Link from "next/link";

const linkStyle = {
  color: "#cbd5e1",
  fontSize: 14,
  fontWeight: 600,
  textDecoration: "underline",
  textUnderlineOffset: 3,
};

export function SiteFooter() {
  return (
    <footer
      style={{
        marginTop: 28,
        borderTop: "1px solid rgba(148, 163, 184, 0.16)",
        background: "rgba(2, 6, 23, 0.78)",
      }}
    >
      <div
        style={{
          width: "min(1120px, calc(100% - 32px))",
          margin: "0 auto",
          minHeight: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <Link href="/contact" style={linkStyle}>
          Contact us
        </Link>
        <Link href="/privacy" style={linkStyle}>
          Privacy Policy
        </Link>
        <a
          href="https://www.youtube.com/@Quantum-sector"
          aria-label="Quantum Sector on YouTube"
          style={{ color: linkStyle.color, display: "inline-flex", padding: 4 }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5 4h14a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Zm5 4v8l6-4-6-4Z"
            />
          </svg>
        </a>
      </div>
    </footer>
  );
}
