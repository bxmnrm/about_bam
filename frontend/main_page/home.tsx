import Link from "next/link";
import Tags from "../components/tags";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-20">
      <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <Tags items={["PORTFOLIO · OPEN TO OPPORTUNITIES"]} label="สถานะ" size="small" className="mb-6" />
          <h1 className="max-w-3xl text-[clamp(2.5rem,8vw,4.5rem)] font-semibold leading-[1.12] tracking-tight text-[#2D3A47] ">สวัสดี ฉันชื่อ<br /><span className="text-[#B46A72]">Narumon</span></h1>
          <Tags items={["Frontend", "UX/UI", "Full Stack"]} label="สายงานที่สนใจ" className="mt-6" />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/projects" className="rounded-full bg-[#2D3A47] px-7 py-3 text-center font-medium text-[#FFF7E6] transition hover:bg-[#B46A72]">ดูผลงาน <span aria-hidden="true">↗</span></Link>
            <Link href="/about" className="rounded-full border border-[#2D3A47] px-7 py-3 text-center font-medium transition hover:bg-[#A9B7C6]">รู้จักฉัน</Link>
          </div>
        </div>
        <div aria-hidden="true" className="relative flex aspect-[4/3] items-center sm:aspect-square justify-center overflow-hidden rounded-[2rem] bg-[#A9B7C6]">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#F7C8D3]" />
          <div className="absolute -bottom-16 -left-12 h-64 w-64 rounded-full bg-[#A8B58A]" />
          <div className="relative flex h-3/5 w-3/5 items-center justify-center rounded-[2rem] border border-[#FFF7E6]/70 bg-[#FFF7E6]/40 text-center text-7xl text-[#2D3A47] shadow-xl backdrop-blur-sm">✳</div>
        </div>
      </section>
      <section className="mt-16 grid gap-8 sm:mt-28 sm:gap-6 border-t border-[#2D3A47]/20 pt-8 md:grid-cols-3">
        <div><p className="text-sm font-semibold uppercase tracking-widest text-[#B46A72]">01 / About</p><h2 className="mt-3 text-2xl font-semibold">ตัวตนและวิธีทำงาน</h2><p className="mt-2 text-[#58636B]">รู้จักแนวคิดและสิ่งที่กำลังเรียนรู้</p><Link href="/about" className="mt-4 inline-block underline underline-offset-4">อ่านเพิ่มเติม</Link></div>
        <div><p className="text-sm font-semibold uppercase tracking-widest text-[#B46A72]">02 / Skills</p><h2 className="mt-3 text-2xl font-semibold">ทักษะที่ใช้จริง</h2><p className="mt-2 text-[#58636B]">เครื่องมือและความสามารถที่ใช้ในการทำงาน</p><Link href="/skills" className="mt-4 inline-block underline underline-offset-4">ดูทักษะ</Link></div>
        <div><p className="text-sm font-semibold uppercase tracking-widest text-[#B46A72]">03 / Projects</p><h2 className="mt-3 text-2xl font-semibold">ผลงานที่เลือกมา</h2><p className="mt-2 text-[#58636B]">โจทย์ วิธีคิด และผลลัพธ์ของแต่ละโปรเจกต์</p><Link href="/projects" className="mt-4 inline-block underline underline-offset-4">ดูโปรเจกต์</Link></div>
      </section>
    </main>
  );
}







