import styles from "./contact.module.css";

const channels = ["Email", "GitHub", "LinkedIn", "Resume"];

export default function ContactPage() {
  return (
    <main className={styles.page} id="contact">
      <div className={styles.intro}>
        <span className={styles.eyebrow}>06 / CONTACT</span>
        <h1>Let&apos;s build<br /><span>something together.</span></h1>
        <p>Open to new opportunities, collaborations, and conversations about technology.</p>
      </div>

      <section className={styles.channels} aria-labelledby="channels-heading">
        <div className={styles.channelsHeading}>
          <h2 id="channels-heading">Find me here</h2>
          <p>Contact details will be added soon.</p>
        </div>
        <div className={styles.channelList}>
          {channels.map((channel, index) => (
            <div className={styles.channel} key={channel}>
              <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <span>{channel}</span>
              <span className={styles.pending}>Coming soon</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
