"use client";

import { metrics } from "@/content/data";

export function Metrics() {
  return (
    <section className="section" style={{ background: "var(--color-midnight)" }}>
      <div className="container">
        <div
          style={{
            textAlign: "center",
            marginBottom: "4rem",
          }}
        >
          <div className="eyebrow" style={{ marginBottom: "0.75rem" }}>
            Track Record
          </div>
          <h2
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--color-ivory)",
            }}
          >
            Advisory at scale. Evidence at depth.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {metrics.map((m, i) => (
            <div
              key={i}
              className="card-dark reveal"
              style={{
                padding: "2.5rem 2rem",
                textAlign: "center",
              }}
            >
              {/* Value */}
              <div
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontSize: "clamp(3rem, 5vw, 4rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "var(--color-gold)",
                  lineHeight: 1,
                  marginBottom: "0.75rem",
                }}
              >
                {m.value}
              </div>
              {/* Label */}
              <div
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "var(--color-ivory)",
                  marginBottom: "0.5rem",
                  lineHeight: 1.3,
                }}
              >
                {m.label}
              </div>
              {/* Description */}
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--color-slate-500)",
                  lineHeight: 1.6,
                }}
              >
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
