export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/dbSafe";
import { requireToken } from "../common";
import { fb_listQuotes, fb_listMessages } from "@/lib/quote-fallback";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const url = new URL(request.url);
    const token = requireToken(url);
    const id = params.id;

    const prisma = await getPrisma();
    if (prisma) {
      const q = await prisma.quoteRequest.findUnique({ where: { id } });
      if (!q || q.accessToken !== token) return NextResponse.json({ error: "Not found" }, { status: 404 });
      const msgs = await prisma.quoteMessage.findMany({ where: { quoteId: id }, orderBy: { createdAt: "asc" } });
      return NextResponse.json({ quote: q, messages: msgs });
    }

    const quotes = fb_listQuotes();
    const q = quotes.find((x: any) => x.id === id && x.accessToken === token);
    if (!q) return NextResponse.json({ error: "Not found" }, { status: 404 });
    const msgs = fb_listMessages().filter((m: any) => m.quoteId === id).sort((a: any,b: any)=>new Date(a.createdAt)-new Date(b.createdAt));
    return NextResponse.json({ quote: q, messages: msgs, storage: "file" });
  } catch (e) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
