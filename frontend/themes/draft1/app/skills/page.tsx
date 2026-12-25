"use client";

import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";

export default function SkillsPage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].skills;

  return (
    <main className="mx-auto max-w-4xl space-y-8 p-6">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">{c.heading}</h1>
        <p className="text-[var(--text-muted)]">{c.intro}</p>
      </div>
      {c.sections.map((section) => (
        <section key={section.id} className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">{section.label}</h2>
            <p className="text-sm text-[var(--text-muted)]">{section.intro}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {section.items.map((item) => (
              <div key={item.title} className="rounded-2xl border border-[var(--line)] bg-white/70 p-4">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
