"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import styles from "./contact.module.css";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const { lang } = useLanguage();
  const f = siteContent[lang].contact.form;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message, website, lang }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || f.errorFallback);
        return;
      }

      setStatus("sent");
      setFeedback(f.success);
      setName("");
      setEmail("");
      setTopic("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback(f.networkError);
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
