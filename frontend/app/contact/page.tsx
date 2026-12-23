import styles from "./contact.module.css";

export default function ContactPage() {
  return (
    <main className={styles.page} id="contact">
      <div className={styles.intro}>
        <span className={styles.eyebrow}>06 / CONTACT</span>
        <h1>Let&apos;s build<br /><span>something together.</span></h1>
        <p>Open to new opportunities, collaborations, and conversations about technology.</p>
      </div>
    </main>
  );
}
