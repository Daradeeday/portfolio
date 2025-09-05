"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const email = "ddayrenger@gmail.com";

  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(()=>setCopied(false), 1500); } catch {}
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Placeholder POST
    await fetch("/api/send", { method: "POST" });
    alert("ส่งข้อความเรียบร้อย (placeholder)");
  };

  return (
    <div className="py-10 grid lg:grid-cols-2 gap-8">
      <section className="surface rounded-2xl p-6 space-y-4">
        <h2>Contact</h2>
        <p className="muted">ส่งอีเมลถึง Day หรือติดต่อเพื่อจ้างงาน</p>
        <div className="flex items-center gap-3">
          <span className="font-mono">{email}</span>
          <Button variant="ghost" onClick={copy} aria-label="Copy email">{copied ? "Copied" : "Copy"}</Button>
          <Button asChild><a href={`mailto:${email}`}>จ้างงานเลย</a></Button>
        </div>
        <div className="rounded-2xl overflow-hidden hero-fallback h-48 surface" aria-hidden="true" />
      </section>

      <section className="surface rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-3">ส่งข้อความหา Day</h3>
        <form onSubmit={submit} className="grid gap-3">
          <input required placeholder="ชื่อ" className="rounded-xl bg-[var(--surface-3)] px-3 py-2 border border-white/10" />
          <input required type="email" placeholder="อีเมล" className="rounded-xl bg-[var(--surface-3)] px-3 py-2 border border-white/10" />
          <textarea required placeholder="ข้อความ" className="min-h-[120px] rounded-xl bg-[var(--surface-3)] px-3 py-2 border border-white/10" />
          <Button type="submit">ส่งข้อความ</Button>
        </form>
        <div className="mt-4 flex gap-3">
          <Button variant="ghost" asChild><a href="#" aria-label="Fastwork placeholder">Fastwork</a></Button>
          <Button variant="ghost" asChild><a href="#" aria-label="GitHub placeholder">GitHub</a></Button>
        </div>
      </section>
    </div>
  );
}
