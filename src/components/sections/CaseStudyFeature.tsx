"use client";

import Link from "next/link";
import { caseStudies } from "@/content/data";
import { ArrowRight, BarChart2 } from "lucide-react";

const featured = caseStudies[0]; // RWA Hub

export function CaseStudyFeature() {
  return (
    <section
      className="section"
      style={{
        background: "var(--color-midnight)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle corner accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle at top right, rgba(201,164,92,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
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
              Featured Case Study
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
              Proof of delivery.
            </h2>
          </div>
          <Link href="/case-studies" className="btn-secondary">
            All Case Studies <ArrowRight size={15} />
          </Link>
        </div>

        {/* Featured card */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "0",
            borderRadius: "var(--radius-xl)",
            border: "1px solid rgba(201,164,92,0.2)",
            overflow: "hidden",
          }}
          className="lg:grid-cols-2"
        >
          {/* Left: Content */}
          <div
            style={{
              padding: "3rem",
              background: "rgba(7,17,31,0.6)",
            }}
          >
            {/* Context label */}
            <div className="eyebrow" style={{ marginBottom: "1rem", color: "var(--color-slate-500)" }}>
              {featured.clientContext}
            </div>

            <h3
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "var(--color-ivory)",
                marginBottom: "0.75rem",
              }}
            >
              {featured.title}
            </h3>
            <p
              style={{
                fontSize: "1rem",
                color: "var(--color-gold)",
                fontWeight: 600,
                marginBottom: "2rem",
              }}
            >
              {featured.subtitle}
            </p>

            {/* Challenge */}
            <div style={{ marginBottom: "1.75rem" }}>
              <div
                className="eyebrow"
                style={{ marginBottom: "0.5rem", color: "var(--color-slate-500)" }}
              >
                The Challenge
              </div>
              <p style={{ fontSize: "0.9rem", color: "var(--color-slate-300)", lineHeight: 1.7 }}>
                {featured.challenge}
              </p>
            </div>

            {/* Approach */}
            <div style={{ marginBottom: "1.75rem" }}>
              <div
                className="eyebrow"
                style={{ marginBottom: "0.75rem", color: "var(--color-slate-500)" }}
              >
                Approach
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {featured.approach.map((step, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      gap: "0.75rem",
                      fontSize: "0.875rem",
                      color: "var(--color-slate-300)",
                      lineHeight: 1.6,
                    }}
                  >
                    <div
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "50%",
                        border: "1px solid rgba(201,164,92,0.4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.6rem",
                        color: "var(--color-gold)",
                        fontWeight: 700,
                        flexShrink: 0,
                        marginTop: "1px",
                      }}
                    >
                      {i + 1}
                    </div>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {featured.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Results panel */}
          <div
            style={{
              padding: "3rem",
              background: "rgba(201,164,92,0.04)",
              borderLeft: "1px solid rgba(201,164,92,0.15)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "2rem",
            }}
          >
            {/* Big metric */}
            <div style={{ textAlign: "center", padding: "2rem 0" }}>
              <BarChart2
                size={32}
                style={{ color: "var(--color-gold)", marginBottom: "1rem" }}
              />
              <div
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontSize: "clamp(3rem, 5vw, 4.5rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "var(--color-gold)",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                }}
              >
                {featured.featuredMetric}
              </div>
              <div
                style={{
                  fontSize: "0.875rem",
                  color: "var(--color-slate-400, #94a3b8)",
                  fontWeight: 500,
                }}
              >
                Update cycle reduction
              </div>
            </div>

            {/* Outcomes */}
            <div>
              <div
                className="eyebrow"
                style={{ marginBottom: "1rem", color: "var(--color-slate-500)" }}
              >
                Outcomes
              </div>
              {featured.outcome.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    alignItems: "flex-start",
                    marginBottom: "0.875rem",
                  }}
                >
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "var(--color-gold)",
                      flexShrink: 0,
                      marginTop: "6px",
                    }}
                  />
                  <p style={{ fontSize: "0.875rem", color: "var(--color-slate-300)", lineHeight: 1.6 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link href="/case-studies" className="btn-primary" style={{ textAlign: "center", justifyContent: "center" }}>
              Discuss a Similar Challenge <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
