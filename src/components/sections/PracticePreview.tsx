"use client";

import Link from "next/link";
import { practiceAreas } from "@/content/data";
import { ArrowRight } from "lucide-react";

export function PracticePreview() {
  return (
    <section className="section" style={{ background: "var(--color-navy)" }}>
      <div className="container">
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "1.5rem",
            marginBottom: "3.5rem",
          }}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              Advisory Practice
            </div>
            <h2
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "var(--color-ivory)",
                maxWidth: "460px",
              }}
            >
              Four areas. One operating standard.
            </h2>
          </div>
          <Link href="/practice" className="btn-secondary">
            Full Practice Overview <ArrowRight size={15} />
          </Link>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {practiceAreas.map((area) => (
            <div
              key={area.id}
              className="card-dark"
              style={{
                padding: "2.5rem 2rem",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Number */}
              <div
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "var(--color-gold)",
                  marginBottom: "1.5rem",
                  opacity: 0.7,
                }}
              >
                {area.number}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "var(--color-ivory)",
                  marginBottom: "0.875rem",
                }}
              >
                {area.title}
              </h3>

              {/* Divider */}
              <div className="gold-line" style={{ marginBottom: "1.25rem" }} />

              {/* Description */}
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--color-slate-300)",
                  lineHeight: 1.7,
                  marginBottom: "1.5rem",
                  flex: 1,
                }}
              >
                {area.description}
              </p>

              {/* Tags */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.4rem",
                  marginBottom: "1.75rem",
                }}
              >
                {area.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <Link
                href={`/practice#${area.id}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: "var(--color-gold)",
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  transition: "gap 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.gap = "0.75rem")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.gap = "0.4rem")
                }
              >
                Learn more <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
