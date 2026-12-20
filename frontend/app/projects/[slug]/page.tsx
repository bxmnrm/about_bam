import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../../inner-page.module.css";
import { projects } from "../projects";

export const instant = false;

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/projects">← กลับไปดูโปรเจกต์</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>✦ PROJECT STORY ✦</p>
        <h1>{project.title}<span>♡</span></h1>
        <p>{project.summary}</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}><span className={styles.cardIcon}>✿</span><h2>โจทย์</h2><p>เพิ่มปัญหาและเป้าหมายของโปรเจกต์</p></section>
        <section className={styles.card}><span className={styles.cardIcon}>♡</span><h2>วิธีทำ</h2><p>เพิ่มบทบาท กระบวนการ และเครื่องมือที่ใช้</p></section>
        <section className={styles.card}><span className={styles.cardIcon}>✧</span><h2>ผลลัพธ์</h2><p>เพิ่มผลลัพธ์ ลิงก์ทดลองใช้ หรือลิงก์โค้ด</p></section>
      </div>
    </main>
  );
}
