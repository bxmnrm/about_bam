import Link from "next/link";
import styles from "./home.module.css";

const projects = [
  { number: "01", title: "Lovely little projects", note: "Selected work", tone: "pink", href: "/projects" },
  { number: "02", title: "Things I can do", note: "Skills & tools", tone: "blue", href: "/skills" },
  { number: "03", title: "Get to know me", note: "A little about me", tone: "yellow", href: "/about" },
] as const;

export default function Home() {
  return (
    <main className={styles.page} id="top">
      <section className={styles.hero} aria-labelledby="hero-title">
        <span className={styles.heroStar} aria-hidden="true">✳</span>
        <span className={styles.heroFlower} aria-hidden="true">✿</span>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>✦ WELCOME TO MY LITTLE CORNER ✦</p>
          <h1 id="hero-title">
            Hi, I&apos;m <span>Bam!</span>
            <br />
            Nice to meet you ♡
          </h1>
          <p className={styles.intro}>
            I love making thoughtful digital things with a little extra
            sweetness. Come in, have a look around, and stay a while!
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="#work">see my work ✿</a>
            <a className={styles.secondaryButton} href="#about">get to know me ↗</a>
          </div>
          <div className={styles.availability}>
            <span className={styles.availabilityDot} />
            open to lovely new projects
          </div>
        </div>
    
        <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.artCircle} />
          <div className={styles.artFlower}>✿</div>
          <div className={styles.artCard}>
            <div className={styles.cardPin}>♡</div>
            <span className={styles.cardKicker}>a little note from me</span>
            <strong>create<br />with <em>heart</em></strong>
            <span className={styles.cardFace}>◡̈</span>
          </div>
          <span className={styles.artSparkle}>✧</span>
          <span className={styles.artRibbon}>made with love ♡</span>
        </div>
      </section>
      <section className={styles.work} id="work">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>✦ PICK A LITTLE PATH ✦</p>
          <h2>What would you like to see?</h2>
          <p>Here are a few places to start exploring.</p>
        </div>
        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <Link
              className={`${styles.projectCard} ${styles[project.tone]}`}
              href={project.href}
              key={project.number}
            >
              <span className={styles.projectNumber}>{project.number} / 03</span>
              <span className={styles.projectIcon} aria-hidden="true">
                {project.number === "01" ? "✿" : project.number === "02" ? "✧" : "♡"}
              </span>
              <div>
                <p>{project.note}</p>
                <h3>{project.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.about} id="about">
        <span aria-hidden="true">✿</span>
        <p className={styles.eyebrow}>LET&apos;S MAKE SOMETHING CUTE</p>
        <h2>Have an idea? I&apos;d love to hear it!</h2>
        <a href="mailto:hello@example.com">send me a little hello ↗</a>
      </section>
    </main>
  );
}
