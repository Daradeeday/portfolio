export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/dbSafe";
import { requireToken } from "../../common";
import { fb_listQuotes, fb_listMessages, fb_saveMessages, fb_uploadPath } from "@/lib/quote-fallback";
import fs from "fs";
import path from "path";

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const url = new URL(request.url);
    const token = requireToken(url);
    const id = params.id;
    const form = await request.formData();
    const role = String(form.get("role") || "client");
    const text = (form.get("text") ?? "") as string | null;
    const file = form.get("file") as File | null;

    const prisma = await getPrisma();
    if (prisma) {
      const q = await prisma.quoteRequest.findUnique({ where: { id } });
      if (!q || q.accessToken !== token) return NextResponse.json({ error: "Not found" }, { status: 404 });

      let fileName: string | undefined;
      let filePath: string | undefined;
      if (file) {
        const bytes = Buffer.from(await file.arrayBuffer());
        fileName = `${Date.now()}-${file.name}`;
        const uploadPath = path.join(process.cwd(), ".data", "uploads", fileName);
        fs.mkdirSync(path.dirname(uploadPath), { recursive: true });
        fs.writeFileSync(uploadPath, bytes);
        filePath = `/uploads/${fileName}`;
      }

      const rec = await prisma.quoteMessage.create({
        data: { quoteId: id, role, text: text || undefined, fileName, filePath }
      });
      return NextResponse.json({ message: rec });
    }

    // fallback file mode
    const quotes = fb_listQuotes();
    const q = quotes.find((x: any) => x.id === id && x.accessToken === token);
    if (!q) return NextResponse.json({ error: "Not found" }, { status: 404 });

    let fileName: string | undefined;
    let filePath: string | undefined;
    if (file) {
      const bytes = Buffer.from(await file.arrayBuffer());
      fileName = `${Date.now()}-${file.name}`;
      const uploadPath = fb_uploadPath(fileName);
      fs.writeFileSync(uploadPath, bytes);
      filePath = `/uploads/${fileName}`;
    }

    const msgs = fb_listMessages();
    const rec = { id: `file-${Date.now().toString(36)}`, quoteId: id, role, text: text || undefined, fileName, filePath, createdAt: new Date().toISOString() };
    msgs.push(rec);
    fb_saveMessages(msgs);
    return NextResponse.json({ message: rec, storage: "file" });
  } catch (e) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
