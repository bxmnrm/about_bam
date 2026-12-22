import styles from "../inner-page.module.css";

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>Hi, I&apos;m Bam.</h1>
        <p lang="th">ไกด์: เขียนแนะนำตัวสั้น ๆ 2–3 ประโยค ว่าเป็นใคร สนใจงานด้านไหน และอยากให้คนจดจำเราในบทบาทอะไร</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}>
          <h2>Background</h2>
          <p lang="th">ใส่ประวัติการศึกษา สาขาที่เรียน และจุดเริ่มต้นที่ทำให้สนใจการพัฒนาซอฟต์แวร์</p>
        </section>
        <section className={styles.card}>
          <h2>Interests</h2>
          <p lang="th">เล่าประเภทงานและเทคโนโลยีที่สนใจ เช่น Web Development, AI หรือ UI Design โดยเน้นเหตุผลที่ชอบ ไม่ต้องลิสต์ทักษะซ้ำกับหน้า Skills</p>
        </section>
        <section className={styles.card}>
          <h2>How I Work</h2>
          <p lang="th">เล่าวิธีคิดหรือแนวทางการทำงานของตัวเอง เช่น การแก้ปัญหา การเรียนรู้สิ่งใหม่ การทำงานเป็นทีม หรือการให้ความสำคัญกับคุณภาพของงาน</p>
        </section>
        <section className={styles.card}>
          <h2>What&apos;s Next</h2>
          <p lang="th">ใส่เป้าหมายในอนาคต สิ่งที่กำลังเรียนรู้ หรือตำแหน่งงานที่อยากเติบโตไปในสายอาชีพ</p>
        </section>
      </div>
    </main>
  );
}
