"use client";

import Link from "next/link";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";

export default function AboutPage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].about;

  return (
    <main className="mx-auto max-w-4xl space-y-8 p-6">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold">{c.heading}</h1>
        <p className="text-[var(--text-muted)]">{c.intro}</p>
      </div>
      <section className="space-y-2 rounded-2xl border border-[var(--line)] bg-white/70 p-6">
        <h2 className="text-2xl font-semibold">{c.cards.background.title}</h2>
        <p className="text-[var(--text-muted)]">{c.cards.background.body}</p>
      </section>
      <section className="space-y-2 rounded-2xl border border-[var(--line)] bg-white/70 p-6">
        <h2 className="text-2xl font-semibold">{c.cards.education.title}</h2>
        <p>{c.cards.education.body}</p>
        <p className="text-sm text-[var(--text-muted)]">{c.cards.education.subtext}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/projects/production-line-management" className="inline-block text-sm font-medium text-[var(--accent)] underline">
            {c.cards.education.link} {"\u2197\uFE0E"}
          </Link>
          <a
            href="/graduation-certificate.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium text-[var(--accent)] underline"
          >
            {c.cards.education.certificateLink} {"\u2197\uFE0E"}
          </a>
        </div>
      </section>
      <section className="space-y-2 rounded-2xl border border-[var(--line)] bg-white/70 p-6">
        <h2 className="text-2xl font-semibold">{c.cards.process.title}</h2>
        <p className="text-[var(--text-muted)]">{c.cards.process.body}</p>
      </section>
      <section className="space-y-2 rounded-2xl border border-[var(--line)] bg-white/70 p-6">
        <h2 className="text-2xl font-semibold">{c.cards.goal.title}</h2>
        <p className="text-[var(--text-muted)]">{c.cards.goal.body}</p>
        <Link href="/contact" className="inline-block text-sm font-medium text-[var(--accent)] underline">
          {c.cards.goal.link} {"\u2197\uFE0E"}
        </Link>
      </section>
      <nav aria-label="More" className="flex flex-wrap gap-4">
        <Link href="/projects" className="underline">{c.moreProjects}</Link>
        <Link href="/skills" className="underline">{c.moreSkills}</Link>
      </nav>
    </main>
  );
}
