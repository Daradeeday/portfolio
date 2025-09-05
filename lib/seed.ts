export async function ensureSeeded(prisma: any) {
  if (!prisma) return;
  const count = await prisma.project.count();
  if (count > 0) return;

  await prisma.project.createMany({
    data: [
      {
        slug: "b-trust",
        title: "B-Trust — โปร่งใสการเงินด้วยบล็อกเชน",
        year: 2025,
        category: "Blockchain",
        tagsJson: JSON.stringify(["Blockchain","Transparency"]),
        techJson: JSON.stringify(["Next.js","TypeScript","wagmi","viem","Firebase"]),
        description: "ระบบโปร่งใสการเงินด้วยบล็อกเชนสำหรับโรงเรียน/องค์กร แสดงธุรกรรมและการอนุมัติแบบตรวจสอบได้แบบเรียลไทม์",
        imagesJson: JSON.stringify(["/images/p1.svg"]),
        url: "#"
      },
      {
        slug: "tns-finance",
        title: "TNS Finance — ระบบอัปโหลดสลิป/แดชบอร์ด",
        year: 2025,
        category: "Dashboard",
        tagsJson: JSON.stringify(["Dashboard","Finance"]),
        techJson: JSON.stringify(["Next.js","Firebase","Firestore"]),
        description: "แพลตฟอร์มติดตามการชำระค่าเทอม อัปโหลดสลิป และแดชบอร์ดสรุปสถานะการชำระเงินสำหรับแอดมิน/นักเรียน",
        imagesJson: JSON.stringify(["/images/p2.svg"]),
        url: "#"
      },
      {
        slug: "tns-song",
        title: "TNS Song — ระบบขอเพลงเช้า + Admin Panel",
        year: 2024,
        category: "Web App",
        tagsJson: JSON.stringify(["Music","Admin Panel"]),
        techJson: JSON.stringify(["Next.js","Firebase","Tailwind"]),
        description: "แอปขอเพลงประกาศตอนเช้า มีระบบหลังบ้านสำหรับจัดการเพลง ตรวจสอบความเหมาะสม และลำดับการเปิด",
        imagesJson: JSON.stringify(["/images/p3.svg"]),
        url: "#"
      }
    ]
  });
}
