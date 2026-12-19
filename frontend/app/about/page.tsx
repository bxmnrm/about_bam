import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 p-6">
      <h1 className="text-4xl font-bold">เกี่ยวกับฉัน</h1>
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">ฉันเป็นใคร</h2>
        <p>เพิ่มชื่อ บทบาทหรือตำแหน่งที่สนใจ และสิ่งที่คุณชอบทำใน 2–3 ประโยค</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">แนวทางการทำงาน</h2>
        <p>เล่าว่าคุณรับมือกับโจทย์ใหม่ ทำงานร่วมกับผู้อื่น และตรวจคุณภาพงานอย่างไร</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">สิ่งที่กำลังพัฒนา</h2>
        <p>เพิ่มเรื่องที่กำลังเรียนรู้หรือเป้าหมายการทำงานที่เกี่ยวข้องกับตำแหน่งที่สมัคร</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">การศึกษา</h2>
        <p>เพิ่มสถาบัน วุฒิ สาขา และปีที่สำเร็จ รวมถึงหลักสูตรหรือใบรับรองที่เกี่ยวข้อง</p>
      </section>      <nav aria-label="ดูข้อมูลเพิ่มเติม" className="flex flex-wrap gap-4">
        <Link href="/projects" className="underline">ดูผลงาน</Link>
        <Link href="/skills" className="underline">ดูทักษะ</Link>
      </nav>
    </main>
  );
}

