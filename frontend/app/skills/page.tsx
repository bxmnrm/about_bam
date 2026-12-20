import Link from "next/link";
import styles from "../inner-page.module.css";

export default function SkillsPage() {
  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">← กลับหน้าหลัก</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>✦ THINGS I CAN DO ✦</p>
        <h1>ทักษะที่ใช้จริง<span>♡</span></h1>
        <p>เครื่องมือและความสามารถที่นำมาใช้สร้างงาน</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card} key="0">
          <span className={styles.cardIcon} aria-hidden="true">✿</span>
          <h2>Frontend</h2>
          <p>เพิ่มเทคโนโลยีที่ใช้จริง พร้อมตัวอย่างโปรเจกต์</p>
        </section>
        <section className={styles.card} key="1">
          <span className={styles.cardIcon} aria-hidden="true">♡</span>
          <h2>Design & UX</h2>
          <p>เพิ่มกระบวนการออกแบบหรือเครื่องมือที่ถนัด</p>
        </section>
        <section className={styles.card} key="2">
          <span className={styles.cardIcon} aria-hidden="true">✧</span>
          <h2>กำลังเรียนรู้</h2>
          <p>เพิ่มทักษะที่กำลังฝึกอยู่</p>
        </section>
      </div>
    </main>
  );
}
