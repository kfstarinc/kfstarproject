import nodemailer from "nodemailer";
import type { AlertSettings, LoginAlert } from "./types";

interface SendEmailResult {
  sent: boolean;
  provider?: string;
  error?: string;
}

function createTransporter(settings: AlertSettings) {
  const smtpHost = process.env.SMTP_HOST || settings.smtpHost?.trim();
  const smtpPort = Number(
    process.env.SMTP_PORT || settings.smtpPort || 587
  );
  const smtpUser =
    process.env.SMTP_USER ||
    process.env.GMAIL_USER ||
    settings.smtpUser?.trim();
  const customSmtpPass = process.env.SMTP_PASS || settings.smtpPass?.trim();

  if (smtpHost && smtpUser && customSmtpPass) {
    return {
      provider: `SMTP (${smtpHost}:${smtpPort})`,
      from: smtpUser,
      transporter: nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: customSmtpPass },
      }),
    };
  }

  const rawGmailPass =
    process.env.GMAIL_APP_PASSWORD || settings.gmailAppPassword || "";
  const gmailPass = rawGmailPass.replace(/\s+/g, "").trim();
  const gmailUser =
    process.env.GMAIL_USER ||
    settings.smtpUser?.trim() ||
    settings.ownerEmail?.trim();

  if (gmailUser && gmailPass) {
    return {
      provider: "Gmail SMTP",
      from: gmailUser,
      transporter: nodemailer.createTransport({
        service: "gmail",
        auth: { user: gmailUser, pass: gmailPass },
      }),
    };
  }

  return null;
}

export async function sendOwnerEmail({
  to,
  subject,
  text,
  html,
  settings,
}: {
  to: string;
  subject: string;
  text: string;
  html: string;
  settings: AlertSettings;
}): Promise<SendEmailResult> {
  const config = createTransporter(settings);
  if (!config) {
    return {
      sent: false,
      error: "No Gmail App Password or SMTP credentials configured yet.",
    };
  }

  try {
    await config.transporter.sendMail({
      from: `"K&F STAR INC Security" <${config.from}>`,
      to,
      subject,
      text,
      html,
    });
    return { sent: true, provider: config.provider };
  } catch (err) {
    const rawMsg =
      err instanceof Error ? err.message : "Email delivery failed";
    const friendly = rawMsg.includes("535") || rawMsg.includes("BadCredentials")
      ? "Gmail rejected the password (535 BadCredentials). Make sure 2-Step Verification is ON and use a 16-character Google App Password (not your regular Gmail password)."
      : rawMsg;
    return {
      sent: false,
      error: friendly,
    };
  }
}

export async function dispatchLoginAlert({
  alert,
  settings,
}: {
  alert: LoginAlert;
  settings: AlertSettings;
}): Promise<string> {
  if (!settings.alertsEnabled) {
    return "Alerts Paused";
  }

  const formattedTime = new Date(alert.timestamp).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "medium",
  });

  const subject = `[K&F STAR INC] Owner Portal Login Alert (${alert.method})`;
  const text = `${alert.message}\n\nTime: ${formattedTime}\nMethod: ${alert.method}\nAccount Email: ${alert.email}\nIP: ${alert.ip}\nDevice: ${alert.userAgent}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #1E327C; color: #FFFFFF; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 18px; color: #FACC15;">K&amp;F STAR INC — Owner Portal Login Alert</h2>
      </div>
      <div style="padding: 20px 24px; color: #0F172A; font-size: 14px; line-height: 1.6;">
        <p style="margin-top: 0;"><strong>${alert.message}</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
          <tr><td style="padding: 6px 0; color: #64748b;">Login Time:</td><td style="padding: 6px 0; font-weight: bold;">${formattedTime}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Method:</td><td style="padding: 6px 0; font-weight: bold;">${alert.method}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Owner Email:</td><td style="padding: 6px 0;">${alert.email}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">IP Address:</td><td style="padding: 6px 0;">${alert.ip}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Device:</td><td style="padding: 6px 0;">${alert.userAgent}</td></tr>
        </table>
      </div>
    </div>
  `;

  const emailRes = await sendOwnerEmail({
    to: settings.ownerEmail,
    subject,
    text,
    html,
    settings,
  });

  let webhookSent = false;
  if (settings.webhookUrl && settings.webhookUrl.trim()) {
    try {
      const hookRes = await fetch(settings.webhookUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `🔔 **K&F STAR INC Login Alert**\n${alert.message}\n• Time: ${formattedTime}\n• Method: ${alert.method}\n• IP: ${alert.ip}`,
          text: `K&F STAR INC Login Alert: ${alert.message} (${formattedTime})`,
          alert,
        }),
      });
      webhookSent = hookRes.ok;
    } catch {
      webhookSent = false;
    }
  }

  if (emailRes.sent && webhookSent) return "Email + Webhook Alert Sent";
  if (emailRes.sent) return `Email Alert Sent to ${settings.ownerEmail}`;
  if (webhookSent) return "Webhook Alert Sent";
  return `Email Not Sent (${emailRes.error || "SMTP error"})`;
}
