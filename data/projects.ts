export type Project = {
  id: string;
  title: string;
  year: number;
  category: "Blockchain" | "Dashboard" | "Web App" | "Landing" | "E-commerce";
  tags: string[];
  tech: string[];
  description: string;
  images: string[];
  url?: string;
  ratingSeed?: number; // base average for demo
};

export const projects: Project[] = [
  {
    id: "b-trust",
    title: "B-Trust — โปร่งใสการเงินด้วยบล็อกเชน",
    year: 2025,
    category: "Blockchain",
    tags: ["Blockchain","Transparency"],
    tech: ["Next.js","TypeScript","wagmi","viem","Firebase"],
    description:
      "ระบบโปร่งใสการเงินด้วยบล็อกเชนสำหรับโรงเรียน/องค์กร แสดงธุรกรรมและการอนุมัติแบบตรวจสอบได้แบบเรียลไทม์",
    images: ["/images/p1.svg"],
    url: "#",
    ratingSeed: 4.7
  },
  {
    id: "tns-finance",
    title: "TNS Finance — ระบบอัปโหลดสลิป/แดชบอร์ด",
    year: 2025,
    category: "Dashboard",
    tags: ["Dashboard","Finance"],
    tech: ["Next.js","Firebase","Firestore"],
    description:
      "แพลตฟอร์มติดตามการชำระค่าเทอม อัปโหลดสลิป และแดชบอร์ดสรุปสถานะการชำระเงินสำหรับแอดมิน/นักเรียน",
    images: ["/images/p2.svg"],
    url: "#",
    ratingSeed: 4.6
  },
  {
    id: "tns-song",
    title: "TNS Song — ระบบขอเพลงเช้า + Admin Panel",
    year: 2024,
    category: "Web App",
    tags: ["Music","Admin Panel"],
    tech: ["Next.js","Firebase","Tailwind"],
    description:
      "แอปขอเพลงประกาศตอนเช้า มีระบบหลังบ้านสำหรับจัดการเพลง ตรวจสอบความเหมาะสม และลำดับการเปิด",
    images: ["/images/p3.svg"],
    url: "#",
    ratingSeed: 4.5
  }
];
