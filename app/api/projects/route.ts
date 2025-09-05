export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { ensureSeeded } from "@/lib/seed";
import { getPrisma } from "@/lib/dbSafe";

const fallbackProjects = [
  {
    id: "fallback-b-trust",
    slug: "b-trust",
    title: "B-Trust — โปร่งใสการเงินด้วยบล็อกเชน",
    year: 2025,
    category: "Blockchain",
    tags: ["Blockchain","Transparency"],
    tech: ["Next.js","TypeScript","wagmi","viem","Firebase"],
    description: "ระบบโปร่งใสการเงินด้วยบล็อกเชนสำหรับโรงเรียน/องค์กร แสดงธุรกรรมและการอนุมัติแบบตรวจสอบได้แบบเรียลไทม์",
    images: ["/images/p1.svg"],
    url: "#",
    reviews: []
  },
  {
    id: "fallback-tns-finance",
    slug: "tns-finance",
    title: "TNS Finance — ระบบอัปโหลดสลิป/แดชบอร์ด",
    year: 2025,
    category: "Dashboard",
    tags: ["Dashboard","Finance"],
    tech: ["Next.js","Firebase","Firestore"],
    description: "แพลตฟอร์มติดตามการชำระค่าเทอม อัปโหลดสลิป และแดชบอร์ดสรุปสถานะการชำระเงินสำหรับแอดมิน/นักเรียน",
    images: ["/images/p2.svg"],
    url: "#",
    reviews: []
  },
  {
    id: "fallback-tns-song",
    slug: "tns-song",
    title: "TNS Song — ระบบขอเพลงเช้า + Admin Panel",
    year: 2024,
    category: "Web App",
    tags: ["Music","Admin Panel"],
    tech: ["Next.js","Firebase","Tailwind"],
    description: "แอปขอเพลงประกาศตอนเช้า มีระบบหลังบ้านสำหรับจัดการเพลง ตรวจสอบความเหมาะสม และลำดับการเปิด",
    images: ["/images/p3.svg"],
    url: "#",
    reviews: []
  }
];

function safeParseArray(s: any): string[] {
  try {
    const v = typeof s === "string" ? JSON.parse(s) : s;
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").toLowerCase();
  const category = searchParams.get("category");
  const sort = searchParams.get("sort") || "latest"; // latest | rating | reviews

  try {
    const prisma = await getPrisma();
    if (!prisma) {
      const filtered = fallbackProjects.filter((p) => {
        const byCat = !category || category === "All" || p.category === category;
        const bySearch = !q || p.title.toLowerCase().includes(q) || p.tech.join(" ").toLowerCase().includes(q);
        return byCat && bySearch;
      });
      const withAgg = filtered.map((p) => ({ ...p, avg: 0, reviewsCount: 0 }));
      withAgg.sort((a,b) => (sort === "latest" ? b.year - a.year : 0));
      return NextResponse.json({ projects: withAgg, fallback: true });
    }

    await ensureSeeded(prisma);
    const rows = await prisma.project.findMany({ include: { reviews: true } });

    const projects = rows.map((p) => ({
      ...p,
      tags: safeParseArray((p as any).tagsJson),
      tech: safeParseArray((p as any).techJson),
      images: safeParseArray((p as any).imagesJson),
    }));

    const filtered = projects.filter((p: any) => {
      const byCat = !category || category === "All" || p.category === category;
      const bySearch = !q || p.title.toLowerCase().includes(q) ||
        (p.tech.join(" ").toLowerCase().includes(q));
      return byCat && bySearch;
    });

    const withAgg = filtered.map((p: any) => {
      const reviews = p.reviews || [];
      const count = reviews.length;
      const avg = count ? reviews.reduce((a: number, b: any) => a + (b.rating ?? 0), 0) / count : 0;
      return { ...p, avg, reviewsCount: count };
    });

    withAgg.sort((a: any,b: any) => {
      if (sort === "latest") return b.year - a.year;
      if (sort === "rating") return (b.avg || 0) - (a.avg || 0);
      if (sort === "reviews") return (b.reviewsCount || 0) - (a.reviewsCount || 0);
      return 0;
    });

    return NextResponse.json({ projects: withAgg });
  } catch (e) {
    console.error("[/api/projects] error:", e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
