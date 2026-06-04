import type { Metadata } from "next";
import Link from "next/link";
import { speakingTopics } from "@/content/data";
import { ArrowRight, Monitor, Users, Video, Presentation } from "lucide-react";

export const metadata: Metadata = {
  title: "Speaking & Training",
  description:
    "Executive briefings, institutional workshops, and practitioner training on Basel, IFRS 9, regulatory reporting, and risk data. Available virtually, in-person, or hybrid.",
};

const formats = [
  {
    icon: Video,
    title: "Virtual Delivery",
    description: "Full training programmes and briefings delivered remotely across time zones.",
  },
  {
    icon: Users,
    title: "In-Person Workshops",
    description: "On-site at your institution or a chosen venue for immersive, hands-on training.",
  },
  {
    icon: Monitor,
    title: "Hybrid Format",
    description: "Combination of in-person and virtual participation for distributed teams.",
  },
  {
    icon: Presentation,
    title: "Executive Briefing",
    description: "Half-day or full-day board and C-suite briefings on regulatory priorities.",
  },
];

const audiences = [
  "Board of Directors and Executive Committees",
  "Chief Risk Officers and Risk Leadership",
  "Chief Financial Officers and Finance Teams",
  "Heads of Regulatory Reporting",
  "Internal Audit Leadership",
  "Compliance and Governance Teams",
  "Treasury and Capital Adequacy Teams",
  "Risk Data and Technology Teams",
  "Credit Risk and Modelling Teams",
  "Conference and Forum Organisers",
];

export default function SpeakingPage() {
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
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Speaking & Training</div>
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
            Training built for institutions. Not classrooms.
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "var(--color-slate-300)",
              maxWidth: "560px",
              lineHeight: 1.8,
              marginBottom: "2.5rem",
            }}
          >
            Michael Oladejo delivers executive briefings and practitioner training programmes
            on Basel, IFRS 9, regulatory reporting, and risk data — tailored to your
            institution&rsquo;s specific context, teams, and priorities.
          </p>
          <Link href="/contact?inquiry=training" className="btn-primary">
            Request a Training or Speaking Engagement <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Topics */}
      <section className="section" style={{ background: "var(--color-midnight)" }}>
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
            <div>
              <div className="eyebrow" style={{ marginBottom: "1rem" }}>Topics</div>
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
                What Michael speaks and trains on.
              </h2>
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--color-slate-300)",
                  lineHeight: 1.8,
                  marginBottom: "2rem",
                }}
              >
                All programmes are practical, evidence-led, and tailored to the specific
                regulatory environment and team capability of the institution. Topics include:
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                {speakingTopics.map((topic, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      gap: "0.875rem",
                      alignItems: "flex-start",
                      paddingBottom: "0.875rem",
                      borderBottom: i < speakingTopics.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    }}
                  >
                    <div
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid rgba(201,164,92,0.3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        color: "var(--color-gold)",
                        flexShrink: 0,
                        marginTop: "1px",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <span style={{ fontSize: "0.9375rem", color: "var(--color-slate-300)", lineHeight: 1.6 }}>
                      {topic}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Audience */}
            <div>
              <div className="eyebrow" style={{ marginBottom: "1rem" }}>Audience</div>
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
                Who attends.
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {audiences.map((aud, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "0.875rem 1.25rem",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      background: "rgba(255,255,255,0.02)",
                      fontSize: "0.9rem",
                      color: "var(--color-slate-300)",
                    }}
                  >
                    {aud}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="section" style={{ background: "var(--color-navy)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div className="eyebrow" style={{ marginBottom: "0.75rem" }}>Delivery Formats</div>
            <h2
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "var(--color-ivory)",
              }}
            >
              Tailored to your institution.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {formats.map((fmt) => {
              const Icon = fmt.icon;
              return (
                <div key={fmt.title} className="card-dark" style={{ padding: "2rem" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid rgba(201,164,92,0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <Icon size={20} style={{ color: "var(--color-gold)" }} />
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "var(--color-ivory)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {fmt.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--color-slate-300)", lineHeight: 1.7 }}>
                    {fmt.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section"
        style={{ background: "var(--color-midnight)", textAlign: "center" }}
      >
        <div className="container" style={{ maxWidth: "600px" }}>
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Request</div>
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
            Request a training or speaking engagement.
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--color-slate-300)", marginBottom: "2rem", lineHeight: 1.7 }}>
            Tell us about your institution, your audience, and what you need from the programme.
            Michael will respond directly to discuss scope, format, and delivery.
          </p>
          <Link href="/contact" className="btn-primary">
            Request an Engagement <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
