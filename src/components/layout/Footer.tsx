"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";

const footerLinks = [
  {
    heading: "Practice",
    links: [
      { label: "Regulatory Reporting", href: "/practice#regulatory-reporting" },
      { label: "IFRS 9 & Credit Risk", href: "/practice#ifrs9-credit-risk" },
      { label: "Risk Data Transformation", href: "/practice#risk-data-transformation" },
      { label: "Executive Training", href: "/practice#executive-training" },
    ],
  },
  {
    heading: "Navigate",
    links: [
      { label: "About Michael", href: "/about" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Insights", href: "/insights" },
      { label: "Speaking & Training", href: "/speaking" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Start a Conversation", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      style={{
        background: "var(--color-navy)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        paddingTop: "5rem",
        paddingBottom: "3rem",
      }}
    >
      <div className="container">
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            marginBottom: "4rem",
          }}
          className="md:grid-cols-4"
        >
          {/* Brand */}
          <div>
            <Link href="/" style={{ textDecoration: "none" }}>
              <div
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: 800,
                  fontSize: "1.25rem",
                  letterSpacing: "-0.03em",
                  color: "var(--color-ivory)",
                  marginBottom: "0.25rem",
                }}
              >
                Michael Oladejo
              </div>
              <div className="eyebrow" style={{ marginBottom: "1rem" }}>
                Regulatory Advisory
              </div>
            </Link>
            <p
              style={{
                color: "var(--color-slate-500)",
                fontSize: "0.875rem",
                lineHeight: 1.7,
                maxWidth: "240px",
                marginBottom: "1.5rem",
              }}
            >
              Helping banks turn regulatory complexity into operating models, controlled data
              workflows, and evidence senior stakeholders can defend.
            </p>
            {/* Socials */}
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <a
                href="https://www.linkedin.com/in/michael-oladejo-1814949a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "var(--color-slate-300)",
                  transition: "border-color 0.2s, color 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--color-gold)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-gold)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-slate-300)";
                }}
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href="https://bstconsulting.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0 1rem",
                  height: "38px",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "var(--color-slate-300)",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  letterSpacing: "0.03em",
                  transition: "border-color 0.2s, color 0.2s",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--color-gold)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-gold)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-slate-300)";
                }}
              >
                BST Consulting <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <div
                className="eyebrow"
                style={{ marginBottom: "1.25rem", color: "var(--color-slate-500)" }}
              >
                {col.heading}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      style={{
                        color: "var(--color-slate-300)",
                        textDecoration: "none",
                        fontSize: "0.9rem",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color = "var(--color-ivory)")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color = "var(--color-slate-300)")
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "2rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ color: "var(--color-slate-500)", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} Michael Oladejo. All rights reserved.
          </p>
          <p style={{ color: "var(--color-slate-500)", fontSize: "0.8rem" }}>
            Part of{" "}
            <a
              href="https://bstconsulting.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--color-gold)", textDecoration: "none" }}
            >
              BST Consulting
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
