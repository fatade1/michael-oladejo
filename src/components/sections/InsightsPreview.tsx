"use client";

import Link from "next/link";
import { insights } from "@/content/data";
import { ArrowRight, ExternalLink } from "lucide-react";

export function InsightsPreview() {
  const preview = insights.slice(0, 3);

  return (
    <section className="section" style={{ background: "var(--color-midnight)" }}>
      <div className="container">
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
              Insights & Commentary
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
              Thinking on regulation and risk.
            </h2>
          </div>
          <Link href="/insights" className="btn-secondary">
            All Insights <ArrowRight size={15} />
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {preview.map((article, i) => {
            const formattedDate = new Date(article.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            });

            return (
              <article
                key={article.id}
                className="card-dark reveal"
                style={{
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                {/* Meta */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "var(--color-gold)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {article.publication}
                  </span>
                  <div
                    style={{
                      width: "3px",
                      height: "3px",
                      borderRadius: "50%",
                      background: "var(--color-slate-500)",
                    }}
                  />
                  <span style={{ fontSize: "0.75rem", color: "var(--color-slate-500)" }}>
                    {formattedDate}
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: "var(--color-ivory)",
                    lineHeight: 1.35,
                    marginBottom: "0.875rem",
                  }}
                >
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--color-slate-300)",
                    lineHeight: 1.7,
                    flex: 1,
                    marginBottom: "1.5rem",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {article.excerpt}
                </p>

                {/* Categories */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.35rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  {article.categories.slice(0, 2).map((cat) => (
                    <span key={cat} className="tag">
                      {cat}
                    </span>
                  ))}
                </div>

                {/* Read link */}
                {article.external ? (
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "var(--color-gold)",
                      textDecoration: "none",
                    }}
                  >
                    Read article <ExternalLink size={13} />
                  </a>
                ) : (
                  <Link
                    href={`/insights/${article.id}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "var(--color-gold)",
                      textDecoration: "none",
                    }}
                  >
                    Read article <ArrowRight size={13} />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
