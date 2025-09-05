export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { z } from "zod";
import { getPrisma } from "@/lib/dbSafe";

const reviewSchema = z.object({
  projectSlug: z.string().min(1),
  rating: z.number().min(1).max(5),
  text: z.string().min(1).max(2000),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const projectSlug = searchParams.get("projectSlug") || "";
  if (!projectSlug) return NextResponse.json({ reviews: [] });

  try {
    const prisma = await getPrisma();
    if (!prisma) {
      // No DB -> empty reviews (keeps UI functional)
      return NextResponse.json({ reviews: [], fallback: true });
    }
    const project = await prisma.project.findUnique({ where: { slug: projectSlug } });
    if (!project) return NextResponse.json({ reviews: [] });

    const reviews = await prisma.review.findMany({
      where: { projectId: project.id },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ reviews });
  } catch (e) {
    console.error("[/api/reviews GET] error:", e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json().catch(() => null);
    const parsed = reviewSchema.safeParse(json);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.format() }, { status: 400 });

    const prisma = await getPrisma();
    if (!prisma) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const { projectSlug, rating, text } = parsed.data;
    const project = await prisma.project.findUnique({ where: { slug: projectSlug } });
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

    const review = await prisma.review.create({
      data: { projectId: project.id, rating, text }
    });
    return NextResponse.json({ review });
  } catch (e) {
    console.error("[/api/reviews POST] error:", e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
