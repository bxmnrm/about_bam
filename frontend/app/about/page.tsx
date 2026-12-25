import Link from "next/link";
import styles from "../inner-page.module.css";
import icons from "./about.module.css";

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>Hi, I&apos;m Narumon.</h1>
        <p>I build web applications with a focus on clear user experiences and reliable software. I&apos;m especially interested in web development, business analysis, testing, and practical uses of AI.</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}>
          <h2 className={icons.sectionHeading}><span className={`${icons.icon} ${icons.background}`} aria-hidden="true" />My Background</h2>
          <p>I learn by turning ideas into working applications. Across my projects, I&apos;ve explored interface design, frontend development, and testing to make software useful and dependable.</p>
        </section>
        <section className={styles.card}>
          <h2 className={icons.sectionHeading}><span className={`${icons.icon} ${icons.education}`} aria-hidden="true" />Education</h2>
          <div>
            <p>Computer Engineering · Suranaree University of Technology (SUT)</p>
            <p className={styles.subtext}>2023 – Present (Expected Graduation: 2027) · GPAX: 3.26</p>
            <Link className={`${styles.link} ${icons.actionLink}`} href="/projects/production-line-management">Capstone: Production Line &amp; Maintenance System<span className={`${icons.icon} ${icons.arrow}`} aria-hidden="true" /></Link>
          </div>
        </section>
        {/* <section className={styles.card}>
          <h2 className={icons.sectionHeading}><span className={`${icons.icon} ${icons.work}`} aria-hidden="true" />Selected Work</h2>
          <div>
            <p>For AI Dashcam Patrol, I helped shape the user journey, built responsive React screens, and added automated tests for important workflows.</p>
            <Link className={`${styles.link} ${icons.actionLink}`} href="/projects/ai-dashcam-patrol">View case study<span className={`${icons.icon} ${icons.arrow}`} aria-hidden="true" /></Link>
          </div>
        </section> */}
        <section className={styles.card}>
          <h2 className={icons.sectionHeading}><span className={`${icons.icon} ${icons.process}`} aria-hidden="true" />How I Work</h2>
          <p>I start by understanding the problem, build an interface people can use, then test and refine it based on what I find.</p>
        </section>
        <section className={styles.card}>
          <h2 className={icons.sectionHeading}><span className={`${icons.icon} ${icons.goal}`} aria-hidden="true" />What&apos;s Next</h2>
          <div>
            <p>I&apos;m looking to grow as a developer and contribute to useful web and AI-powered applications.</p>
            <Link className={`${styles.link} ${icons.actionLink}`} href="/contact">Get in touch<span className={`${icons.icon} ${icons.arrow}`} aria-hidden="true" /></Link>
          </div>
        </section>
      </div>
    </main>
  );
}
