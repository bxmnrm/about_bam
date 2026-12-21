import Link from "next/link";
import styles from "../inner-page.module.css";

export default function ExperiencePage() {
  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">← Back to index</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>EXPERIENCE</p>
        <h1>เส้นทางที่ผ่านมา</h1>
        <p>รวบรวมประสบการณ์และสิ่งที่ได้เรียนรู้ระหว่างทาง</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card} key="0">
          <span className={styles.cardIcon} aria-hidden="true">01</span>
          <h2>ประสบการณ์ทำงาน</h2>
          <p>เพิ่มตำแหน่ง องค์กร ช่วงเวลา และสิ่งที่รับผิดชอบ</p>
        </section>
        <section className={styles.card} key="1">
          <span className={styles.cardIcon} aria-hidden="true">02</span>
          <h2>ผลลัพธ์</h2>
          <p>เพิ่มสิ่งที่ทำสำเร็จและหลักฐานประกอบ</p>
        </section>
      </div>
    </main>
  );
}
