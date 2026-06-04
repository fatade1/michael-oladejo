import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "var(--color-navy)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="grid-pattern" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
      <div style={{ position: "relative" }}>
        <div
          style={{
            fontFamily: "var(--font-inter-tight), sans-serif",
            fontSize: "clamp(6rem, 15vw, 12rem)",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            color: "rgba(201,164,92,0.08)",
            lineHeight: 1,
            marginBottom: "-2rem",
          }}
        >
          404
        </div>
        <div className="eyebrow" style={{ marginBottom: "1rem" }}>Page Not Found</div>
        <h1
          style={{
            fontFamily: "var(--font-inter-tight), sans-serif",
            fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "var(--color-ivory)",
            marginBottom: "1rem",
          }}
        >
          This page does not exist.
        </h1>
        <p
          style={{
            color: "var(--color-slate-300)",
            marginBottom: "2.5rem",
            maxWidth: "400px",
            margin: "0 auto 2.5rem auto",
            lineHeight: 1.7,
          }}
        >
          The page you&rsquo;re looking for has moved or never existed. Return to the
          homepage to continue.
        </p>
        <Link href="/" className="btn-primary">
          Return to Homepage <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
