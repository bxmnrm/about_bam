import ContactForm from "./contact-form";
import styles from "./contact.module.css";

export default function ContactPage() {
  return (
    <main className={styles.page} id="contact">
      <div className={styles.intro}>
        <h1>Let&apos;s build<br /><span>something together.</span></h1>
        <p>Open to Web Development, Business Analyst, and QA roles — as well as collaborations and conversations about technology.</p>
      </div>
      <div className={styles.content}>
        <ContactForm />
        <div className={styles.links}>
          <span className={styles.eyebrow}>ELSEWHERE</span>
          <a className={styles.link} href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </main>
  );
}
