export type Project = {
  title: string;
  summary: string;
  image?: string; // วางภาพไว้ใน public/projects แล้วใส่ path เช่น /projects/my-app.png
  imageAlt?: string;
  slug?: string; // เพิ่มเมื่อรายละเอียดโปรเจกต์พร้อม
};

export const projects: Project[] = [
  { title: "AI Dashcam Patrol", slug: "ai-dashcam-patrol", summary: "AI-powered vegetation risk detection near power lines using dashcam footage. Built with React, Go, PostgreSQL, Python, Docker, and Playwright." },
  { title: "โปรเจกต์ที่ 1", summary: "เพิ่มคำอธิบายสั้น ๆ ว่าทำอะไรและผลลัพธ์เป็นอย่างไร" },
  { title: "โปรเจกต์ที่ 2", summary: "เพิ่มบทบาทของคุณและสิ่งที่อยากให้ผู้ชมเห็น" },
];
