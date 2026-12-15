import { NextRequest, NextResponse } from "next/server";
import { createProject, getProjects, verifyAdminRequest } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const filter = searchParams.get("filter");
    let projects = await getProjects();

    if (filter && filter !== "All") {
      projects = projects.filter((p) => {
        if (filter === "New Construction") {
          return p.category === "New Construction" || p.status === "New Construction";
        }
        if (filter === "In Progress") {
          return p.status === "In Progress";
        }
        if (filter === "Completed") {
          return p.status === "Completed";
        }
        if (filter === "Renovations") {
          return (
            p.category === "Gut Renovation" ||
            p.category === "Extension / Dormer" ||
            p.category === "Kitchen / Bath / Basement"
          );
        }
        if (filter === "For Sale / Investment") {
          return p.status === "For Sale" || p.category === "For Sale Property";
        }
        return true;
      });
    }

    return NextResponse.json({ projects });
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to load projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const authorized = await verifyAdminRequest(
      req.headers.get("x-admin-pin"),
      req.headers.get("x-admin-token")
    );
    if (!authorized) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    if (!body.title || !body.location || !body.coverImage) {
      return NextResponse.json(
        { error: "Title, location, and cover image are required." },
        { status: 400 }
      );
    }

    const gallery = Array.isArray(body.gallery)
      ? body.gallery.filter((u: unknown) => typeof u === "string" && u.trim())
      : [body.coverImage];

    if (!gallery.includes(body.coverImage)) {
      gallery.unshift(body.coverImage);
    }

    const project = await createProject({
      title: String(body.title).trim(),
      location: String(body.location).trim(),
      neighborhood: String(body.neighborhood || body.location).split(",")[0].trim(),
      category: body.category || "New Construction",
      status: body.status || "New Construction",
      bedrooms: Number(body.bedrooms) || 0,
      bathrooms: Number(body.bathrooms) || 0,
      sqft: String(body.sqft || "2,500 sq ft").trim(),
      lotSize: String(body.lotSize || "50 x 100 ft").trim(),
      price: body.price ? String(body.price).trim() : undefined,
      buildType: String(body.buildType || body.category || "Custom Build").trim(),
      timeline: String(body.timeline || "Active Schedule").trim(),
      completionPercent:
        typeof body.completionPercent === "number"
          ? Math.max(0, Math.min(100, body.completionPercent))
          : body.status === "Completed" || body.status === "For Sale"
            ? 100
            : 50,
      coverImage: String(body.coverImage).trim(),
      gallery,
      summary: String(body.summary || body.description || "").slice(0, 220).trim(),
      description: String(body.description || "").trim(),
      highlights: Array.isArray(body.highlights)
        ? body.highlights.filter((h: unknown) => typeof h === "string" && h.trim())
        : [
            "Licensed & insured K&F STAR INC construction craftsmanship",
            "Full Long Island / NYC municipal permit & inspection compliance",
          ],
      floorPlanSpecs: Array.isArray(body.floorPlanSpecs)
        ? body.floorPlanSpecs
        : [
            { label: "Bedrooms / Baths", value: `${body.bedrooms || 4} Bed / ${body.bathrooms || 3} Bath` },
            { label: "Total Area", value: String(body.sqft || "2,500 sq ft") },
            { label: "Lot Dimensions", value: String(body.lotSize || "50 x 100 ft") },
          ],
      featured: Boolean(body.featured ?? true),
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
