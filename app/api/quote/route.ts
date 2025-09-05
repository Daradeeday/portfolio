export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { z } from "zod";
import { getPrisma } from "@/lib/dbSafe";
import { fb_listQuotes, fb_saveQuotes } from "@/lib/quote-fallback";

const quoteSchema = z.object({
  package: z.string().optional(),
  company: z.string().optional(),
  email: z.string().email().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  details: z.string().optional(),
});

function genToken() {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}

export async function POST(request: Request) {
  try {
    const json = await request.json().catch(() => null);
    const parsed = quoteSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.format() }, { status: 400 });
    }

    const token = genToken();
    const prisma = await getPrisma();
    if (prisma) {
      const saved = await prisma.quoteRequest.create({
        data: {
          ...parsed.data,
          clientName: parsed.data.company || null,
          clientEmail: parsed.data.email || null,
          accessToken: token,
          status: "PENDING",
          itemsJson: "[]",
          subtotal: 0, fee: 0, total: 0
        }
      });
      return NextResponse.json({ ok: true, id: saved.id, token, storage: "db" });
    }

    // fallback file
    const arr = fb_listQuotes();
    const rec = {
      id: "file-" + Date.now().toString(36),
      ...parsed.data,
      clientName: parsed.data.company || null,
      clientEmail: parsed.data.email || null,
      accessToken: token,
      status: "PENDING",
      currency: "THB",
      itemsJson: "[]",
      subtotal: 0, fee: 0, total: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    arr.push(rec);
    fb_saveQuotes(arr);
    return NextResponse.json({ ok: true, id: rec.id, token, storage: "file" });
  } catch (e) {
    console.error("[/api/quote] error:", e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
