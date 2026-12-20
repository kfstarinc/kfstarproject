import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import {
  createFaq,
  getFaqs,
  getPublishedFaqs,
  reorderFaqs,
  verifyAdminRequest,
} from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const includeAll = searchParams.get("all") === "1";

    if (includeAll) {
      const authorized = await verifyAdminRequest(
        req.headers.get("x-admin-pin"),
        req.headers.get("x-admin-token")
      );
      if (!authorized) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const faqs = await getFaqs();
      return NextResponse.json({ faqs });
    }

    const faqs = await getPublishedFaqs();
    return NextResponse.json({ faqs });
  } catch (error) {
    console.error("GET /api/faqs error:", error);
    return NextResponse.json(
      { error: "Failed to load FAQs" },
      { status: 500 }
    );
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

  try {
    const body = await req.json();

    if (Array.isArray(body.orderedIds)) {
      const faqs = await reorderFaqs(body.orderedIds);
      revalidatePath("/", "layout");
      return NextResponse.json({ faqs });
    }

    const question = String(body.question || "").trim();
    const answer = String(body.answer || "").trim();
    const category = String(body.category || "General").trim();

    if (!question || !answer) {
      return NextResponse.json(
        { error: "Question and answer are required." },
        { status: 400 }
      );
    }

    const faq = await createFaq({
      question,
      answer,
      category,
      displayOrder: Number(body.displayOrder) || 0,
      published: body.published !== false,
    });

    revalidatePath("/", "layout");
    return NextResponse.json({ faq }, { status: 201 });
  } catch (error) {
    console.error("POST /api/faqs error:", error);
    return NextResponse.json(
      { error: "Failed to create FAQ" },
      { status: 500 }
    );
  }
}
