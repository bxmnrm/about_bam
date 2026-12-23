import Link from "next/link";
import styles from "./home.module.css";

const skills = [
  ["Frontend", "React · Next.js · JavaScript · CSS"],
  ["Backend", "Go · REST API · Python"],
  ["Database", "PostgreSQL"],
  ["Software Testing", "Playwright · Vitest · Postman"],
  ["DevOps & Tools", "Docker · Git · GitHub · Nginx"],
  ["AI & Computer Vision", "PyTorch · OpenCV · Roboflow"],
];

export default function Home() {
  return <main className={styles.page}>
    <section className={`${styles.section} ${styles.hero}`} id="home">
      <span className={styles.label}>01 / INTRODUCTION</span>
      <div><p className={styles.label}>SOFTWARE DEVELOPER PORTFOLIO</p><h1>Hi, I&apos;m <em>Narumon.</em></h1>
        <p className={styles.lead}>A developer interested in web development, software testing, and AI-powered applications.</p>
        <p className={styles.muted}>Always learning, building, and exploring new technologies.</p>
        <a className={styles.link} href="#projects">Explore my work ↗</a></div>
    </section>
    <section className={styles.section} id="about"><div><span className={styles.label}>02 / ABOUT ME</span><h2>Building things<br/>that matter.</h2></div>
      <div className={styles.body}><p>I&apos;m passionate about building web applications that solve real-world problems. I enjoy exploring frontend and backend development, software quality, and artificial intelligence.</p><p>Currently, I&apos;m improving my development skills through hands-on projects and exploring new technologies.</p></div></section>
    <section className={styles.section} id="skills"><div><span className={styles.label}>03 / SKILLS</span><h2>Tools I work with.</h2></div>
      <div className={styles.skills}>{skills.map(([title, items]) => <div className={styles.skill} key={title}><h3>{title}</h3><p>{items}</p></div>)}</div></section>
    <section className={styles.section} id="experience"><div><span className={styles.label}>04 / EXPERIENCE</span><h2>Learning by doing.</h2></div>
      <div className={styles.body}><h3>Project-based Development Experience</h3><ul className={styles.experience}>
        <li>Developed full-stack web applications and responsive interfaces.</li><li>Designed REST APIs and integrated relational databases.</li><li>Implemented integration and end-to-end testing.</li><li>Explored AI integration and computer vision workflows.</li><li>Managed application environments using Docker.</li>
      </ul></div></section>
    <section className={`${styles.section} ${styles.projects}`} id="projects"><div><span className={styles.label}>05 / SELECTED PROJECTS</span><h2>Proof in the work.</h2></div>
      <article className={styles.project}><div className={styles.visual}><span>FEATURED PROJECT / 001</span><strong>AI<br/>DASHCAM<br/>PATROL</strong><span>VEGETATION RISK DETECTION ↗</span></div>
        <div className={styles.projectInfo}><span className={styles.label}>AI + WEB APPLICATION</span><h3>AI Dashcam Patrol</h3><p className={styles.projectLead}>AI-powered vegetation risk detection system for power distribution infrastructure.</p><p>A web application designed to detect potential tree-related risks near power lines using dashcam footage and AI-assisted analysis.</p>
          <div className={styles.tags}>{["React","Go","PostgreSQL","Python","Docker","Playwright"].map(item => <span key={item}>{item}</span>)}</div><h4>My Contributions</h4><ul><li>Full-stack web development</li><li>API and database integration</li><li>Responsive interface development</li><li>Software testing</li><li>AI workflow integration</li></ul><Link className={styles.link} href="/projects/ai-dashcam-patrol">View project details ↗</Link></div></article></section>
    <section className={`${styles.section} ${styles.contact}`} id="contact"><span className={styles.label}>06 / CONTACT</span><h2>Let&apos;s build<br/><em>something together.</em></h2><p>Open to new opportunities, collaborations, and conversations about technology.</p><div className={styles.contactNote}>Email · GitHub · LinkedIn · Resume <small>Contact links coming soon</small></div></section>
  </main>;
}
