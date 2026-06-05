import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";
import michaelPortrait from "../../../public/michael-portrait.png";

export const metadata: Metadata = {
  title: "About Michael Oladejo",
  description:
    "Senior regulatory risk and financial technology advisor helping banks translate regulatory requirements into practical systems, controlled data workflows, and defensible evidence.",
};

const expertiseAreas = [
  "Basel III, IV, and Basel 3.1",
  "IFRS 9 Expected Credit Loss",
  "COREP and FINREP Reporting",
  "Pillar 3 Disclosures",
  "Risk Data Transformation",
  "Data Lineage and Metadata",
  "Cloud Data Architecture",
  "Regulatory Compliance Evidence",
  "Credit Risk Modelling",
  "Risk-Weighted Assets (RWA)",
  "Model Governance and Validation",
  "Executive and Board Training",
  "Regulatory Operating Models",
  "Internal Audit Support",
];

const regions = [
  { name: "United Kingdom", detail: "Basel, IFRS 9, Reporting Transformation" },
  { name: "West Africa", detail: "Nigeria, Ghana — Bank Capability and Basel Training" },
  { name: "East & Southern Africa", detail: "Zambia, South Africa — Advisory and Training" },
  { name: "South Asia", detail: "India — IFRS 9, RWA, Risk Data Advisory" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          paddingTop: "10rem",
          paddingBottom: "6rem",
          background: "var(--color-navy)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="grid-pattern" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>About</div>
          <h1
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--color-ivory)",
              maxWidth: "600px",
              marginBottom: "1.5rem",
            }}
          >
            Regulatory practitioner. Advisory leader.
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "var(--color-slate-300)",
              maxWidth: "580px",
              lineHeight: 1.8,
            }}
          >
            Michael Oladejo is a senior regulatory risk and financial technology advisor
            who helps banks and financial institutions convert complex regulatory obligations
            into practical systems, controlled data workflows, and evidence that survives scrutiny.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section
        className="section"
        style={{ background: "var(--color-midnight)" }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "4rem",
              alignItems: "start",
            }}
            className="lg:grid-cols-3"
          >
            {/* Portrait column */}
            <div>
              <div
                style={{
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  border: "1px solid rgba(201,164,92,0.2)",
                  marginBottom: "1.5rem",
                }}
              >
                <Image
                  src={michaelPortrait}
                  alt="Michael Oladejo"
                  width={400}
                  height={450}
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>

              {/* Quick info */}
              <div
                style={{
                  padding: "1.5rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  background: "rgba(7,17,31,0.5)",
                }}
              >
                {[
                  { label: "Location", value: "London, United Kingdom" },
                  { label: "Company", value: "BST Consulting" },
                  { label: "Focus", value: "Basel · IFRS 9 · RegTech" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      paddingBottom: "1rem",
                      marginBottom: "1rem",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <span
                      className="eyebrow"
                      style={{ color: "var(--color-slate-500)", marginBottom: "0.25rem" }}
                    >
                      {item.label}
                    </span>
                    <span style={{ fontSize: "0.9rem", color: "var(--color-ivory)", fontWeight: 500 }}>
                      {item.value}
                    </span>
                  </div>
                ))}
                <a
                  href="https://www.linkedin.com/in/michael-oladejo-1814949a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}
                >
                  <LinkedinIcon size={15} /> View LinkedIn
                </a>
              </div>
            </div>

            {/* Content column (spans 2) */}
            <div style={{ gridColumn: "span 2" }} className="lg:col-span-2">
              {/* Professional bio */}
              <div style={{ marginBottom: "3rem" }}>
                <div className="eyebrow" style={{ marginBottom: "1rem" }}>Background</div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.25rem",
                    fontSize: "1rem",
                    color: "var(--color-slate-300)",
                    lineHeight: 1.8,
                  }}
                >
                  <p>
                    Michael Oladejo is the CEO of BST Consulting and one of the most experienced
                    practitioners in regulatory risk, credit risk data, and regulatory reporting
                    transformation across African and Asian financial markets, with a strong track
                    record in UK and global banking institutions.
                  </p>
                  <p>
                    Over a decade of delivery has taken Michael from the technical detail of data
                    lineage and model inputs to the board rooms where capital adequacy and credit
                    risk decisions are made. He works at the intersection of regulation, data,
                    governance, and evidence — helping institutions build the infrastructure that
                    makes regulatory numbers defensible.
                  </p>
                  <p>
                    His advisory work spans Basel III and Basel 3.1 implementation, IFRS 9 ECL
                    frameworks, risk data transformation programmes, and institution-wide training
                    designed for boards, risk committees, finance teams, and internal auditors.
                  </p>
                  <p>
                    Michael believes that the most important question a bank can ask about any
                    regulatory output is not &ldquo;is it correct?&rdquo; but &ldquo;can we prove it?&rdquo; — and
                    that answering that question requires data discipline, governance design, and
                    documentation rigour that most institutions still underinvest in.
                  </p>
                </div>
              </div>

              {/* Areas of expertise */}
              <div style={{ marginBottom: "3rem" }}>
                <div className="eyebrow" style={{ marginBottom: "1.25rem" }}>Areas of Expertise</div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  {expertiseAreas.map((area) => (
                    <span
                      key={area}
                      className="tag"
                      style={{ fontSize: "0.8125rem" }}
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Regions */}
              <div style={{ marginBottom: "3rem" }}>
                <div className="eyebrow" style={{ marginBottom: "1.25rem" }}>Regions Served</div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "1rem",
                  }}
                >
                  {regions.map((r) => (
                    <div
                      key={r.name}
                      style={{
                        padding: "1.25rem",
                        borderRadius: "var(--radius-md)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        background: "rgba(7,17,31,0.3)",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-inter-tight), sans-serif",
                          fontWeight: 700,
                          fontSize: "0.9375rem",
                          color: "var(--color-ivory)",
                          marginBottom: "0.35rem",
                        }}
                      >
                        {r.name}
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--color-slate-500)" }}>
                        {r.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* BST Relationship */}
              <div
                style={{
                  padding: "2rem",
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid rgba(201,164,92,0.2)",
                  background: "rgba(201,164,92,0.04)",
                  marginBottom: "2.5rem",
                }}
              >
                <div className="eyebrow" style={{ marginBottom: "0.75rem" }}>BST Consulting</div>
                <p style={{ fontSize: "0.9375rem", color: "var(--color-slate-300)", lineHeight: 1.7, marginBottom: "1rem" }}>
                  Michael&rsquo;s personal advisory practice is the senior thought-leadership and
                  executive engagement layer above BST Consulting, the firm he founded to deliver
                  regulatory technology, credit risk systems, and Basel advisory services to
                  financial institutions.
                </p>
                <p style={{ fontSize: "0.9375rem", color: "var(--color-slate-300)", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                  While BST Consulting delivers the broader firm capability, Michael&rsquo;s personal
                  engagements typically involve senior advisory, executive training, complex
                  implementation oversight, and thought leadership that supports institutions at
                  board and C-suite level.
                </p>
                <a
                  href="https://bstconsulting.co.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--color-gold)",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  Visit BST Consulting <ArrowRight size={14} />
                </a>
              </div>

              {/* CTAs */}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn-primary">
                  Start a Conversation <ArrowRight size={16} />
                </Link>
                <Link href="/practice" className="btn-secondary">
                  View Advisory Practice
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
