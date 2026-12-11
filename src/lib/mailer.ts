import nodemailer from 'nodemailer';

export interface SubmissionEmailPayload {
  id: string;
  type: string;
  stage: string;
  name: string;
  email: string;
  company?: string;
  brief?: string;
  disciplines?: string[];
  timeline?: string;
  budgetRange?: string;
  recommendedPackage?: string;
  estimatedBudget?: string;
  turnaround?: string;
  files?: { url: string; originalName: string; size?: number }[];
  createdAt: string;
}

export interface EmailDispatchResult {
  sent: boolean;
  recipient: string;
  provider: 'smtp' | 'resend' | 'webhook' | 'unconfigured';
  timestamp: string;
  error?: string;
}

export const STUDIO_CONTACT_EMAIL = 'studio@okites.com';

export function getMailerConfigSummary() {
  const recipient = process.env.NOTIFY_EMAIL || STUDIO_CONTACT_EMAIL;
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  const hasSmtp = Boolean(
    process.env.SMTP_USER && process.env.SMTP_PASS && (process.env.SMTP_HOST || process.env.SMTP_USER.includes('gmail'))
  );
  const hasWebhook = Boolean(process.env.FORM_WEBHOOK_URL);

  return {
    recipient,
    configured: hasResend || hasSmtp || hasWebhook,
    provider: hasResend ? 'resend' : hasSmtp ? 'smtp' : hasWebhook ? 'webhook' : 'unconfigured',
  };
}

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildEmailContent(sub: SubmissionEmailPayload) {
  const originLabel =
    sub.type === 'client-onboarding' || sub.type === 'client_onboarding'
      ? 'Client Onboarding'
      : 'Package Finder Brief';

  const appUrl = process.env.APP_URL || '';
  const filesListText = (sub.files || [])
    .map((f) => `- ${f.originalName}: ${appUrl ? `${appUrl}${f.url}` : f.url}`)
    .join('\n');

  const filesListHtml = (sub.files || [])
    .map(
      (f) =>
        `<li><a href="${escapeHtml(appUrl ? `${appUrl}${f.url}` : f.url)}">${escapeHtml(
          f.originalName
        )}</a></li>`
    )
    .join('');

  const subject = `[Orange Kite Studio] New ${originLabel} from ${sub.name || 'Website Visitor'}${
    sub.company ? ` (${sub.company})` : ''
  }`;

  const text = [
    `New Website Inquiry — Orange Kite Studio`,
    `========================================`,
    `Submission ID: ${sub.id}`,
    `Source: ${originLabel}`,
    `Submitted At: ${sub.createdAt}`,
    ``,
    `Client Details:`,
    `- Name: ${sub.name}`,
    `- Email: ${sub.email}`,
    `- Company: ${sub.company || 'Not specified'}`,
    ``,
    `Scope & Recommendation:`,
    `- Stage: ${sub.stage}`,
    `- Recommended Package: ${sub.recommendedPackage || 'Custom Scoping'}`,
    `- Budget Band: ${sub.estimatedBudget || sub.budgetRange || 'Custom'}`,
    `- Timeline: ${sub.turnaround || sub.timeline || 'Flexible'}`,
    `- Disciplines: ${(sub.disciplines || []).join(', ') || 'None selected'}`,
    ``,
    `Client Brief:`,
    sub.brief || 'No narrative provided.',
    filesListText ? `\nAttached Files:\n${filesListText}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #2C2C2C; max-width: 640px; margin: 0 auto; border: 1px solid #E8DCCB; border-radius: 12px; overflow: hidden;">
      <div style="background: #0F766E; color: #FFFFFF; padding: 24px 28px;">
        <p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #E8DCCB;">Orange Kite Studio • Lead Alert</p>
        <h2 style="margin: 0; font-size: 22px;">New ${escapeHtml(originLabel)}</h2>
      </div>
      <div style="padding: 24px 28px; background: #FCF9F8;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #545454; width: 170px;">Client Name</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(sub.name)}</td></tr>
          <tr><td style="padding: 6px 0; color: #545454;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(sub.email)}">${escapeHtml(sub.email)}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #545454;">Company</td><td style="padding: 6px 0;">${escapeHtml(sub.company || 'Not provided')}</td></tr>
          <tr><td style="padding: 6px 0; color: #545454;">Recommended Package</td><td style="padding: 6px 0; color: #0F766E; font-weight: 600;">${escapeHtml(sub.recommendedPackage || 'Custom Scoping')}</td></tr>
          <tr><td style="padding: 6px 0; color: #545454;">Budget Range</td><td style="padding: 6px 0;">${escapeHtml(sub.estimatedBudget || sub.budgetRange || 'Custom')}</td></tr>
          <tr><td style="padding: 6px 0; color: #545454;">Timeline</td><td style="padding: 6px 0;">${escapeHtml(sub.turnaround || sub.timeline || 'Flexible')}</td></tr>
          <tr><td style="padding: 6px 0; color: #545454;">Services</td><td style="padding: 6px 0;">${escapeHtml((sub.disciplines || []).join(', ') || 'General Scope')}</td></tr>
        </table>

        <div style="margin-top: 20px; padding: 16px; background: #FFFFFF; border: 1px solid #E8DCCB; border-radius: 8px;">
          <p style="margin: 0 0 8px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #E67E22; font-weight: 700;">Project Summary</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(sub.brief || 'No narrative provided.')}</p>
        </div>

        ${
          filesListHtml
            ? `<div style="margin-top: 16px; padding: 16px; background: #FFFFFF; border: 1px solid #E8DCCB; border-radius: 8px;">
                <p style="margin: 0 0 8px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #0F766E; font-weight: 700;">Uploaded Files</p>
                <ul style="margin: 0; padding-left: 18px; font-size: 13px;">${filesListHtml}</ul>
              </div>`
            : ''
        }
      </div>
      <div style="padding: 14px 28px; background: #F7F4EE; font-size: 12px; color: #545454; border-top: 1px solid #E8DCCB;">
        Submission ID: ${escapeHtml(sub.id)} • Sent automatically to ${escapeHtml(STUDIO_CONTACT_EMAIL)}
      </div>
    </div>
  `;

  return { subject, text, html };
}

export async function sendStudioNotificationEmail(
  sub: SubmissionEmailPayload
): Promise<EmailDispatchResult> {
  const recipient = process.env.NOTIFY_EMAIL || STUDIO_CONTACT_EMAIL;
  const timestamp = new Date().toISOString();
  const { subject, text, html } = buildEmailContent(sub);

  // 1. Resend API (HTTPS)
  if (process.env.RESEND_API_KEY) {
    try {
      const fromAddress = process.env.SMTP_FROM || `Orange Kite Studio <onboarding@resend.dev>`;
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: sub.email || undefined,
          subject,
          text,
          html,
        }),
      });
      if (!resp.ok) {
        const errText = await resp.text();
        return { sent: false, recipient, provider: 'resend', timestamp, error: errText };
      }
      return { sent: true, recipient, provider: 'resend', timestamp };
    } catch (err: any) {
      return { sent: false, recipient, provider: 'resend', timestamp, error: err?.message || 'Resend dispatch failed' };
    }
  }

  // 2. Nodemailer SMTP (supports custom SMTP or Gmail App Password)
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || (smtpUser?.includes('gmail') ? 'smtp.gmail.com' : '');
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"Orange Kite Studio" <${smtpUser}>`,
        to: recipient,
        replyTo: sub.email || undefined,
        subject,
        text,
        html,
      });

      return { sent: true, recipient, provider: 'smtp', timestamp };
    } catch (err: any) {
      console.error('SMTP email dispatch failed:', err);
      return { sent: false, recipient, provider: 'smtp', timestamp, error: err?.message || 'SMTP dispatch failed' };
    }
  }

  // 3. Optional Webhook relay (Make.com / Zapier / custom mailer)
  if (process.env.FORM_WEBHOOK_URL) {
    try {
      const resp = await fetch(process.env.FORM_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: recipient, subject, submission: sub }),
      });
      if (!resp.ok) {
        return { sent: false, recipient, provider: 'webhook', timestamp, error: `HTTP ${resp.status}` };
      }
      return { sent: true, recipient, provider: 'webhook', timestamp };
    } catch (err: any) {
      return { sent: false, recipient, provider: 'webhook', timestamp, error: err?.message || 'Webhook dispatch failed' };
    }
  }

  console.info(
    `[Mail Queue] Submission ${sub.id} saved for ${recipient}. Configure SMTP_HOST/SMTP_USER/SMTP_PASS or RESEND_API_KEY in Secrets to dispatch live emails.`
  );
  return {
    sent: false,
    recipient,
    provider: 'unconfigured',
    timestamp,
    error: 'SMTP / Resend credentials not yet configured in Secrets.',
  };
}
