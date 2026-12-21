import Link from "next/link";
import styles from "../inner-page.module.css";

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">← Back to index</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>CONTACT</p>
        <h1>มาคุยกันนะ</h1>
        <p>ชวนคุยเรื่องงาน โปรเจกต์ หรือไอเดียใหม่ ๆ</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card} key="0">
          <span className={styles.cardIcon} aria-hidden="true">01</span>
          <h2>อีเมล</h2>
          <p>เพิ่มอีเมลจริงสำหรับติดต่อ</p>
        </section>
        <section className={styles.card} key="1">
          <span className={styles.cardIcon} aria-hidden="true">02</span>
          <h2>ช่องทางอื่น</h2>
          <p>เพิ่มลิงก์ GitHub, LinkedIn หรือช่องทางที่อยากให้ติดต่อ</p>
        </section>
      </div>
    </main>
  );
}
