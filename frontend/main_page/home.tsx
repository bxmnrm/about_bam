import Link from "next/link";
import Image from "next/image";
import Tags from "../components/tags";
import HeroArt from "../components/hero-art";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-20">
      <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="hero-copy">
          <Tags items={["PORTFOLIO · OPEN TO OPPORTUNITIES"]} label="สถานะ" size="small" className="mb-6" />
          <h1 className="max-w-3xl text-[clamp(2.5rem,8vw,4.5rem)] font-semibold leading-[1.12] tracking-tight text-[#2D3A47] ">สวัสดี ฉันชื่อ<br /><span className="text-[#B46A72]">Narumon</span></h1>
          <Tags items={["Frontend", "UX/UI", "Full Stack"]} label="สายงานที่สนใจ" className="mt-6" />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/projects" className="rounded-full bg-[#2D3A47] px-7 py-3 text-center font-medium text-[#FFF7E6] transition hover:bg-[#B46A72]"><span className="inline-flex items-center gap-2">ดูผลงาน <Image src="/icons/pixel-cursor.svg" alt="" width={20} height={20} /></span></Link>
            <Link href="/about" className="rounded-full border border-[#2D3A47] px-7 py-3 text-center font-medium transition hover:bg-[#A9B7C6]">รู้จักฉัน</Link>
          </div>
        </div>
        <HeroArt />
      </section>
      <section className="home-sections mt-16 grid gap-8 sm:mt-28 sm:gap-6 border-t border-[#2D3A47]/20 pt-8 md:grid-cols-3">
        <div><p className="text-sm font-semibold uppercase tracking-widest text-[#B46A72]">01 / About</p><h2 className="mt-3 text-2xl font-semibold">ตัวตนและวิธีทำงาน</h2><p className="mt-2 text-[#58636B]">รู้จักแนวคิดและสิ่งที่กำลังเรียนรู้</p><Link href="/about" className="mt-4 inline-block underline underline-offset-4">อ่านเพิ่มเติม</Link></div>
        <div><p className="text-sm font-semibold uppercase tracking-widest text-[#B46A72]">02 / Skills</p><h2 className="mt-3 text-2xl font-semibold">ทักษะที่ใช้จริง</h2><p className="mt-2 text-[#58636B]">เครื่องมือและความสามารถที่ใช้ในการทำงาน</p><Link href="/skills" className="mt-4 inline-block underline underline-offset-4">ดูทักษะ</Link></div>
        <div><p className="text-sm font-semibold uppercase tracking-widest text-[#B46A72]">03 / Projects</p><h2 className="mt-3 text-2xl font-semibold">ผลงานที่เลือกมา</h2><p className="mt-2 text-[#58636B]">โจทย์ วิธีคิด และผลลัพธ์ของแต่ละโปรเจกต์</p><Link href="/projects" className="mt-4 inline-block underline underline-offset-4">ดูโปรเจกต์</Link></div>
      </section>
    </main>
  );
}










