import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Michael Oladejo advisory website.",
};

export default function PrivacyPage() {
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
            Privacy Policy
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
              heading: "1. Who We Are",
              content:
                "This website is operated by Michael Oladejo, CEO of BST Consulting Limited (\"BST Consulting\", \"we\", \"our\"). BST Consulting Limited is registered in England and Wales. Contact: michael.o@bstconsulting.co.uk.",
            },
            {
              heading: "2. What Information We Collect",
              content:
                "When you submit our contact form, we collect your name, email address, organisation name, role, inquiry type, subject, and message. We also collect your explicit consent to process this information. We do not collect payment information through this website.",
            },
            {
              heading: "3. How We Use Your Information",
              content:
                "Information submitted through the contact form is used solely to respond to your inquiry. We do not sell, share, or transfer your personal information to third parties except as required to deliver a response (e.g., email delivery services).",
            },
            {
              heading: "4. Newsletter",
              content:
                "If you subscribe to updates, your email address is used to send regulatory insights and commentary. You may unsubscribe at any time by clicking the unsubscribe link in any email or contacting us directly.",
            },
            {
              heading: "5. Cookies",
              content:
                "This website uses minimal cookies for analytics. No tracking cookies are set without your consent. We may use Vercel Analytics, which processes anonymised visitor data.",
            },
            {
              heading: "6. Data Retention",
              content:
                "We retain contact form submissions for as long as necessary to respond to and complete your inquiry. You may request deletion at any time.",
            },
            {
              heading: "7. Your Rights",
              content:
                "Under UK GDPR, you have the right to access, correct, delete, or object to the processing of your personal data. To exercise these rights, contact michael.o@bstconsulting.co.uk.",
            },
            {
              heading: "8. Contact",
              content:
                "For privacy-related inquiries, contact michael.o@bstconsulting.co.uk.",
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
