"use client";

import { useState } from "react";
import Link from "next/link";
import { insights } from "@/content/data";
import { ExternalLink, ArrowRight, Search } from "lucide-react";

const allCategories = Array.from(
  new Set(insights.flatMap((a) => a.categories))
).sort();

export default function InsightsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = insights.filter((a) => {
    const matchesSearch =
      !search ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      !activeCategory || a.categories.includes(activeCategory);
    return matchesSearch && matchesCategory;
  });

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
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Insights</div>
          <h1
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--color-ivory)",
              maxWidth: "540px",
              marginBottom: "1.5rem",
            }}
          >
            Commentary on regulation and risk.
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "var(--color-slate-300)",
              maxWidth: "500px",
              lineHeight: 1.8,
            }}
          >
            Articles, commentary, and analysis on banking regulation, Basel, IFRS 9,
            credit risk, and financial system thinking.
          </p>
        </div>
      </section>

      {/* Filter + Articles */}
      <section className="section" style={{ background: "var(--color-midnight)" }}>
        <div className="container">
          {/* Search + filter */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              alignItems: "center",
              marginBottom: "3rem",
            }}
          >
            {/* Search */}
            <div style={{ position: "relative", flex: "1 1 260px" }}>
              <Search
                size={16}
                style={{
                  position: "absolute",
                  left: "1rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--color-slate-500)",
                  pointerEvents: "none",
                }}
              />
              <input
                type="search"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-dark"
                style={{ paddingLeft: "2.75rem" }}
                aria-label="Search articles"
              />
            </div>

            {/* Category pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              <button
                onClick={() => setActiveCategory(null)}
                style={{
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid",
                  borderColor: !activeCategory ? "var(--color-gold)" : "rgba(255,255,255,0.12)",
                  background: !activeCategory ? "rgba(201,164,92,0.12)" : "rgba(255,255,255,0.04)",
                  color: !activeCategory ? "var(--color-gold)" : "var(--color-slate-300)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                All
              </button>
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "var(--radius-full)",
                    border: "1px solid",
                    borderColor: activeCategory === cat ? "var(--color-gold)" : "rgba(255,255,255,0.12)",
                    background: activeCategory === cat ? "rgba(201,164,92,0.12)" : "rgba(255,255,255,0.04)",
                    color: activeCategory === cat ? "var(--color-gold)" : "var(--color-slate-300)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    whiteSpace: "nowrap",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div
            style={{
              fontSize: "0.8rem",
              color: "var(--color-slate-500)",
              marginBottom: "2rem",
            }}
          >
            {filtered.length} article{filtered.length !== 1 ? "s" : ""}
            {activeCategory ? ` in ${activeCategory}` : ""}
          </div>

          {/* Articles grid */}
          {filtered.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {filtered.map((article) => {
                const formattedDate = new Date(article.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                });

                return (
                  <article
                    key={article.id}
                    className="card-dark"
                    style={{
                      padding: "2rem",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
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

                    <h2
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
                    </h2>

                    <p
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--color-slate-300)",
                        lineHeight: 1.7,
                        flex: 1,
                        marginBottom: "1.5rem",
                        display: "-webkit-box",
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {article.excerpt}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.35rem",
                        marginBottom: "1.25rem",
                      }}
                    >
                      {article.categories.map((cat) => (
                        <span key={cat} className="tag">{cat}</span>
                      ))}
                    </div>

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
          ) : (
            <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--color-slate-500)" }}>
              No articles found matching your search.
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section
        className="section"
        style={{
          background: "var(--color-navy)",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div className="container" style={{ maxWidth: "560px", textAlign: "center" }}>
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Stay Updated</div>
          <h2
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--color-ivory)",
              marginBottom: "1rem",
            }}
          >
            Regulatory thinking, delivered.
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "var(--color-slate-300)", marginBottom: "2rem", lineHeight: 1.7 }}>
            Subscribe to receive new articles, regulatory commentary, and
            advisory insights from Michael Oladejo.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        style={{
          padding: "1.5rem",
          borderRadius: "var(--radius-md)",
          border: "1px solid rgba(74,222,128,0.3)",
          background: "rgba(74,222,128,0.06)",
          color: "var(--color-success)",
          fontWeight: 600,
        }}
      >
        ✓ Thank you. You&rsquo;ll receive updates when new articles are published.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        gap: "0.75rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        required
        className="input-dark"
        style={{ flex: "1 1 240px", maxWidth: "300px" }}
        aria-label="Email address for newsletter"
      />
      <button type="submit" className="btn-primary">
        Subscribe
      </button>
    </form>
  );
}
