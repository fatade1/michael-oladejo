import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Michael Oladejo advisory website.",
};

export default function TermsPage() {
  return (
    <>
      <section
        style={{
          paddingTop: "10rem",
          paddingBottom: "4rem",
          background: "var(--color-navy)",
        }}
      >
        <div className="container" style={{ maxWidth: "760px" }}>
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Legal</div>
          <h1
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--color-ivory)",
              marginBottom: "0.75rem",
            }}
          >
            Terms of Use
          </h1>
          <p style={{ color: "var(--color-slate-500)", fontSize: "0.875rem" }}>
            Last updated: June 2025
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-midnight)", paddingTop: "3rem" }}>
        <div
          className="container"
          style={{
            maxWidth: "760px",
            fontSize: "0.9375rem",
            color: "var(--color-slate-300)",
            lineHeight: 1.8,
          }}
        >
          {[
            {
              heading: "1. Acceptance of Terms",
              content:
                "By accessing this website, you agree to be bound by these Terms of Use. If you do not agree, please do not use this website.",
            },
            {
              heading: "2. Use of Content",
              content:
                "All content on this website is the intellectual property of Michael Oladejo and BST Consulting Limited. You may not reproduce, distribute, or use content without express written permission.",
            },
            {
              heading: "3. No Professional Advice",
              content:
                "Content on this website is for informational purposes only. It does not constitute legal, financial, or regulatory advice. You should seek appropriate professional advice before making decisions based on content found on this website.",
            },
            {
              heading: "4. External Links",
              content:
                "This website may contain links to external websites including LinkedIn, BST Consulting, and third-party publications. We are not responsible for the content or privacy practices of those sites.",
            },
            {
              heading: "5. Limitation of Liability",
              content:
                "To the fullest extent permitted by law, Michael Oladejo and BST Consulting Limited shall not be liable for any loss or damage arising from use of, or reliance on, content found on this website.",
            },
            {
              heading: "6. Changes to Terms",
              content:
                "These terms may be updated from time to time. Continued use of the website after any changes constitutes your acceptance of the updated terms.",
            },
            {
              heading: "7. Governing Law",
              content:
                "These terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.",
            },
          ].map((section) => (
            <div key={section.heading} style={{ marginBottom: "2.5rem" }}>
              <h2
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  color: "var(--color-ivory)",
                  marginBottom: "0.75rem",
                }}
              >
                {section.heading}
              </h2>
              <p>{section.content}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
