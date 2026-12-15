import { NextRequest, NextResponse } from "next/server";
import { dispatchLoginAlert } from "@/lib/mailer";
import {
  createAdminSession,
  getAlertSettings,
  recordLoginAlert,
  updateAdminPin,
  verifyAdminPin,
  verifyAdminRequest,
} from "@/lib/store";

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
    const pin = String(body.pin || "").trim();
    if (!(await verifyAdminPin(pin))) {
      return NextResponse.json(
        { authenticated: false, error: "Invalid Owner Password" },
        { status: 401 }
      );
    }

    const token = await createAdminSession();
    const settings = await getAlertSettings();
    const { ip, userAgent } = getClientMeta(req);
    const timestamp = new Date().toISOString();
    const message = `Owner Portal unlocked via Password at ${new Date(
      timestamp
    ).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "medium" })}.`;

    const draftAlert = {
      id: "pending",
      timestamp,
      method: "Password" as const,
      email: settings.ownerEmail,
      ip,
      userAgent,
      alertStatus: "Dispatching...",
      message,
    };
    const alertStatus = await dispatchLoginAlert({
      alert: draftAlert,
      settings,
    });
    const savedAlert = await recordLoginAlert({
      timestamp,
      method: "Password",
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
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "Bad request" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const headerPin = req.headers.get("x-admin-pin");
    const headerToken = req.headers.get("x-admin-token");
    const body = await req.json();
    const currentPin = String(body.currentPin || headerPin || "").trim();
    const newPin = String(body.newPin || "").trim();

    const authorized = await verifyAdminRequest(
      headerPin || currentPin,
      headerToken
    );
    if (!authorized) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const result = await updateAdminPin(currentPin, newPin);
    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || "Unable to update password" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
