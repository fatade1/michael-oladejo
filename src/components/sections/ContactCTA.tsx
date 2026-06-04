"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";

export function ContactCTA() {
  return (
    <section
      className="section"
      style={{
        background: "var(--color-navy)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(201,164,92,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
        <div
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <div className="eyebrow" style={{ marginBottom: "1.5rem" }}>
            Get In Touch
          </div>

          <h2
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(2rem, 4vw, 3.25rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "var(--color-ivory)",
              marginBottom: "1.5rem",
            }}
          >
            Bring clarity to your next regulatory transformation.
          </h2>

          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--color-slate-300)",
              lineHeight: 1.8,
              marginBottom: "3rem",
            }}
          >
            Have a regulatory, risk-data, Basel, IFRS 9, or reporting transformation challenge?
            Start a conversation and let&rsquo;s discuss what the engagement could look like.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: "2.5rem",
            }}
          >
            <Link href="/contact" className="btn-primary">
              Start a Conversation <ArrowRight size={16} />
            </Link>
            <a
              href="mailto:michael.o@bstconsulting.co.uk"
              className="btn-secondary"
            >
              <Mail size={15} /> Email Directly
            </a>
            <a
              href="https://www.linkedin.com/in/michael-oladejo-1814949a/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <LinkedinIcon size={15} /> Connect on LinkedIn
            </a>
          </div>

          {/* Subtle rule */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                height: "1px",
                flex: 1,
                maxWidth: "120px",
                background: "rgba(255,255,255,0.08)",
              }}
            />
            <span
              style={{
                fontSize: "0.8rem",
                color: "var(--color-slate-500)",
                letterSpacing: "0.05em",
              }}
            >
              Consulting · Training · Speaking · Advisory
            </span>
            <div
              style={{
                height: "1px",
                flex: 1,
                maxWidth: "120px",
                background: "rgba(255,255,255,0.08)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
