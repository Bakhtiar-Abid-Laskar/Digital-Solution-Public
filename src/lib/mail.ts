import { Resend } from "resend";
import { siteConfig } from "@/content/site";
import type { ContactFormValues, QuoteFormValues } from "./validators";

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getMailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  // TODO: Replace fallback sender once domain DNS (SPF/DKIM) is verified in Resend
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Digital Solution <onboarding@resend.dev>";

  return { apiKey, to, from };
}

async function sendHtmlEmail({
  subject,
  html,
  replyTo,
  autoReplyTo,
  visitorName,
}: {
  subject: string;
  html: string;
  replyTo?: string;
  autoReplyTo?: string;
  visitorName?: string;
}): Promise<{ ok: boolean; mocked?: boolean }> {
  const { apiKey, to, from } = getMailConfig();

  // TODO: Provide real RESEND_API_KEY in environment to deliver live emails
  if (!apiKey || apiKey === "re_placeholder_key") {
    return { ok: true, mocked: true };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: [to],
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
  });

  if (error) {
    throw new Error(error.message || "Failed to send email");
  }

  if (autoReplyTo) {
    try {
      await resend.emails.send({
        from,
        to: [autoReplyTo],
        subject: `We received your enquiry – ${siteConfig.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; color: #0B1B4D; line-height: 1.6;">
            <h2 style="margin-bottom: 8px;">Thank you, ${escapeHtml(visitorName || "Customer")}!</h2>
            <p>Your request has been received by <strong>${escapeHtml(siteConfig.name)}</strong> (<a href="${siteConfig.social.maps}">${escapeHtml(siteConfig.address)}</a>).</p>
            <p>Our team will contact you shortly. For urgent help, please call <a href="tel:+91${siteConfig.phones[0]}">${siteConfig.phones[0]}</a> or <a href="tel:+91${siteConfig.phones[1]}">${siteConfig.phones[1]}</a>.</p>
          </div>
        `,
      });
    } catch {
      // Auto-reply failure should not fail the primary submission
    }
  }

  return { ok: true };
}

export async function sendQuoteEmail(data: QuoteFormValues) {
  const html = `
    <div style="font-family: Arial, sans-serif; color: #0B1B4D; line-height: 1.6;">
      <h2 style="color: #0A1F5C;">New Quote Request – Digital Solution</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Name</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Phone</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Email</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.email || "Not provided")}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Service</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.service)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Preferred Contact</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.preferredContact)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Details</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.details || "None")}</td></tr>
      </table>
    </div>
  `;

  return sendHtmlEmail({
    subject: `Quote Request: ${data.service} (${data.name})`,
    html,
    replyTo: data.email || undefined,
    autoReplyTo: data.email || undefined,
    visitorName: data.name,
  });
}

export async function sendContactEmail(data: ContactFormValues) {
  const html = `
    <div style="font-family: Arial, sans-serif; color: #0B1B4D; line-height: 1.6;">
      <h2 style="color: #0A1F5C;">New Contact Message – Digital Solution</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Name</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Phone</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Email</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.email || "Not provided")}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Subject</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.subject)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #E3E8F2;"><strong>Message</strong></td><td style="padding: 8px; border: 1px solid #E3E8F2;">${escapeHtml(data.message)}</td></tr>
      </table>
    </div>
  `;

  return sendHtmlEmail({
    subject: `Contact Enquiry: ${data.subject} (${data.name})`,
    html,
    replyTo: data.email || undefined,
    autoReplyTo: data.email || undefined,
    visitorName: data.name,
  });
}
