import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, organization, role, inquiryType, subject, message, consent } = body;

    // Server-side validation
    if (!name || !email || !inquiryType || !message || !consent) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    // If Resend API key is configured, send email
    const RESEND_API_KEY = process.env.RESEND_API_KEY;

    if (RESEND_API_KEY) {
      const emailBody = `
New Advisory Inquiry from michaeoladejo.com

Name: ${name}
Email: ${email}
Organisation: ${organization}
Role: ${role}
Inquiry Type: ${inquiryType}
Subject: ${subject}

Message:
${message}

---
Submitted: ${new Date().toISOString()}
      `.trim();

      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Michael Oladejo Site <noreply@michaeloladejo.com>",
          to: ["michael.o@bstconsulting.co.uk"],
          reply_to: email,
          subject: `[Advisory Inquiry] ${subject}`,
          text: emailBody,
        }),
      });

      if (!emailRes.ok) {
        console.error("Resend error:", await emailRes.text());
        // Still return success to user — log the error server-side
      }
    } else {
      // Log to console in development
      console.log("Contact form submission (no email configured):", {
        name, email, organization, role, inquiryType, subject, message,
      });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
