"use client";

import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import ContactForm from "../../../draft3/app/contact/contact-form";

export default function ContactPage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].contact;

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">{c.headingLine1} {c.headingLine2}</h1>
        <p className="text-[var(--text-muted)]">{c.intro}</p>
      </div>
      <div className="rounded-2xl border border-[var(--line)] bg-white/70 p-6">
        <ContactForm />
      </div>
      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">{c.elsewhere}</h2>
        <div className="flex flex-wrap gap-4">
          <a href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--accent)] underline">
            GitHub {"\u2197\uFE0E"}
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--accent)] underline">
            {siteContent[lang].nav.resume} {"\u2197\uFE0E"}
          </a>
        </div>
      </section>
    </main>
  );
}
