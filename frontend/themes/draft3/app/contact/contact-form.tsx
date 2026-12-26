"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import styles from "./contact.module.css";

type Status = "idle" | "sending" | "sent" | "error";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
      theme?: "light" | "dark" | "auto";
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";

export default function ContactForm() {
  const { lang } = useLanguage();
  const f = siteContent[lang].contact.form;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileContainerRef.current) return;

    let cancelled = false;
    const container = turnstileContainerRef.current;

    const renderWidget = () => {
      if (cancelled || !window.turnstile || turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(container, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "auto",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      let script = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = TURNSTILE_SCRIPT_ID;
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.referrerPolicy = "strict-origin-when-cross-origin";
        document.head.appendChild(script);
      }
      script.addEventListener("load", renderWidget);
      return () => {
        cancelled = true;
        script?.removeEventListener("load", renderWidget);
        if (turnstileWidgetIdRef.current && window.turnstile) {
          window.turnstile.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  function resetTurnstile() {
    setTurnstileToken("");
    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        credentials: "same-origin",
        referrerPolicy: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message, website, lang, turnstileToken }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || f.errorFallback);
        resetTurnstile();
        return;
      }

      setStatus("sent");
      setFeedback(f.success);
      setName("");
      setEmail("");
      setTopic("");
      setMessage("");
      setWebsite("");
      resetTurnstile();
    } catch {
      setStatus("error");
      setFeedback(f.networkError);
      resetTurnstile();
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fieldRow}>
        <label className={styles.field}>
          <span className={styles.eyebrow}>{f.nameLabel}</span>
          <input
            type="text"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={f.namePlaceholder}
            maxLength={120}
            required
          />
        </label>
        <label className={styles.field}>
          <span className={styles.eyebrow}>{f.emailLabel}</span>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={f.emailPlaceholder}
            maxLength={254}
            required
          />
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.eyebrow}>{f.topicLabel}</span>
        <input
          type="text"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder={f.topicPlaceholder}
          maxLength={120}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.eyebrow}>{f.messageLabel}</span>
        <textarea
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={f.messagePlaceholder}
          rows={5}
          minLength={10}
          maxLength={4000}
          required
        />
      </label>

      <div className={styles.honeypot} aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      {TURNSTILE_SITE_KEY && <div ref={turnstileContainerRef} />}

      <div className={styles.actions}>
        <button className={styles.submit} type="submit" disabled={status === "sending"}>
          {status === "sending" ? f.sending : f.submit}
        </button>
        {feedback && (
          <p
            className={status === "error" ? styles.errorMessage : styles.successMessage}
            role={status === "error" ? "alert" : "status"}
          >
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
