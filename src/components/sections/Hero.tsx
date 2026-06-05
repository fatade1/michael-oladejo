"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";
import michaelPortrait from "../../../public/michael-portrait.png";

export function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "var(--color-navy)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        paddingTop: "6rem",
        paddingBottom: "4rem",
      }}
    >
      {/* Abstract grid background */}
      <div
        className="grid-pattern"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      />

      {/* Radial gold glow — left */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "-10%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201,164,92,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      {/* Radial glow — right */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(11,27,51,0.9) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "4rem",
            alignItems: "center",
          }}
          className="lg:grid-cols-2"
        >
          {/* Left: Text */}
          <div>
            {/* Eyebrow */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "2rem",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  width: "24px",
                  height: "2px",
                  background: "var(--color-gold)",
                  borderRadius: "1px",
                  flexShrink: 0,
                }}
              />
              <span className="eyebrow" style={{ lineHeight: 1.4, color: "var(--color-gold)" }}>
                Regulatory Risk · RegTech · Basel · IFRS 9 · Reporting
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontSize: "clamp(2.75rem, 6vw, 5rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 0.97,
                color: "var(--color-ivory)",
                marginBottom: "1.75rem",
              }}
            >
              Turning regulatory{" "}
              <span style={{ color: "var(--color-gold)" }}>complexity</span>
              <br />
              into evidence.
            </h1>

            {/* Supporting copy */}
            <p
              style={{
                fontSize: "1.125rem",
                lineHeight: 1.7,
                color: "var(--color-slate-300)",
                maxWidth: "520px",
                marginBottom: "2.5rem",
              }}
            >
              Michael Oladejo helps banks and financial institutions translate complex
              regulatory requirements into practical operating models, controlled data
              workflows, and audit-ready evidence.
            </p>

            {/* CTAs */}
            <div
              style={{
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
                marginBottom: "3rem",
              }}
            >
              <Link href="/contact" className="btn-primary">
                Start a Conversation <ArrowRight size={16} />
              </Link>
              <Link href="/practice" className="btn-secondary">
                Explore Advisory Practice
              </Link>
            </div>

            {/* Trust statement */}
            <div
              style={{
                padding: "1rem 1.25rem",
                borderRadius: "var(--radius-sm)",
                border: "1px solid rgba(201,164,92,0.15)",
                background: "rgba(201,164,92,0.04)",
                display: "inline-block",
              }}
            >
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "var(--color-slate-400, #94a3b8)",
                  marginBottom: "0.25rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Selected advisory across
              </p>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--color-ivory)",
                  fontWeight: 500,
                }}
              >
                HSBC · Citibank · Absa CIB · Wema Bank · and more
              </p>
            </div>
          </div>

          {/* Right: Portrait */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
            }}
          >
            {/* Portrait frame */}
            <div
              style={{
                position: "relative",
                width: "min(420px, 100%)",
              }}
            >
              {/* Background shape */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "var(--radius-xl)",
                  background:
                    "linear-gradient(145deg, rgba(201,164,92,0.12) 0%, rgba(11,27,51,0.8) 60%)",
                  border: "1px solid rgba(201,164,92,0.2)",
                }}
              />

              <Image
                src={michaelPortrait}
                alt="Michael Oladejo — Regulatory Risk and RegTech Advisor"
                width={420}
                height={480}
                priority
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "var(--radius-xl)",
                  position: "relative",
                  zIndex: 1,
                  objectFit: "cover",
                }}
              />

              {/* Floating profile card */}
              <div
                style={{
                  position: "absolute",
                  bottom: "1.5rem",
                  left: "1.5rem",
                  zIndex: 2,
                  padding: "0.875rem 1.25rem",
                  background: "rgba(7,17,31,0.92)",
                  backdropFilter: "blur(16px)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid rgba(201,164,92,0.2)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    color: "var(--color-ivory)",
                    marginBottom: "0.15rem",
                  }}
                >
                  Michael Oladejo
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--color-gold)",
                    fontWeight: 500,
                    marginBottom: "0.5rem",
                  }}
                >
                  CEO, BST Consulting · London
                </div>
                <a
                  href="https://www.linkedin.com/in/michael-oladejo-1814949a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    fontSize: "0.7rem",
                    color: "var(--color-slate-300)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "var(--color-gold)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "var(--color-slate-300)")
                  }
                >
                  <LinkedinIcon size={12} /> Connect on LinkedIn
                </a>
              </div>

              {/* Data dot decoration */}
              {[
                { top: "15%", right: "-8%", size: 8, delay: "0s" },
                { top: "35%", right: "-14%", size: 5, delay: "0.4s" },
                { top: "55%", right: "-6%", size: 10, delay: "0.8s" },
                { top: "10%", left: "-6%", size: 6, delay: "0.2s" },
              ].map((dot, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    top: dot.top,
                    right: dot.right,
                    left: dot.left,
                    width: dot.size,
                    height: dot.size,
                    borderRadius: "50%",
                    background: "var(--color-gold)",
                    animation: `pulse-dot 3s ease-in-out ${dot.delay} infinite`,
                    zIndex: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
