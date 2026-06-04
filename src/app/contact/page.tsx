"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Mail, ExternalLink } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";

const schema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email address"),
  organization: z.string().min(1, "Organisation is required"),
  role: z.string().min(1, "Role is required"),
  inquiryType: z.enum(
    ["consulting", "training", "speaking", "media", "partnership", "other"] as const,
    { message: "Please select an inquiry type" }
  ),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(20, "Please provide a message of at least 20 characters"),
  consent: z.literal(true, { message: "You must agree to proceed" }),
});

type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* Hero */}
      <section
        style={{
          paddingTop: "10rem",
          paddingBottom: "5rem",
          background: "var(--color-navy)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="grid-pattern" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <div className="eyebrow" style={{ marginBottom: "1rem" }}>Contact</div>
          <h1
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--color-ivory)",
              maxWidth: "560px",
              marginBottom: "1.5rem",
            }}
          >
            Start a conversation.
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "var(--color-slate-300)",
              maxWidth: "500px",
              lineHeight: 1.8,
            }}
          >
            For consulting, training, speaking, or advisory enquiries. Michael reads all
            submissions and responds personally to qualified requests.
          </p>
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="section" style={{ background: "var(--color-midnight)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "4rem",
              alignItems: "start",
            }}
            className="lg:grid-cols-3"
          >
            {/* Sidebar */}
            <div>
              <div className="eyebrow" style={{ marginBottom: "1.25rem" }}>Direct Contact</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2.5rem" }}>
                <a
                  href="mailto:michael.o@bstconsulting.co.uk"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "1rem 1.25rem",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    background: "rgba(255,255,255,0.02)",
                    textDecoration: "none",
                    color: "var(--color-ivory)",
                    fontSize: "0.9rem",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "rgba(201,164,92,0.3)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)")
                  }
                >
                  <Mail size={16} style={{ color: "var(--color-gold)", flexShrink: 0 }} />
                  <span style={{ wordBreak: "break-all" }}>michael.o@bstconsulting.co.uk</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/michael-oladejo-1814949a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "1rem 1.25rem",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    background: "rgba(255,255,255,0.02)",
                    textDecoration: "none",
                    color: "var(--color-ivory)",
                    fontSize: "0.9rem",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "rgba(201,164,92,0.3)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)")
                  }
                >
                  <LinkedinIcon size={16} style={{ color: "var(--color-gold)", flexShrink: 0 }} />
                  LinkedIn Profile
                </a>
                <a
                  href="https://bstconsulting.co.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "1rem 1.25rem",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    background: "rgba(255,255,255,0.02)",
                    textDecoration: "none",
                    color: "var(--color-ivory)",
                    fontSize: "0.9rem",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "rgba(201,164,92,0.3)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)")
                  }
                >
                  <ExternalLink size={16} style={{ color: "var(--color-gold)", flexShrink: 0 }} />
                  BST Consulting
                </a>
              </div>

              <div
                style={{
                  padding: "1.5rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid rgba(201,164,92,0.15)",
                  background: "rgba(201,164,92,0.04)",
                }}
              >
                <div className="eyebrow" style={{ marginBottom: "0.75rem", color: "var(--color-slate-500)" }}>
                  Response Time
                </div>
                <p style={{ fontSize: "0.875rem", color: "var(--color-slate-300)", lineHeight: 1.7 }}>
                  Michael reads all inquiries and responds personally. Typical response within
                  2–3 business days for qualified consulting and training requests.
                </p>
              </div>
            </div>

            {/* Form */}
            <div style={{ gridColumn: "span 2" }} className="lg:col-span-2">
              {status === "success" ? (
                <div
                  style={{
                    padding: "3rem",
                    borderRadius: "var(--radius-xl)",
                    border: "1px solid rgba(74,222,128,0.3)",
                    background: "rgba(74,222,128,0.05)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "2rem",
                      marginBottom: "1rem",
                    }}
                  >
                    ✓
                  </div>
                  <h2
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      color: "var(--color-success)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Enquiry received.
                  </h2>
                  <p style={{ color: "var(--color-slate-300)", lineHeight: 1.7 }}>
                    Thank you for getting in touch. Michael will review your inquiry and
                    respond personally within 2–3 business days.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
                >
                  {/* Row: Name + Email */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "1.25rem",
                    }}
                  >
                    <div>
                      <label
                        htmlFor="name"
                        style={{
                          display: "block",
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          color: "var(--color-slate-300)",
                          marginBottom: "0.5rem",
                          letterSpacing: "0.02em",
                        }}
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Jane Smith"
                        className={`input-dark ${errors.name ? "error" : ""}`}
                        {...register("name")}
                      />
                      {errors.name && (
                        <span style={{ fontSize: "0.8rem", color: "var(--color-error)", marginTop: "0.35rem", display: "block" }}>
                          {errors.name.message}
                        </span>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        style={{
                          display: "block",
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          color: "var(--color-slate-300)",
                          marginBottom: "0.5rem",
                          letterSpacing: "0.02em",
                        }}
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="jane@yourbank.com"
                        className={`input-dark ${errors.email ? "error" : ""}`}
                        {...register("email")}
                      />
                      {errors.email && (
                        <span style={{ fontSize: "0.8rem", color: "var(--color-error)", marginTop: "0.35rem", display: "block" }}>
                          {errors.email.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Row: Org + Role */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "1.25rem",
                    }}
                  >
                    <div>
                      <label
                        htmlFor="organization"
                        style={{
                          display: "block",
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          color: "var(--color-slate-300)",
                          marginBottom: "0.5rem",
                        }}
                      >
                        Organisation *
                      </label>
                      <input
                        id="organization"
                        type="text"
                        placeholder="Your bank or firm"
                        className={`input-dark ${errors.organization ? "error" : ""}`}
                        {...register("organization")}
                      />
                      {errors.organization && (
                        <span style={{ fontSize: "0.8rem", color: "var(--color-error)", marginTop: "0.35rem", display: "block" }}>
                          {errors.organization.message}
                        </span>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="role"
                        style={{
                          display: "block",
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          color: "var(--color-slate-300)",
                          marginBottom: "0.5rem",
                        }}
                      >
                        Your Role *
                      </label>
                      <input
                        id="role"
                        type="text"
                        placeholder="Chief Risk Officer"
                        className={`input-dark ${errors.role ? "error" : ""}`}
                        {...register("role")}
                      />
                      {errors.role && (
                        <span style={{ fontSize: "0.8rem", color: "var(--color-error)", marginTop: "0.35rem", display: "block" }}>
                          {errors.role.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Inquiry type */}
                  <div>
                    <label
                      htmlFor="inquiryType"
                      style={{
                        display: "block",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        color: "var(--color-slate-300)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      Inquiry Type *
                    </label>
                    <select
                      id="inquiryType"
                      className={`input-dark ${errors.inquiryType ? "error" : ""}`}
                      {...register("inquiryType")}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        background: "rgba(255,255,255,0.04)",
                        border: `1px solid ${errors.inquiryType ? "var(--color-error)" : "rgba(255,255,255,0.1)"}`,
                        borderRadius: "var(--radius-sm)",
                        color: "var(--color-ivory)",
                        fontSize: "0.9375rem",
                        outline: "none",
                        appearance: "none",
                        cursor: "pointer",
                      }}
                    >
                      <option value="">Select an inquiry type</option>
                      <option value="consulting">Consulting</option>
                      <option value="training">Training</option>
                      <option value="speaking">Speaking</option>
                      <option value="media">Media</option>
                      <option value="partnership">Partnership</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.inquiryType && (
                      <span style={{ fontSize: "0.8rem", color: "var(--color-error)", marginTop: "0.35rem", display: "block" }}>
                        {errors.inquiryType.message}
                      </span>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      style={{
                        display: "block",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        color: "var(--color-slate-300)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      Subject *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="Basel 3.1 readiness review"
                      className={`input-dark ${errors.subject ? "error" : ""}`}
                      {...register("subject")}
                    />
                    {errors.subject && (
                      <span style={{ fontSize: "0.8rem", color: "var(--color-error)", marginTop: "0.35rem", display: "block" }}>
                        {errors.subject.message}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      style={{
                        display: "block",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        color: "var(--color-slate-300)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      placeholder="Describe your regulatory challenge, training need, or speaking request..."
                      className={`input-dark ${errors.message ? "error" : ""}`}
                      style={{ resize: "vertical", fontFamily: "inherit" }}
                      {...register("message")}
                    />
                    {errors.message && (
                      <span style={{ fontSize: "0.8rem", color: "var(--color-error)", marginTop: "0.35rem", display: "block" }}>
                        {errors.message.message}
                      </span>
                    )}
                  </div>

                  {/* Consent */}
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                    <input
                      id="consent"
                      type="checkbox"
                      {...register("consent")}
                      style={{
                        marginTop: "3px",
                        accentColor: "var(--color-gold)",
                        width: "16px",
                        height: "16px",
                        flexShrink: 0,
                        cursor: "pointer",
                      }}
                    />
                    <label
                      htmlFor="consent"
                      style={{
                        fontSize: "0.8125rem",
                        color: "var(--color-slate-300)",
                        lineHeight: 1.6,
                        cursor: "pointer",
                      }}
                    >
                      I agree that my submitted information will be used to process this
                      inquiry and that I may be contacted in response. I have read the{" "}
                      <a
                        href="/privacy"
                        style={{ color: "var(--color-gold)", textDecoration: "none" }}
                      >
                        Privacy Policy
                      </a>
                      .
                    </label>
                  </div>
                  {errors.consent && (
                    <span style={{ fontSize: "0.8rem", color: "var(--color-error)", marginTop: "-0.75rem", display: "block" }}>
                      {errors.consent.message}
                    </span>
                  )}

                  {/* Error state */}
                  {status === "error" && (
                    <div
                      style={{
                        padding: "1rem 1.25rem",
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid rgba(239,68,68,0.3)",
                        background: "rgba(239,68,68,0.06)",
                        color: "var(--color-error)",
                        fontSize: "0.875rem",
                      }}
                    >
                      There was an error submitting your inquiry. Please try again or email
                      directly at michael.o@bstconsulting.co.uk
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary"
                    style={{
                      alignSelf: "flex-start",
                      opacity: status === "loading" ? 0.7 : 1,
                      cursor: status === "loading" ? "not-allowed" : "pointer",
                    }}
                  >
                    {status === "loading" ? "Sending..." : "Send Inquiry"}
                    {status !== "loading" && <ArrowRight size={16} />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
