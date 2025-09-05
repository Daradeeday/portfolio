"use client";
import * as React from "react";
import useSWR from "swr";
import { useSearchParams } from "next/navigation";

const fetcher = (url: string) => fetch(url).then(r=>r.json());

export default function QuoteRoom({ params }: { params: { id: string } }) {
  const sp = useSearchParams();
  const token = sp.get("t") || "";
  const id = params.id;
  const { data, mutate } = useSWR(token ? `/api/quote/${id}?t=${encodeURIComponent(token)}` : null, fetcher);
  const [text, setText] = React.useState("");

  async function sendMessage(f?: File) {
    const form = new FormData();
    form.set("role","client");
    if (text.trim()) form.set("text", text.trim());
    if (f) form.set("file", f);
    const res = await fetch(`/api/quote/${id}/message?t=${encodeURIComponent(token)}`, { method: "POST", body: form });
    if (res.ok) { setText(""); mutate(); }
  }

  async function accept() {
    await fetch(`/api/quote/${id}/status?t=${encodeURIComponent(token)}`, { method: "POST", headers: { "Content-Type": "application/json"}, body: JSON.stringify({ status: "ACCEPTED" }) });
    mutate();
  }
  async function reject() {
    await fetch(`/api/quote/${id}/status?t=${encodeURIComponent(token)}`, { method: "POST", headers: { "Content-Type": "application/json"}, body: JSON.stringify({ status: "REJECTED" }) });
    mutate();
  }

  if (!token) return <div className="p-6 text-[var(--text-3)]">Missing access token</div>;
  if (!data) return <div className="p-6 text-[var(--text-3)]">Loading…</div>;
  if (data.error) return <div className="p-6 text-red-400">Not found</div>;

  const q = data.quote;
  const msgs = data.messages || [];
  let items: any[] = [];
  try { items = JSON.parse(q.itemsJson || "[]"); } catch {}

  return (
    <div className="container max-w-5xl py-8 grid lg:grid-cols-[1fr,340px] gap-6">
      <div className="surface rounded-2xl p-4">
        <h1 className="text-xl font-semibold mb-2">Quote Room</h1>
        <div className="text-sm text-[var(--text-3)] mb-4">Status: {q.status}</div>
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
          {msgs.map((m: any) => (
            <div key={m.id} className={"rounded-xl p-3 " + (m.role === "day" ? "bg-white/10" : "bg-white/5")}>
              <div className="text-xs text-[var(--text-4)] mb-1">{m.role} • {new Date(m.createdAt).toLocaleString()}</div>
              {m.text && <p className="text-[var(--text-2)]">{m.text}</p>}
              {m.filePath && <a className="underline text-[var(--text-1)]" href={m.filePath} target="_blank">ไฟล์แนบ: {m.fileName}</a>}
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input value={text} onChange={e=>setText(e.target.value)} placeholder="พิมพ์ข้อความ..." className="flex-1 rounded-xl bg-[var(--surface-3)] px-3 py-2 border border-white/10" />
          <button onClick={()=>sendMessage()} className="px-4 py-2 rounded-xl btn-primary-bg text-white">ส่ง</button>
          <input type="file" onChange={e=> e.target.files && sendMessage(e.target.files[0])} className="text-sm" />
        </div>
      </div>

      <aside className="surface rounded-2xl p-4 h-max">
        <h2 className="font-semibold mb-2">ใบเสนอราคา</h2>
        <div className="text-sm text-[var(--text-3)] mb-3">{q.company || q.clientName || "Project"}</div>
        <ul className="space-y-2">
          {items.map((it: any, i: number) => (
            <li key={i} className="flex justify-between">
              <span className="text-[var(--text-2)]">{it.label} × {it.qty} {it.unit || ""}</span>
              <span className="text-[var(--text-1)]">{it.price?.toLocaleString?.() ?? it.price}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-white/10 my-3"></div>
        <div className="flex justify-between text-sm"><span>Subtotal</span><span>{q.subtotal.toLocaleString()}</span></div>
        <div className="flex justify-between text-sm"><span>Fee</span><span>{q.fee.toLocaleString()}</span></div>
        <div className="flex justify-between font-semibold mt-1"><span>Total</span><span>{q.total.toLocaleString()} {q.currency}</span></div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button onClick={accept} className="px-4 py-2 rounded-xl bg-green-600/80 hover:bg-green-600 text-white">ยอมรับ</button>
          <button onClick={reject} className="px-4 py-2 rounded-xl bg-red-600/80 hover:bg-red-600 text-white">ปฏิเสธ</button>
        </div>
      </aside>
    </div>
  );
}
