import { NextResponse } from "next/server";

// This endpoint validates and accepts contact form submissions.
// To actually deliver emails, wire this up to an email provider such as
// Resend, SendGrid, or Nodemailer + SMTP, then send using the provider's
// API here. See README.md for setup notes.
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body ?? {};

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    // TODO (see README): send the email via your provider of choice.
    // Example with Resend:
    // await resend.emails.send({
    //   from: "portfolio@yourdomain.com",
    //   to: "bisrattibebu7@gmail.com",
    //   subject: `[Portfolio] ${subject}`,
    //   text: `From: ${name} <${email}>\n\n${message}`,
    // });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
