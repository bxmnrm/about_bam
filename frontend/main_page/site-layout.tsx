import Link from "next/link";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <header className="mx-auto flex max-w-6xl flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between border-b border-[#2D3A47]/15 px-6 py-6">
        <Link href="/" className="text-xl font-bold tracking-tight">NARUMON<span className="text-[#B46A72]">.</span></Link>
        <nav aria-label="เมนูหลัก" className="flex w-full gap-1 overflow-x-auto pb-1 text-sm font-medium sm:w-auto sm:flex-wrap sm:gap-1 sm:overflow-visible sm:pb-0">
          <Link href="/" className="shrink-0 rounded-full px-3 py-2 hover:bg-[#A9B7C6]/40 hover:text-[#B46A72]">Home</Link>
          <Link href="/about" className="shrink-0 rounded-full px-3 py-2 hover:bg-[#A9B7C6]/40 hover:text-[#B46A72]">About</Link>
          <Link href="/skills" className="shrink-0 rounded-full px-3 py-2 hover:bg-[#A9B7C6]/40 hover:text-[#B46A72]">Skills</Link>
          <Link href="/projects" className="shrink-0 rounded-full px-3 py-2 hover:bg-[#A9B7C6]/40 hover:text-[#B46A72]">Projects</Link>
          <Link href="/experience" className="shrink-0 rounded-full px-3 py-2 hover:bg-[#A9B7C6]/40 hover:text-[#B46A72]">Experience</Link>
          <Link href="/contact" className="shrink-0 rounded-full px-3 py-2 hover:bg-[#A9B7C6]/40 hover:text-[#B46A72]">Contact</Link>
        </nav>
      </header>
      {children}
      <footer className="mx-auto max-w-6xl px-6 py-6 text-xs text-[#58636B]">
        <a href="https://streamlinehq.com" className="underline underline-offset-4">Free icons from Streamline</a>
      </footer>
    </>
  );
}




