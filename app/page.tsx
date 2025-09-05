"use client";
import { Button } from "@/components/ui/button";
import Hero3D from "@/components/Hero3D";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="py-12 lg:py-16">
      <section className="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-sm uppercase tracking-widest text-[var(--text-4)]">Web Developer / Frontend – Full‑stack</p>
            <h1 className="mt-3">Dechdecho (Day) Suamkumpung</h1>
            <p className="lead mt-4">
              นักพัฒนาเว็บถนัด Next.js + TypeScript (Frontend/Full‑stack). กำลังศึกษาอยู่ “เตรียมน้อมโคราช” — รับงานผ่าน Fastwork และอีเมล <a className="underline hover:no-underline" href="mailto:ddayrenger@gmail.com">ddayrenger@gmail.com</a>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild><Link href="/works">ดูผลงาน/จ้างงาน</Link></Button>
              <Button asChild variant="ghost"><Link href="/about">เกี่ยวกับ Day</Link></Button>
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Hero3D />
        </motion.div>
      </section>

      <section className="mt-16 lg:mt-24">
        <div className="mb-6">
          <h2>Services</h2>
          <p className="muted mt-2">Landing Page • Business Website • Dashboard/Custom</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCard title="Landing Page" desc="หน้าโปรโมตธุรกิจ/กิจกรรม โดดเด่น SEO ดี โหลดไว" />
          <ServiceCard title="Business Website" desc="เว็บบริษัทสมัยใหม่ รองรับหลายภาษา ฟอร์มติดต่อ/บล็อก" />
          <ServiceCard title="Dashboard/Custom" desc="ระบบหลังบ้าน/เว็บแอปเฉพาะทาง พร้อมออกแบบฐานข้อมูล" />
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="surface rounded-2xl p-6 lift">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="muted mt-2">{desc}</p>
      <div className="mt-4 h-1 rounded-full btn-primary-bg" />
    </div>
  );
}
