import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="py-10 grid lg:grid-cols-[380px,1fr] gap-8 items-start">
      <aside className="space-y-6">
        <div className="surface rounded-2xl p-6 text-center lift">
          <div className="mx-auto w-32 h-32 rounded-3xl bg-[var(--surface-2)] hero-fallback ring-2 ring-white/10" />
          <h2 className="mt-4">Dechdecho (Day) Suamkumpung</h2>
          <p className="muted mt-2">Web Developer / Frontend–Full‑stack</p>
          <p className="small mt-2">กำลังศึกษาอยู่ “เตรียมน้อมโคราช”</p>
          <div className="mt-4 flex justify-center gap-3">
            <Button asChild><a href="#" aria-label="Download CV (placeholder)">Download CV</a></Button>
            <Button asChild variant="ghost"><a href="mailto:ddayrenger@gmail.com">Email</a></Button>
          </div>
        </div>
      </aside>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="lift">
          <CardHeader><CardTitle>Experience</CardTitle></CardHeader>
          <CardContent className="space-y-3 small">
            <div>
              <div className="font-medium text-[var(--text-2)]">Freelancer — Web Developer</div>
              <div className="text-[var(--text-4)]">พัฒนาเว็บไซต์ให้ลูกค้าผ่านแพลตฟอร์มและงานส่วนตัว</div>
            </div>
            <div>
              <div className="font-medium text-[var(--text-2)]">Meetzed (ตัวอย่าง)</div>
              <div className="text-[var(--text-4)]">ร่วมพัฒนาฟีเจอร์ Frontend ด้วย React/Next.js</div>
            </div>
          </CardContent>
        </Card>

        <Card className="lift">
          <CardHeader><CardTitle>Skills / Stack</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {["React","Next.js","TypeScript","Firebase","Node.js","Tailwind","shadcn/ui","Figma"].map(s => <Badge key={s}>{s}</Badge>)}
          </CardContent>
        </Card>

        <Card className="lift">
          <CardHeader><CardTitle>Editing Tools</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {["VS Code","Figma","Photoshop"].map(s => <Badge key={s}>{s}</Badge>)}
          </CardContent>
        </Card>

        <Card className="lift">
          <CardHeader><CardTitle>Languages</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {["Thai","English"].map(s => <Badge key={s}>{s}</Badge>)}
          </CardContent>
        </Card>

        <Card className="lift">
          <CardHeader><CardTitle>Education</CardTitle></CardHeader>
          <CardContent className="small">
            เตรียมน้อมโคราช (Nakhon Ratchasima Demonstration School)
          </CardContent>
        </Card>

        <Card className="lift">
          <CardHeader><CardTitle>Social / Portfolio</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button variant="ghost" asChild><a href="#" aria-label="Fastwork link placeholder">Fastwork</a></Button>
            <Button variant="ghost" asChild><a href="#" aria-label="GitHub link placeholder">GitHub</a></Button>
            <Button variant="ghost" asChild><a href="#" aria-label="Behance link placeholder">Behance/Dribbble</a></Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
