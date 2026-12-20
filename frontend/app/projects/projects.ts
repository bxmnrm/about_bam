export type Project = {
  slug: string;
  title: string;
  summary: string;
  accent: "pink" | "blue" | "yellow";
};

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "โปรเจกต์ที่ 1",
    summary: "เพิ่มชื่อและคำอธิบายผลงานจริงที่อยากโชว์",
    accent: "pink",
  },
  {
    slug: "project-two",
    title: "โปรเจกต์ที่ 2",
    summary: "เพิ่มโจทย์ บทบาท และผลลัพธ์ของโปรเจกต์",
    accent: "blue",
  },
];
