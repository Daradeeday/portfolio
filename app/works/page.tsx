"use client";
import * as React from "react";
import useSWR from "swr";
import { Input } from "@/components/ui/input";
import Chip from "@/components/Chip";
import ProjectCard from "@/components/ProjectCard";
import { Dialog } from "@/components/ui/dialog";
import Carousel from "@/components/Carousel";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const categories = ["All", "Blockchain", "Dashboard", "Web App", "Landing", "E-commerce"] as const;
type Category = typeof categories[number];

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function WorksPage() {
  const [selectedCategory, setSelectedCategory] = React.useState<Category>("All");
  const [search, setSearch] = React.useState("");
  const [sortBy, setSortBy] = React.useState<"latest"|"rating"|"reviews">("latest");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<any | null>(null);
  const [chosenPkg, setChosenPkg] = React.useState<string | null>("Starter Landing");

  const { data, isLoading, mutate } = useSWR(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("q", search.trim());
    if (selectedCategory) params.set("category", selectedCategory);
    if (sortBy) params.set("sort", sortBy);
    return "/api/projects" + (params.toString() ? `?${params.toString()}` : "");
  }, fetcher);

  const openProject = (p: any) => { setActive(p); setOpen(true); };

  return (
    <div className="py-10 grid lg:grid-cols-[380px,1fr] gap-8">
      {/* Left sticky Hire section */}
      <aside className="lg:sticky lg:top-24 h-max">
        <div className="surface rounded-2xl p-6 space-y-6">
          <h2>Hire Day</h2>
          <div className="grid gap-3">
            {["Starter Landing","Business Website","Dashboard/Custom"].map((name) => (
              <button key={name} aria-pressed={chosenPkg === name}
                onClick={() => setChosenPkg(name)}
                className={`w-full text-left px-4 py-3 rounded-xl border ${chosenPkg===name?'bg-white/15 border-white/30':'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                <div className="flex items-center justify-between">
                  <span className="font-medium">{name}</span>
                  <span className="small text-[var(--text-3)]">
                    {name === "Starter Landing" ? "7,900 THB" : name === "Business Website" ? "19,900 THB" : "เริ่ม 25,000 THB"}
                  </span>
                </div>
                <p className="small mt-1 text-[var(--text-3)]">
                  {name === "Starter Landing" && "หน้าเดียว สวยระดับโปร ดัน SEO/Analytics พร้อมฟอร์ม"}
                  {name === "Business Website" && "หลายหน้า ข้อมูลบริษัท บล็อก/ติดต่อ รองรับขยาย"}
                  {name === "Dashboard/Custom" && "ระบบเฉพาะทาง ออกแบบฐานข้อมูล/หลังบ้าน"}
                </p>
              </button>
            ))}
          </div>

          <QuotationForm chosenPkg={chosenPkg} />
        </div>
      </aside>

      {/* Right projects grid */}
      <section>
        <div className="surface rounded-2xl p-4 md:p-5 mb-6">
          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="flex-1">
              <Input placeholder="ค้นหา (ชื่อ/เทคโนโลยี)..." value={search} onChange={e=>setSearch(e.target.value)} aria-label="Search projects"/>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end">
              {categories.map(c => (
                <Chip key={c} selected={selectedCategory===c} onClick={()=>setSelectedCategory(c)} aria-pressed={selectedCategory===c}>{c}</Chip>
              ))}
              <select aria-label="Sort by"
                className="rounded-xl bg-[var(--surface-2)] border border-white/10 px-3 py-2 text-sm"
                value={sortBy} onChange={e=>setSortBy(e.target.value as any)}>
                <option value="latest">ล่าสุด</option>
                <option value="rating">เรตติ้ง</option>
                <option value="reviews">คอมเมนต์</option>
              </select>
            </div>
          </div>
        </div>

        {isLoading && <div className="text-[var(--text-3)]">กำลังโหลด…</div>}
        {!isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.projects?.map((p: any) => (
              <ProjectCard key={p.id} project={p} onOpen={openProject}
                average={(p.avg || 0)} reviewsCount={p.reviewsCount || 0}
              />
            ))}
          </div>
        )}
      </section>

      <Dialog open={open} onOpenChange={setOpen} title={active?.title}>
        {active && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <Carousel images={active.images} alt={active.title} />
              <div className="flex flex-wrap gap-2 mt-3">
                {active.tech.map((t: string) => <span key={t} className="small bg-white/5 px-2 py-1 rounded">{t}</span>)}
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-[var(--text-2)]">{active.description}</p>
              <div className="flex gap-3">
                <Button asChild><a href={active.url || "#"} target="_blank" rel="noreferrer">เปิดงานจริง</a></Button>
                <Button asChild variant="ghost"><a href="/about">เกี่ยวกับ Day</a></Button>
              </div>
              <div className="mt-4">
                <h4 className="font-semibold mb-2">Reviews</h4>
                <div className="small text-[var(--text-4)] mb-2">รีวิวถูกเก็บในฐานข้อมูล (SQLite/Prisma)</div>
                <Reviews projectSlug={active.slug} />
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}

function QuotationForm({ chosenPkg }: { chosenPkg: string | null }) {
  const [company, setCompany] = React.useState("");
  const [email, setEmail] = React.useState(""); 
  const [budget, setBudget] = React.useState("");
  const [timeline, setTimeline] = React.useState(""); 
  const [details, setDetails] = React.useState(""); 
  const [sending, setSending] = React.useState(false);
  const [ok, setOk] = React.useState<boolean | null>(null);

  const submit = async () => {
    setSending(true);
    setOk(null);
    const payload = { package: chosenPkg || undefined, company, email, budget, timeline, details };
    const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSending(false);
    setOk(res.ok);
    if (res.ok) { const j = await res.json(); if (j?.id && j?.token) { window.location.href = `/quote/${j.id}?t=${j.token}`; return; } }
  };

  return (
    <div className="rounded-2xl border border-white/10 p-4 bg-[var(--surface-2)]">
      <h3 className="text-lg font-semibold mb-3">ขอใบเสนอราคา</h3>
      <div className="grid gap-3">
        <Label>ชื่อโปรเจกต์/บริษัท</Label>
        <input className="rounded-xl bg-[var(--surface-3)] px-3 py-2 border border-white/10"
          value={company} onChange={e=>setCompany(e.target.value)} />

        <Label>อีเมลติดต่อกลับ</Label>
        <input className="rounded-xl bg-[var(--surface-3)] px-3 py-2 border border-white/10" type="email"
          value={email} onChange={e=>setEmail(e.target.value)} />

        <Label>งบประมาณ</Label>
        <input className="rounded-xl bg-[var(--surface-3)] px-3 py-2 border border-white/10"
          value={budget} onChange={e=>setBudget(e.target.value)} />

        <Label>ไทม์ไลน์</Label>
        <input className="rounded-xl bg-[var(--surface-3)] px-3 py-2 border border-white/10"
          value={timeline} onChange={e=>setTimeline(e.target.value)} />

        <Label>รายละเอียด</Label>
        <Textarea value={details} onChange={e=>setDetails(e.target.value)} placeholder="ต้องการฟีเจอร์/ดีไซน์/ตัวอย่างเว็บไซต์..." />

        <div className="flex gap-3 mt-2">
          <Button onClick={submit} disabled={sending}>{sending ? "กำลังส่ง..." : "ขอใบเสนอราคา"}</Button>
          <Button variant="ghost" asChild>
            <a href={`mailto:ddayrenger@gmail.com?subject=${encodeURIComponent(`[Quotation Request] ${chosenPkg || ''} — ${company || 'Project'}`)}&body=${encodeURIComponent([
              `Package: ${chosenPkg || '-'}`,
              `Company/Project: ${company || '-'}`,
              `Email: ${email || '-'}`,
              `Budget: ${budget || '-'}`,
              `Timeline: ${timeline || '-'}`,
              `Details: ${details || '-'}`
            ].join('\n'))}`}>Fastwork</a>
          </Button>
        </div>
        {ok === true && <div className="small text-green-400">ส่งคำขอเรียบร้อย!</div>}
        {ok === false && <div className="small text-red-400">ส่งไม่สำเร็จ โปรดลองอีกครั้ง</div>}
      </div>
    </div>
  );
}

function Reviews({ projectSlug }: { projectSlug: string }) {
  const { data, isLoading, mutate } = useSWR(`/api/reviews?projectSlug=${encodeURIComponent(projectSlug)}`, fetcher);
  const [rating, setRating] = React.useState(5);
  const [text, setText] = React.useState("");

  const submit = async () => {
    if (!text.trim()) return;
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectSlug, rating, text })
    });
    if (res.ok) {
      setText(""); setRating(5); mutate();
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/10 p-4 bg-[var(--surface-2)]">
        <h4 className="font-semibold mb-2">ให้คะแนน & คอมเมนต์</h4>
        <div className="flex items-center gap-3">
          {/* Simple stars without external comp to keep self-contained */}
          <div className="inline-flex items-center gap-1">
            {[1,2,3,4,5].map(s => (
              <button key={s} onClick={() => setRating(s)} aria-label={`ให้ ${s} ดาว`}
                className={"p-1 rounded " + (s <= rating ? "text-yellow-400" : "text-[var(--text-4)]")}>★</button>
            ))}
          </div>
          <span className="small">{rating}/5</span>
        </div>
        <div className="mt-3">
          <textarea
            aria-label="comment text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="พิมพ์คอมเมนต์ของคุณ..."
            className="w-full rounded-xl bg-[var(--surface-3)] p-3 border border-white/10"
          />
        </div>
        <button onClick={submit} className="mt-3 px-4 py-2 rounded-xl btn-primary-bg text-white">ส่งคอมเมนต์</button>
      </div>

      {isLoading && <div className="text-[var(--text-3)]">กำลังโหลดรีวิว…</div>}
      {!isLoading && (
        <ul className="space-y-3">
          {data?.reviews?.map((r: any) => (
            <li key={r.id} className="rounded-xl border border-white/10 p-3 bg-[var(--surface-2)]">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1 text-yellow-400">{"★".repeat(r.rating)}<span className="text-[var(--text-4)]">{"★".repeat(5 - r.rating)}</span></div>
                <span className="small">{new Date(r.createdAt).toLocaleString()}</span>
              </div>
              <p className="mt-2 text-[var(--text-2)]">{r.text}</p>
            </li>
          ))}
          {(!data || data.reviews?.length === 0) && <li className="small text-[var(--text-4)]">ยังไม่มีคอมเมนต์</li>}
        </ul>
      )}
    </div>
  );
}
