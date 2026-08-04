import nodemailer from "nodemailer";
import { env, isEmailConfigured } from "../config/env.js";

interface ContactEmailInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    });
  }
  return transporter;
}

// Sends a notification email for a new contact submission. Returns whether
// the email actually went out — no-ops (with a log) until SMTP_* env vars
// are configured, mirroring the frontend's "ready but optional" services.
export async function sendContactNotification(input: ContactEmailInput): Promise<boolean> {
  if (!isEmailConfigured) {
    console.info(
      "[sendEmail] SMTP not configured — skipping email, message was still saved to the database."
    );
    return false;
  }

  try {
    const fromAddress = env.SMTP_FROM_EMAIL ?? env.SMTP_USER;
    const info = await getTransporter().sendMail({
      from: `"${env.SMTP_FROM_NAME}" <${fromAddress}>`,
      to: env.CONTACT_RECEIVER_EMAIL,
      replyTo: input.email,
      subject: `[Portfolio] ${input.subject}`,
      text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
      html: `
        <p><strong>From:</strong> ${input.name} (${input.email})</p>
        <p><strong>Subject:</strong> ${input.subject}</p>
        <p>${input.message.replace(/\n/g, "<br />")}</p>
      `,
    });
    console.info("[sendEmail] SMTP relay accepted the message:", {
      to: env.CONTACT_RECEIVER_EMAIL,
      accepted: info.accepted,
      rejected: info.rejected,
      response: info.response,
    });
    return true;
  } catch (error) {
    console.error("[sendEmail] Failed to send contact notification:", error);
    return false;
  }
}
