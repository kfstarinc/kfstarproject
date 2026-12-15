import { NextRequest, NextResponse } from "next/server";
import { sendOwnerEmail } from "@/lib/mailer";
import {
  getAlertSettings,
  getLoginAlerts,
  updateAlertSettings,
  verifyAdminRequest,
} from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authorized = await verifyAdminRequest(
    req.headers.get("x-admin-pin"),
    req.headers.get("x-admin-token")
  );
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [settings, alerts] = await Promise.all([
    getAlertSettings(),
    getLoginAlerts(),
  ]);

  return NextResponse.json({
    settings: {
      ownerEmail: settings.ownerEmail,
      hasGmailAppPassword: Boolean(settings.gmailAppPassword),
      smtpHost: settings.smtpHost || "",
      smtpPort: settings.smtpPort || 587,
      smtpUser: settings.smtpUser || "",
      hasSmtpPass: Boolean(settings.smtpPass),
      webhookUrl: settings.webhookUrl || "",
      alertsEnabled: settings.alertsEnabled,
    },
    alerts,
  });
}

export async function PATCH(req: NextRequest) {
  const authorized = await verifyAdminRequest(
    req.headers.get("x-admin-pin"),
    req.headers.get("x-admin-token")
  );
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const updated = await updateAlertSettings({
      ownerEmail:
        typeof body.ownerEmail === "string" ? body.ownerEmail : undefined,
      gmailAppPassword:
        typeof body.gmailAppPassword === "string" &&
        body.gmailAppPassword.trim() !== ""
          ? body.gmailAppPassword
          : body.clearGmailAppPassword
            ? ""
            : undefined,
      smtpHost:
        typeof body.smtpHost === "string" ? body.smtpHost : undefined,
      smtpPort:
        body.smtpPort !== undefined ? Number(body.smtpPort) || 587 : undefined,
      smtpUser:
        typeof body.smtpUser === "string" ? body.smtpUser : undefined,
      smtpPass:
        typeof body.smtpPass === "string" && body.smtpPass.trim() !== ""
          ? body.smtpPass
          : body.clearSmtpPass
            ? ""
            : undefined,
      webhookUrl:
        typeof body.webhookUrl === "string" ? body.webhookUrl : undefined,
      alertsEnabled:
        typeof body.alertsEnabled === "boolean"
          ? body.alertsEnabled
          : undefined,
    });

    return NextResponse.json({
      settings: {
        ownerEmail: updated.ownerEmail,
        hasGmailAppPassword: Boolean(updated.gmailAppPassword),
        smtpHost: updated.smtpHost || "",
        smtpPort: updated.smtpPort || 587,
        smtpUser: updated.smtpUser || "",
        hasSmtpPass: Boolean(updated.smtpPass),
        webhookUrl: updated.webhookUrl || "",
        alertsEnabled: updated.alertsEnabled,
      },
    });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}

export async function POST(req: NextRequest) {
  const authorized = await verifyAdminRequest(
    req.headers.get("x-admin-pin"),
    req.headers.get("x-admin-token")
  );
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const settings = await getAlertSettings();
  const result = await sendOwnerEmail({
    to: settings.ownerEmail,
    subject: "[K&F STAR INC] Test Security Email — Working!",
    text: `Success! Your K&F STAR INC Owner Portal email delivery is working and ready to send login verification codes and login alerts to ${settings.ownerEmail}.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #1E327C; color: #FFFFFF; padding: 18px 24px;">
          <h2 style="margin: 0; font-size: 18px; color: #FACC15;">K&amp;F STAR INC — Email Delivery Verified</h2>
        </div>
        <div style="padding: 20px 24px; color: #0F172A; font-size: 14px;">
          <p>Your Owner Portal email configuration is active. Login verification codes and instant login security alerts will be delivered to <strong>${settings.ownerEmail}</strong>.</p>
        </div>
      </div>
    `,
    settings,
  });

  if (!result.sent) {
    return NextResponse.json(
      { sent: false, error: result.error || "Test email failed" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    sent: true,
    provider: result.provider,
    message: `Test email sent successfully to ${settings.ownerEmail} via ${result.provider}!`,
  });
}
