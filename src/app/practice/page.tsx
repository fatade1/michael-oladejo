import type { Metadata } from "next";
import Link from "next/link";
import { practiceAreas } from "@/content/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Advisory Practice",
  description:
    "Basel, IFRS 9, risk data transformation, and executive training advisory for banks and financial institutions.",
};

export default function PracticePage() {
  return (
    <>
      {/* Page Hero */}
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
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Advisory Practice</div>
          <h1
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--color-ivory)",
              maxWidth: "640px",
              marginBottom: "1.5rem",
            }}
          >
            Four areas where regulation meets evidence.
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "var(--color-slate-300)",
              maxWidth: "560px",
              lineHeight: 1.8,
            }}
          >
            Michael&rsquo;s advisory practice is organised around the four areas where financial
            institutions most often need to translate regulatory complexity into practical,
            defensible delivery.
          </p>
        </div>
      </section>

      {/* Practice areas */}
      {practiceAreas.map((area, index) => (
        <section
          key={area.id}
          id={area.id}
          className="section"
          style={{
            background: index % 2 === 0 ? "var(--color-midnight)" : "var(--color-navy)",
            scrollMarginTop: "80px",
          }}
        >
          <div className="container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "4rem",
                alignItems: "start",
              }}
              className="lg:grid-cols-2"
            >
              {/* Left: Info */}
              <div>
                <div
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    color: "rgba(201,164,92,0.5)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {area.number}
                </div>
                <h2
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: "var(--color-ivory)",
                    marginBottom: "1rem",
                  }}
                >
                  {area.title}
                </h2>
                <div className="gold-line" style={{ marginBottom: "1.5rem" }} />
                <p
                  style={{
                    fontSize: "1rem",
                    color: "var(--color-slate-300)",
                    lineHeight: 1.8,
                    marginBottom: "2rem",
                  }}
                >
                  {area.longDescription}
                </p>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "2rem" }}>
                  {area.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>

                <Link href="/contact" className="btn-primary">
                  Discuss This Practice Area <ArrowRight size={15} />
                </Link>
              </div>

              {/* Right: Services list */}
              <div
                style={{
                  padding: "2.5rem",
                  borderRadius: "var(--radius-xl)",
                  border: "1px solid rgba(201,164,92,0.15)",
                  background: "rgba(201,164,92,0.03)",
                }}
              >
                <div
                  className="eyebrow"
                  style={{ marginBottom: "1.5rem", color: "var(--color-slate-500)" }}
                >
                  Services Include
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  {area.services.map((service, i) => (
                    <li
                      key={i}
                      style={{
                        display: "flex",
                        gap: "0.875rem",
                        alignItems: "flex-start",
                        paddingBottom: "1rem",
                        borderBottom:
                          i < area.services.length - 1
                            ? "1px solid rgba(255,255,255,0.05)"
                            : "none",
                      }}
                    >
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          border: "1px solid rgba(201,164,92,0.35)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: "1px",
                        }}
                      >
                        <div
                          style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: "var(--color-gold)",
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--color-slate-300)",
                          lineHeight: 1.6,
                        }}
                      >
                        {service}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Bottom CTA */}
      <section
        className="section"
        style={{ background: "var(--color-midnight)", textAlign: "center" }}
      >
        <div className="container" style={{ maxWidth: "600px" }}>
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Ready to start?</div>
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
            Discuss your regulatory challenge.
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--color-slate-300)", marginBottom: "2rem", lineHeight: 1.7 }}>
            Every engagement begins with understanding your institution&rsquo;s specific regulatory
            obligations, data environment, and evidence requirements.
          </p>
          <Link href="/contact" className="btn-primary">
            Start a Conversation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
