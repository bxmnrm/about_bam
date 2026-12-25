"use client";

import { useState, type FormEvent } from "react";
import styles from "./contact.module.css";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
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
        body: JSON.stringify({ name, email, topic, message, website }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("sent");
      setFeedback("Message sent! Thank you for reaching out.");
      setName("");
      setEmail("");
      setTopic("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fieldRow}>
        <label className={styles.field}>
          <span className={styles.eyebrow}>NAME</span>
          <input
            type="text"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            maxLength={120}
            required
          />
        </label>
        <label className={styles.field}>
          <span className={styles.eyebrow}>EMAIL</span>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            maxLength={254}
            required
          />
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.eyebrow}>TOPIC (OPTIONAL)</span>
        <input
          type="text"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder="e.g. Job opportunity, collaboration, or a quick question"
          maxLength={120}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.eyebrow}>MESSAGE</span>
        <textarea
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell me about the role, project, or idea..."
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
          {status === "sending" ? "Sending..." : "Send message ↗"}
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
