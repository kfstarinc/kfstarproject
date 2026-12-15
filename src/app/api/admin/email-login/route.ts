import { NextRequest, NextResponse } from "next/server";
import { dispatchLoginAlert, sendOwnerEmail } from "@/lib/mailer";
import {
  createAdminSession,
  getAlertSettings,
  issueEmailOtp,
  recordLoginAlert,
  verifyEmailOtp,
} from "@/lib/store";

export const dynamic = "force-dynamic";

function getClientMeta(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "Local / Direct";
  const userAgent =
    req.headers.get("user-agent")?.slice(0, 110) || "Unknown Device";
  return { ip, userAgent };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body.action || "request");
    const email = String(body.email || "").trim();

    if (action === "request") {
      const issued = await issueEmailOtp(email);
      if (!issued.ok || !issued.code || !issued.ownerEmail) {
        return NextResponse.json(
          { error: issued.error || "Unable to send login code" },
          { status: 400 }
        );
      }

      const settings = await getAlertSettings();
      const emailResult = await sendOwnerEmail({
        to: issued.ownerEmail,
        subject: `[K&F STAR INC] Owner Portal Verification Code: ${issued.code}`,
        text: `Your K&F STAR INC Owner Portal verification code is: ${issued.code}\n\nThis code expires in 10 minutes. If you did not request this login, please change your owner password immediately.`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
            <div style="background: #1E327C; color: #FFFFFF; padding: 18px 24px;">
              <h2 style="margin: 0; font-size: 18px; color: #FACC15;">K&amp;F STAR INC — Email Login Verification</h2>
            </div>
            <div style="padding: 24px; color: #0F172A; font-size: 14px;">
              <p>Use the 6-digit verification code below to unlock the Owner Portal:</p>
              <div style="margin: 18px 0; padding: 14px; background: #F8FAFC; border: 2px dashed #1E327C; border-radius: 10px; text-align: center; font-size: 28px; font-weight: 800; letter-spacing: 6px; color: #1E327C;">
                ${issued.code}
              </div>
              <p style="font-size: 12px; color: #64748b;">Valid for 10 minutes.</p>
            </div>
          </div>
        `,
        settings,
      });

      if (!emailResult.sent) {
        return NextResponse.json(
          {
            sent: false,
            error:
              emailResult.error ||
              "Unable to send verification email. Sign in with your Owner Password to check Security Settings.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        sent: true,
        emailSent: true,
        ownerEmail: issued.ownerEmail,
        deliveryNote: `A 6-digit verification code has been emailed to ${issued.ownerEmail}.`,
      });
    }

    if (action === "verify") {
      const code = String(body.code || "").trim();
      const verified = await verifyEmailOtp(email, code);
      if (!verified.ok) {
        return NextResponse.json(
          { authenticated: false, error: verified.error || "Invalid code" },
          { status: 401 }
        );
      }

      const token = await createAdminSession();
      const settings = await getAlertSettings();
      const { ip, userAgent } = getClientMeta(req);
      const timestamp = new Date().toISOString();
      const message = `Owner Portal unlocked via Email (${settings.ownerEmail}) at ${new Date(
        timestamp
      ).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "medium" })}.`;

      const alertStatus = await dispatchLoginAlert({
        alert: {
          id: "pending",
          timestamp,
          method: "Email",
          email: settings.ownerEmail,
          ip,
          userAgent,
          alertStatus: "Dispatching...",
          message,
        },
        settings,
      });

      const savedAlert = await recordLoginAlert({
        timestamp,
        method: "Email",
        email: settings.ownerEmail,
        ip,
        userAgent,
        alertStatus,
        message,
      });

      return NextResponse.json({
        authenticated: true,
        token,
        loginAlert: savedAlert,
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
