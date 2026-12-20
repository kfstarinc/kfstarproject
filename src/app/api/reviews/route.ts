import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import {
  createReview,
  getApprovedReviews,
  getReviews,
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
      const reviews = await getReviews();
      return NextResponse.json({ reviews });
    }

    const reviews = await getApprovedReviews();
    return NextResponse.json({ reviews });
  } catch (error) {
    console.error("GET /api/reviews error:", error);
    return NextResponse.json(
      { error: "Failed to load reviews" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const location = String(body.location || "").trim();
    const project = String(body.project || "").trim();
    const quote = String(body.quote || "").trim();
    const rating = Number(body.rating) || 5;

    if (!name || !location || !project || !quote) {
      return NextResponse.json(
        { error: "Name, city/town, project type, and review text are required." },
        { status: 400 }
      );
    }

    const isAdmin = await verifyAdminRequest(
      req.headers.get("x-admin-pin"),
      req.headers.get("x-admin-token")
    );

    const status =
      isAdmin &&
      (body.status === "Approved" ||
        body.status === "Hidden" ||
        body.status === "Pending")
        ? body.status
        : "Pending";

    const review = await createReview({
      name,
      location,
      project,
      rating,
      quote,
      status,
      featured: isAdmin ? Boolean(body.featured) : false,
    });

    if (status === "Approved") {
      revalidatePath("/");
    }

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return NextResponse.json(
      { error: "Failed to submit review" },
      { status: 500 }
    );
  }
}
