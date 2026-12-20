import Link from "next/link";
import styles from "../inner-page.module.css";

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">← กลับหน้าหลัก</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>✦ ABOUT ME ✦</p>
        <h1>เรื่องราวของฉัน<span>♡</span></h1>
        <p>พื้นที่สำหรับเล่าตัวตน วิธีทำงาน และสิ่งที่กำลังเรียนรู้</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card} key="0">
          <span className={styles.cardIcon} aria-hidden="true">✿</span>
          <h2>ฉันเป็นใคร</h2>
          <p>เพิ่มชื่อ บทบาทที่สนใจ และเรื่องที่ชอบทำ</p>
        </section>
        <section className={styles.card} key="1">
          <span className={styles.cardIcon} aria-hidden="true">♡</span>
          <h2>วิธีทำงาน</h2>
          <p>เล่าว่าคุณรับมือกับโจทย์ใหม่และทำงานร่วมกับคนอื่นอย่างไร</p>
        </section>
        <section className={styles.card} key="2">
          <span className={styles.cardIcon} aria-hidden="true">✧</span>
          <h2>ตอนนี้กำลังเรียนรู้อะไร</h2>
          <p>เพิ่มเรื่องที่กำลังฝึกหรือสนใจเป็นพิเศษ</p>
        </section>
      </div>
    </main>
  );
}
