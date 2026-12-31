import { NextRequest, NextResponse } from "next/server";
import { dispatchLeadNotification } from "@/lib/mailer";
import {
  createLead,
  getAlertSettings,
  getLeads,
  verifyAdminRequest,
} from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const authorized = await verifyAdminRequest(
      req.headers.get("x-admin-pin"),
      req.headers.get("x-admin-token")
    );
    if (!authorized) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const leads = await getLeads();
    return NextResponse.json({ leads });
  } catch (error) {
    console.error("GET /api/leads error:", error);
    return NextResponse.json(
      { error: "Failed to fetch leads" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.phone || !body.email) {
      return NextResponse.json(
        { error: "Name, phone, and email are required." },
        { status: 400 }
      );
    }

    const lead = await createLead({
      name: String(body.name).trim(),
      phone: String(body.phone).trim(),
      email: String(body.email).trim(),
      serviceType: String(body.serviceType || "General Estimate / Inquiry").trim(),
      propertyLocation: String(body.propertyLocation || "Long Island / NYC").trim(),
      budget: String(body.budget || "To Be Discussed").trim(),
      timeline: String(body.timeline || "Flexible").trim(),
      message: String(body.message || "").trim(),
      projectId: body.projectId ? String(body.projectId) : undefined,
      projectTitle: body.projectTitle ? String(body.projectTitle) : undefined,
      sourcePage: String(body.sourcePage || "/").trim(),
    });

    const settings = await getAlertSettings();
    const emailNotify = await dispatchLeadNotification({ lead, settings });

    return NextResponse.json(
      {
        lead,
        emailAlertSent: emailNotify.sent,
        emailAlertNote: emailNotify.note,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/leads error:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}
