import Image from "next/image";

export default function HeroArt() {
  return (
    <div aria-hidden="true" className="hero-art relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[2rem] bg-[#A9B7C6] sm:aspect-square">
      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#F7C8D3]" />
      <div className="absolute -bottom-16 -left-12 h-64 w-64 rounded-full bg-[#A8B58A]" />
      <div className="relative w-[72%] rotate-[-5deg] rounded-xl border-4 border-[#2D3A47] bg-[#FFF7E6] shadow-[12px_12px_0_#B46A72] transition-transform duration-300 hover:rotate-0">
        <div className="flex items-center gap-1 border-b-4 border-[#2D3A47] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#B46A72]" /><span className="h-2 w-2 rounded-full bg-[#A8B58A]" /><span className="h-2 w-2 rounded-full bg-[#A9B7C6]" />
          <span className="ml-auto h-2 w-1/3 rounded-full bg-[#A9B7C6]/70" />
        </div>
        <div className="space-y-3 p-5 sm:p-7">
          <div className="h-5 w-2/3 rounded-sm bg-[#2D3A47]" />
          <div className="h-2 w-full rounded-sm bg-[#A9B7C6]" />
          <div className="h-2 w-4/5 rounded-sm bg-[#A9B7C6]" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="aspect-square rounded-md bg-[#A8B58A]" /><div className="aspect-square rounded-md bg-[#F7C8D3]" /><div className="aspect-square rounded-md bg-[#A9B7C6]" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-[12%] right-[8%] flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#2D3A47] bg-[#FFF7E6] text-[#2D3A47] shadow-[4px_4px_0_#2D3A47] sm:h-12 sm:w-12"><Image src="/icons/pixel-cursor.svg" alt="" width={28} height={28} /></div>
    </div>
  );
}


