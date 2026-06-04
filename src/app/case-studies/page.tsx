import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/content/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Selected case studies from Michael Oladejo's regulatory advisory work across Basel, IFRS 9, risk data transformation, and executive training.",
};

export default function CaseStudiesPage() {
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
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Case Studies</div>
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
            Delivery. Not just advice.
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "var(--color-slate-300)",
              maxWidth: "540px",
              lineHeight: 1.8,
            }}
          >
            Selected engagements from regulatory advisory, data transformation, and
            executive training work across global and African financial institutions.
          </p>
        </div>
      </section>

      {/* Case studies list */}
      <section className="section" style={{ background: "var(--color-midnight)" }}>
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {caseStudies.map((cs, index) => (
              <div
                key={cs.id}
                className="card-dark reveal"
                style={{ padding: "0", overflow: "hidden" }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                  }}
                  className="lg:grid-cols-4"
                >
                  {/* Metric sidebar */}
                  <div
                    style={{
                      padding: "2.5rem 2rem",
                      background: "rgba(201,164,92,0.05)",
                      borderRight: "1px solid rgba(201,164,92,0.12)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--color-slate-500)",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Key Result
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                        fontWeight: 800,
                        letterSpacing: "-0.03em",
                        color: "var(--color-gold)",
                        lineHeight: 1.1,
                      }}
                    >
                      {cs.featuredMetric}
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: "rgba(201,164,92,0.5)",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {`0${index + 1}`}
                    </div>
                  </div>

                  {/* Main content */}
                  <div
                    style={{
                      padding: "2.5rem 2rem",
                      gridColumn: "span 3",
                    }}
                    className="lg:col-span-3"
                  >
                    <div
                      className="eyebrow"
                      style={{ marginBottom: "0.5rem", color: "var(--color-slate-500)" }}
                    >
                      {cs.clientContext}
                    </div>
                    <h2
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontSize: "clamp(1.25rem, 2vw, 1.625rem)",
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                        color: "var(--color-ivory)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {cs.title}
                    </h2>
                    <p
                      style={{
                        fontSize: "0.9375rem",
                        color: "var(--color-gold)",
                        fontWeight: 600,
                        marginBottom: "1.25rem",
                      }}
                    >
                      {cs.subtitle}
                    </p>
                    <p
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--color-slate-300)",
                        lineHeight: 1.7,
                        marginBottom: "1.5rem",
                        maxWidth: "680px",
                      }}
                    >
                      {cs.challenge}
                    </p>

                    {/* Outcomes snippet */}
                    <div style={{ marginBottom: "1.5rem" }}>
                      <div
                        className="eyebrow"
                        style={{ marginBottom: "0.625rem", color: "var(--color-slate-500)" }}
                      >
                        Key Outcomes
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                        {cs.outcome.slice(0, 2).map((o, i) => (
                          <div
                            key={i}
                            style={{
                              display: "flex",
                              gap: "0.6rem",
                              alignItems: "flex-start",
                              fontSize: "0.875rem",
                              color: "var(--color-slate-300)",
                            }}
                          >
                            <div
                              style={{
                                width: "5px",
                                height: "5px",
                                borderRadius: "50%",
                                background: "var(--color-gold)",
                                flexShrink: 0,
                                marginTop: "7px",
                              }}
                            />
                            {o}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tags */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.4rem",
                      }}
                    >
                      {cs.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section"
        style={{ background: "var(--color-navy)", textAlign: "center" }}
      >
        <div className="container" style={{ maxWidth: "600px" }}>
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Your Challenge</div>
          <h2
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--color-ivory)",
              marginBottom: "1.5rem",
            }}
          >
            Facing a similar regulatory challenge?
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--color-slate-300)", marginBottom: "2rem", lineHeight: 1.7 }}>
            Start a conversation about your institution&rsquo;s regulatory, risk-data, or
            reporting transformation needs.
          </p>
          <Link href="/contact" className="btn-primary">
            Start a Conversation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
