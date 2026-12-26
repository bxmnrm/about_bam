"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "./language-provider";
import { siteContent } from "../lib/content";
import styles from "./profile-avatar.module.css";

const PROFILE_SRC = "/profile/me-cutout.png";

export default function ProfileAvatar() {
  const { lang } = useLanguage();
  const c = siteContent[lang];
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`${styles.root} ${open ? styles.open : ""}`}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={lang === "th" ? "เปิดการ์ดโปรไฟล์ Narumon" : "Open Narumon profile card"}
        title={lang === "th" ? "ดูโปรไฟล์" : "View profile"}
      >
        <span className={styles.avatarWrap}>
          <img className={styles.avatarImg} src={PROFILE_SRC} alt={c.home.heroName} />
        </span>
        <svg
          className={styles.chevron}
          width="14"
          height="14"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.5 4.5L6 8L9.5 4.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        className={styles.card}
        role="dialog"
        aria-label={lang === "th" ? "โปรไฟล์" : "Profile"}
        aria-hidden={!open}
      >
        <div className={styles.photoWrap}>
          <img className={styles.photo} src={PROFILE_SRC} alt={c.home.heroName} />
        </div>
        <div className={styles.meta}>
          <p className={styles.name}>{c.home.heroName}</p>
          <p className={styles.role}>
            {lang === "th" ? "Web Dev · BA · QA" : "Web Dev · BA · QA"}
          </p>
        </div>
        <div className={styles.links}>
          <a
            className={styles.link}
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            {c.nav.resume} {"\u2197\uFE0E"}
          </a>
          <a
            className={styles.link}
            href="https://github.com/bxmnrm"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            GitHub {"\u2197\uFE0E"}
          </a>
          <Link
            className={styles.linkPrimary}
            href="/contact"
            onClick={() => setOpen(false)}
          >
            {c.nav.contact}
          </Link>
        </div>
      </div>
    </div>
  );
}
