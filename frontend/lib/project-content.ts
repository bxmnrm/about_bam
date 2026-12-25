import type { LanguageId } from "../components/language-provider";

/** Thai overrides for the shared project data (English lives in projects.ts). */
export const projectTranslations = {
  th: {
    "ai-dashcam-patrol": {
      summary:
        "เว็บแอปพลิเคชันสำหรับตรวจจับความเสี่ยงจากต้นไม้ใกล้สายไฟ โดยวิเคราะห์จากวิดีโอกล้องหน้ารถ ฉันวางแผน workflow และ UX/UI พัฒนา flow ฝั่ง frontend และเขียนชุดทดสอบอัตโนมัติทั้งฝั่ง React และ Go backend",
      category: "เว็บแอปพลิเคชันที่ขับเคลื่อนด้วย AI",
      role: "Workflow, UX/UI, Frontend, Testing",
      year: "2569",
      industry: "การไฟฟ้าส่วนภูมิภาค เขต 3 (ภาคตะวันออกเฉียงเหนือ) — กฟภ. ข.3",
    },
    "production-line-management": {
      summary:
        "เว็บแอปพลิเคชันโครงงานปริญญานิพนธ์สำหรับจัดการสายการผลิตและการซ่อมบำรุงเครื่องจักรของโรงงานผลิตกระสุนปืนเล็กขนาด 5.56 มม. แทนการบันทึกด้วยกระดาษด้วยระบบรวมศูนย์ที่ตรวจสอบย้อนหลังได้",
      category: "โครงงานปริญญานิพนธ์",
      role: "Workflow, UX/UI, Frontend UI",
      year: "2569",
      industry: "โรงงานผลิตกระสุนปืนเล็กขนาด 5.56 มม.",
    },
  },
} as const;

type Entry = { t: string; d: string };

type SlugCase = {
  alt: { desktop: string; tablet: string; mobile: string };
  contributionsTitle: string;
  contributions: Entry[];
  flowKicker: string;
  flowTitle: string;
  flows: Entry[];
};

type CaseStudyContent = {
  labels: {
    selectedWork: string;
    portfolioTag: string;
    caseStudy: string;
    role: string;
    techStack: string;
    year: string;
    industry: string;
    responsiveKicker: string;
    responsiveTitle: string;
    tabletView: string;
    mobileView: string;
    contributionsKicker: string;
  };
  page: {
    backToSelected: string;
    nextProject: string;
    viewCaseStudy: string;
    backToStory: string;
    projectLabel: string;
    nextStop: string;
    close: string;
    closeAria: string;
    selectedWorkAria: string;
  };
  listing: {
    heading: string;
    intro: string;
    viewDetails: string;
    noImage: string;
    back: string;
    eyebrow: string;
    pastelHeading: string;
  };
  slugs: Record<string, SlugCase>;
};

export const caseStudyContent: Record<LanguageId, CaseStudyContent> = {
  en: {
    labels: {
      selectedWork: "SELECTED WORK",
      portfolioTag: "NARUMON — PORTFOLIO",
      caseStudy: "CASE STUDY",
      role: "Role",
      techStack: "Tech Stack",
      year: "Year",
      industry: "Organization",
      responsiveKicker: "RESPONSIVE INTERFACE",
      responsiveTitle: "Tablet & mobile views",
      tabletView: "Tablet view",
      mobileView: "Mobile view",
      contributionsKicker: "MY CONTRIBUTIONS",
    },
    page: {
      backToSelected: "← Back to selected work",
      nextProject: "NEXT PROJECT",
      viewCaseStudy: "View case study ↗",
      backToStory: "← Back to story",
      projectLabel: "PROJECT",
      nextStop: "NEXT STOP",
      close: "Close ×",
      closeAria: "Close project",
      selectedWorkAria: "Selected work",
    },
    listing: {
      heading: "Projects",
      intro: "Selected projects with the problem, approach, and outcome.",
      viewDetails: "View details",
      noImage: "No image yet",
      back: "← Back to home",
      eyebrow: "SELECTED WORK",
      pastelHeading: "My work",
    },
    slugs: {
      "ai-dashcam-patrol": {
        alt: {
          desktop: "AI Dashcam Patrol desktop dashboard preview",
          tablet: "AI Dashcam Patrol tablet view showing search, risk summary cards, map, and bottom navigation",
          mobile: "AI Dashcam Patrol mobile view showing search, risk summary cards, map, and bottom navigation",
        },
        contributionsTitle: "What I built and tested",
        contributions: [
          { t: "Workflow & UX/UI", d: "Planned the user journeys and interface experience for the application." },
          { t: "Frontend development", d: "Built and refined responsive screens, interactions, and visual states across the application." },
          { t: "Automated testing", d: "Added Vitest unit tests, Go unit and PostgreSQL-backed integration tests, and Playwright end-to-end tests for key user journeys and responsive views." },
          { t: "Test reliability", d: "Set up isolated test data and cleanup so end-to-end and integration runs do not use the development database." },
        ],
        flowKicker: "SYSTEM WORKFLOWS",
        flowTitle: "Core user journeys",
        flows: [
          { t: "Overview & Risk List", d: "View risk summaries, search by case or pole ID, and filter by risk level with synchronized map results." },
          { t: "Live Map", d: "Inspect risk locations on a map and open driving directions via Google Maps." },
          { t: "Video Upload & Tracking", d: "Upload dashcam footage and track processing status from pending onward." },
          { t: "Role-Based Access", d: "Separate views and permissions for User, Admin, and Superadmin roles." },
        ],
      },
      "production-line-management": {
        alt: {
          desktop: "Production Line & Maintenance System desktop dashboard preview",
          tablet: "Production Line & Maintenance System tablet view",
          mobile: "Production Line & Maintenance System mobile view",
        },
        contributionsTitle: "What I designed and built",
        contributions: [
          { t: "Workflow & UX/UI", d: "Mapped out user workflows and designed clear, structured interfaces across multiple operational roles from station operators to commanders." },
          { t: "Frontend UI", d: "Implemented the user interface screens using Next.js, React, TypeScript, and Tailwind CSS for production logging, dashboards, and maintenance tracking." },
        ],
        flowKicker: "SYSTEM OVERVIEW",
        flowTitle: "Why it was built",
        flows: [
          { t: "Paper-based bottleneck", d: "Station production records and machine downtime history relied on manual paper logs, causing delays, data entry errors, and limited real-time visibility." },
          { t: "Data consistency", d: "Applies a 5% acceptable variance check at weight-based stations to catch recording discrepancies and reduce cumulative error." },
          { t: "Traceability", d: "Supports historical lookup by date, time, and station so teams can review output, scrap, and machine breakdown records accurately." },
          { t: "Role-based dashboards", d: "Provides multi-level access for operators, supervisors, planning staff, admins, and commanders with overview dashboards for decision-making." },
        ],
      },
    },
  },
  th: {
    labels: {
      selectedWork: "ผลงานที่เลือก",
      portfolioTag: "นฤมล — พอร์ตโฟลิโอ",
      caseStudy: "กรณีศึกษา",
      role: "บทบาท",
      techStack: "เทคโนโลยี",
      year: "ปี",
      industry: "องค์กร",
      responsiveKicker: "อินเทอร์เฟซแบบ RESPONSIVE",
      responsiveTitle: "มุมมองแท็บเล็ตและมือถือ",
      tabletView: "มุมมองแท็บเล็ต",
      mobileView: "มุมมองมือถือ",
      contributionsKicker: "สิ่งที่ฉันทำ",
    },
    page: {
      backToSelected: "← กลับไปผลงานที่เลือก",
      nextProject: "โปรเจกต์ถัดไป",
      viewCaseStudy: "ดูกรณีศึกษา ↗",
      backToStory: "← กลับไปหน้าเรื่องราว",
      projectLabel: "โปรเจกต์",
      nextStop: "จุดถัดไป",
      close: "ปิด ×",
      closeAria: "ปิดโปรเจกต์",
      selectedWorkAria: "ผลงานที่เลือก",
    },
    listing: {
      heading: "ผลงาน",
      intro: "โปรเจกต์ที่เลือกมาแสดง พร้อมโจทย์ วิธีทำ และผลลัพธ์",
      viewDetails: "ดูรายละเอียด",
      noImage: "ยังไม่มีรูปภาพ",
      back: "← กลับหน้าหลัก",
      eyebrow: "ผลงานที่เลือก",
      pastelHeading: "ผลงานของฉัน",
    },
    slugs: {
      "ai-dashcam-patrol": {
        alt: {
          desktop: "ตัวอย่างแดชบอร์ดบนเดสก์ท็อปของ AI Dashcam Patrol",
          tablet: "มุมมองแท็บเล็ตของ AI Dashcam Patrol แสดงการค้นหา การ์ดสรุปความเสี่ยง แผนที่ และเมนูด้านล่าง",
          mobile: "มุมมองมือถือของ AI Dashcam Patrol แสดงการค้นหา การ์ดสรุปความเสี่ยง แผนที่ และเมนูด้านล่าง",
        },
        contributionsTitle: "สิ่งที่ฉันสร้างและทดสอบ",
        contributions: [
          { t: "Workflow & UX/UI", d: "วางแผน user journey และประสบการณ์การใช้งานของแอปพลิเคชัน" },
          { t: "การพัฒนา Frontend", d: "พัฒนาและปรับปรุงหน้าจอแบบ responsive การโต้ตอบ และสถานะต่าง ๆ ทั่วทั้งแอปพลิเคชัน" },
          { t: "การทดสอบอัตโนมัติ", d: "เขียน Vitest unit test, Go unit test และ integration test ที่ใช้ PostgreSQL รวมถึง Playwright end-to-end test สำหรับ user journey สำคัญและหน้าจอ responsive" },
          { t: "ความน่าเชื่อถือของการทดสอบ", d: "ตั้งค่าข้อมูลทดสอบแบบแยกและระบบเคลียร์ข้อมูล เพื่อให้การรัน end-to-end และ integration ไม่ไปใช้ฐานข้อมูลสำหรับพัฒนา" },
        ],
        flowKicker: "WORKFLOW ของระบบ",
        flowTitle: "User journey หลัก",
        flows: [
          { t: "ภาพรวมและรายการความเสี่ยง", d: "ดูสรุปความเสี่ยง ค้นหาตามเลขเคสหรือรหัสเสา และกรองตามระดับความเสี่ยงพร้อมผลลัพธ์บนแผนที่ที่ซิงก์กัน" },
          { t: "แผนที่แบบสด", d: "ตรวจสอบตำแหน่งความเสี่ยงบนแผนที่และเปิดเส้นทางนำทางผ่าน Google Maps" },
          { t: "อัปโหลดวิดีโอและติดตามสถานะ", d: "อัปโหลดวิดีโอจากกล้องหน้ารถและติดตามสถานะการประมวลผลตั้งแต่รอดำเนินการเป็นต้นไป" },
          { t: "สิทธิ์ตามบทบาท", d: "แยกมุมมองและสิทธิ์การใช้งานสำหรับบทบาท User, Admin และ Superadmin" },
        ],
      },
      "production-line-management": {
        alt: {
          desktop: "ตัวอย่างแดชบอร์ดบนเดสก์ท็อปของ Production Line & Maintenance System",
          tablet: "มุมมองแท็บเล็ตของ Production Line & Maintenance System",
          mobile: "มุมมองมือถือของ Production Line & Maintenance System",
        },
        contributionsTitle: "สิ่งที่ฉันออกแบบและพัฒนา",
        contributions: [
          { t: "Workflow & UX/UI", d: "วิเคราะห์ workflow ของผู้ใช้และออกแบบอินเทอร์เฟซที่ชัดเจนเป็นระบบ รองรับหลายบทบาทการทำงาน ตั้งแต่พนักงานประจำสถานีจนถึงผู้บังคับบัญชา" },
          { t: "Frontend UI", d: "พัฒนาหน้าจอด้วย Next.js, React, TypeScript และ Tailwind CSS สำหรับบันทึกการผลิต แดชบอร์ด และติดตามงานซ่อมบำรุง" },
        ],
        flowKicker: "ภาพรวมของระบบ",
        flowTitle: "ทำไมจึงสร้างระบบนี้",
        flows: [
          { t: "คอขวดจากการใช้กระดาษ", d: "บันทึกการผลิตของแต่ละสถานีและประวัติเครื่องจักรหยุดทำงานต้องพึ่งกระดาษ ทำให้ล่าช้า กรอกข้อมูลผิดพลาด และมองเห็นข้อมูลแบบเรียลไทม์ได้จำกัด" },
          { t: "ความสอดคล้องของข้อมูล", d: "ตรวจสอบค่าความคลาดเคลื่อนที่ยอมรับได้ 5% ที่สถานีวัดน้ำหนัก เพื่อจับความผิดปกติของการบันทึกและลดความคลาดเคลื่อนสะสม" },
          { t: "การตรวจสอบย้อนกลับ", d: "ค้นย้อนหลังตามวัน เวลา และสถานี เพื่อให้ทีมตรวจสอบผลผลิต ของเสีย และประวัติเครื่องขัดข้องได้อย่างแม่นยำ" },
          { t: "แดชบอร์ดตามบทบาท", d: "แบ่งสิทธิ์หลายระดับสำหรับพนักงานปฏิบัติการ หัวหน้างาน ฝ่ายวางแผน ผู้ดูแลระบบ และผู้บัญชาการ พร้อมแดชบอร์ดภาพรวมเพื่อช่วยตัดสินใจ" },
        ],
      },
    },
  },
};
