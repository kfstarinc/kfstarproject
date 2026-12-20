import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { deleteReview, updateReview, verifyAdminRequest } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authorized = await verifyAdminRequest(
    req.headers.get("x-admin-pin"),
    req.headers.get("x-admin-token")
  );
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const updated = await updateReview(id, body);
    if (!updated) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }
    revalidatePath("/");
    return NextResponse.json({ review: updated });
  } catch (error) {
    console.error("PATCH /api/reviews/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update review" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authorized = await verifyAdminRequest(
    req.headers.get("x-admin-pin"),
    req.headers.get("x-admin-token")
  );
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteReview(id);
    if (!deleted) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }
    revalidatePath("/");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/reviews/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete review" },
      { status: 500 }
    );
  }
}
