"use client";

import { philosophyPillars } from "@/content/data";

export function Philosophy() {
  return (
    <section className="section" style={{ background: "var(--color-navy)" }}>
      <div className="container">
        {/* Quote / Thesis */}
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto 5rem auto",
            textAlign: "center",
          }}
        >
          <div className="eyebrow" style={{ marginBottom: "1.5rem" }}>
            Core Thesis
          </div>
          <blockquote
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(1.75rem, 3.5vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              color: "var(--color-ivory)",
              margin: "0 0 2rem 0",
            }}
          >
            &ldquo;Regulation becomes real the moment it{" "}
            <span style={{ color: "var(--color-gold)" }}>can be proven.</span>&rdquo;
          </blockquote>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--color-slate-300)",
              lineHeight: 1.8,
              maxWidth: "580px",
              margin: "0 auto",
            }}
          >
            Modern financial institutions do not only need regulatory interpretation. They need data,
            controls, governance, process discipline, and evidence that can survive senior review,
            board scrutiny, and audit challenge.
          </p>
        </div>

        {/* 6-pillar grid */}
        <div>
          <div className="eyebrow" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            Advisory Approach
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {philosophyPillars.map((p, i) => (
              <div
                key={p.number}
                className="card-dark reveal"
                style={{
                  padding: "2rem 1.75rem",
                  animationDelay: `${i * 0.07}s`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.875rem",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid rgba(201,164,92,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: "var(--color-gold)",
                      flexShrink: 0,
                    }}
                  >
                    {p.number}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "var(--color-ivory)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {p.title}
                  </h3>
                </div>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--color-slate-300)",
                    lineHeight: 1.7,
                  }}
                >
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
