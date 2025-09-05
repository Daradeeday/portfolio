export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/dbSafe";
import { requireToken } from "../../common";
import { fb_listQuotes, fb_saveQuotes } from "@/lib/quote-fallback";

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const url = new URL(request.url);
    const token = requireToken(url);
    const id = params.id;
    const body = await request.json().catch(()=>null) as any;
    if (!body) return NextResponse.json({ error: "Bad request" }, { status: 400 });

    const { currency = "THB", items = [], subtotal = 0, fee = 0, total = 0 } = body;

    const prisma = await getPrisma();
    if (prisma) {
      const q = await prisma.quoteRequest.findUnique({ where: { id } });
      if (!q || q.accessToken !== token) return NextResponse.json({ error: "Not found" }, { status: 404 });

      const rec = await prisma.quoteRequest.update({
        where: { id },
        data: { currency, itemsJson: JSON.stringify(items), subtotal, fee, total, status: "QUOTED" }
      });
      return NextResponse.json({ quote: rec });
    }

    // fallback file mode
    const quotes = fb_listQuotes();
    const idx = quotes.findIndex((x: any) => x.id === id && x.accessToken === token);
    if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
    quotes[idx] = { ...quotes[idx], currency, itemsJson: JSON.stringify(items), subtotal, fee, total, status: "QUOTED", updatedAt: new Date().toISOString() };
    fb_saveQuotes(quotes);
    return NextResponse.json({ quote: quotes[idx], storage: "file" });
  } catch (e) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
