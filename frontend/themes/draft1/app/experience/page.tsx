"use client";

import Link from "next/link";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";

export default function ExperiencePage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].experience;

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">{c.heading}</h1>
        <p className="text-[var(--text-muted)]">{c.intro}</p>
      </div>
      {c.items.map((item) => (
        <section key={item.org} className="space-y-2 rounded-2xl border border-[var(--line)] bg-white/70 p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">{item.meta}</p>
          <h2 className="text-2xl font-semibold">{item.org}</h2>
          <p>{item.role}</p>
          <p className="text-sm text-[var(--text-muted)]">{item.subtext}</p>
          <Link href={item.linkHref} className="inline-block pt-2 text-sm font-medium text-[var(--accent)] underline">
            {item.linkLabel}
          </Link>
        </section>
      ))}
    </main>
  );
}
