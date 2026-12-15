import { NextRequest, NextResponse } from "next/server";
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
        webhookUrl: updated.webhookUrl || "",
        alertsEnabled: updated.alertsEnabled,
      },
    });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
