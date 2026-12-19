export const instant = false;
export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-4xl font-bold">{slug.replaceAll("-", " ")}</h1>
      <section><h2 className="text-2xl font-semibold">โจทย์และเป้าหมาย</h2><p>อธิบายปัญหาที่โปรเจกต์นี้แก้</p></section>
      <section><h2 className="text-2xl font-semibold">บทบาทและวิธีทำ</h2><p>อธิบายสิ่งที่คุณรับผิดชอบและเทคโนโลยีที่ใช้</p></section>
      <section><h2 className="text-2xl font-semibold">ผลลัพธ์</h2><p>เพิ่มผลลัพธ์ ลิงก์ทดลองใช้ และลิงก์โค้ด</p></section>
    </main>
  );
}

