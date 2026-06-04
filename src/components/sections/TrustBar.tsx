"use client";

import { institutions } from "@/content/data";

export function TrustBar() {
  // Duplicate for seamless infinite scroll
  const doubled = [...institutions, ...institutions];

  return (
    <section
      style={{
        padding: "2.5rem 0",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        background: "rgba(11,27,51,0.4)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          marginBottom: "0.75rem",
          textAlign: "center",
        }}
      >
        <span className="eyebrow" style={{ color: "var(--color-slate-500)" }}>
          Selected institutions served
        </span>
      </div>

      {/* Marquee */}
      <div className="marquee-container" style={{ overflow: "hidden", padding: "0.5rem 0" }}>
        <div className="marquee-track">
          {doubled.map((name, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2.5rem",
                paddingRight: "2.5rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: 700,
                  fontSize: "0.875rem",
                  letterSpacing: "0.04em",
                  color: "var(--color-slate-500)",
                  whiteSpace: "nowrap",
                  transition: "color 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--color-ivory)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--color-slate-500)")
                }
              >
                {name}
              </span>
              {/* Separator dot */}
              <div
                style={{
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  background: "var(--color-gold)",
                  opacity: 0.4,
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
