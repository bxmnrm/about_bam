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
    "scholarship-management": {
      summary:
        "เว็บแอปพลิเคชันโปรเจกต์ทีมรายวิชาวิศวกรรมซอฟต์แวร์สำหรับสำนักวิชาวิศวกรรมศาสตร์ มหาวิทยาลัยเทคโนโลยีสุรนารี ฉันพัฒนา 2 โมดูลหลักแบบ full-stack ได้แก่ ระบบจัดการแจ้งข่าวสารโครงการทุน (อัปโหลดไฟล์แนบและระบบกดถูกใจข่าว) และระบบคัดกรองผู้สมัคร (คัดกรองอัตโนมัติ ตรวจอนุมัติ/ไม่อนุมัติพร้อมเหตุผล และอัปเดตสถานะแบบเรียลไทม์ผ่าน WebSocket)",
      category: "โปรเจกต์ทีมวิศวกรรมซอฟต์แวร์",
      role: "โมดูลข่าวสารและการคัดกรอง (Full-stack)",
      year: "ต.ค. 2568 – ม.ค. 2569",
      industry: "สำนักวิชาวิศวกรรมศาสตร์ มหาวิทยาลัยเทคโนโลยีสุรนารี (SUT)",
    },
  },
} as const;

type Entry = { t: string; d: string };

type MediaItem = {
  src: string;
  caption: string;
  alt: string;
  type?: "image" | "video";
};

type DesignLink = {
  kicker: string;
  title: string;
  label?: string;
  href?: string;
  note?: string;
};

type SlugCase = {
  alt: { desktop: string; tablet?: string; mobile?: string };
  designLink?: DesignLink;
  galleryKicker?: string;
  galleryTitle?: string;
  gallery?: MediaItem[];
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
      viewCaseStudy: "View case study \u2197\uFE0E",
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
        designLink: {
          kicker: "UI DESIGN",
          title: "Design (Figma)",
          label: "View early UI design in Figma \u2197\uFE0E",
          href: "https://www.figma.com/design/23BXxOOedLxJLYd8BMDKV8/AI-Dashcam-Patrol?node-id=0-1&t=z4O7l1A8BuX4BPkI-1",
          note: "Early design draft — the sidebar structure and minor details were later refined in the live web application.",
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
        designLink: {
          kicker: "UI DESIGN & WORKFLOW",
          title: "Design (Confidential)",
          note: "Internal UI design files cannot be shared publicly due to organizational confidentiality. High-level workflow and system design decisions can be discussed during an interview.",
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
      "scholarship-management": {
        alt: {
          desktop: "Scholarship Management System desktop home page preview",
        },
        galleryKicker: "SCREENSHOTS",
        galleryTitle: "Admin & student workflows",
        gallery: [
          {
            src: "/projects/scholarship-management/admin/show-all-report.png",
            alt: "Admin scholarship announcement management screen showing status filters and search",
            caption: "Admin — Announcement management with status filter and search",
          },
          {
            src: "/projects/scholarship-management/admin/screening.png",
            alt: "Admin screening queue showing pending, passed, and failed summary cards",
            caption: "Admin — Screening queue with status counters and history tab",
          },
          {
            src: "/projects/scholarship-management/admin/screening-1.png",
            alt: "Admin screening review modal showing automated check and pass or reject actions",
            caption: "Admin — Pending screening review with pass / reject actions",
          },
          {
            src: "/projects/scholarship-management/admin/screening-1-pass.png",
            alt: "Admin screening detail modal showing automated check and approved timeline",
            caption: "Admin — Automated check panel with approved screening timeline",
          },
          {
            src: "/projects/scholarship-management/admin/screeing-1-reject.png",
            alt: "Admin screening rejection form requiring a reason before confirming",
            caption: "Admin — Rejection dialog requiring a reason before confirming",
          },
          {
            src: "/projects/scholarship-management/admin/screening-2-reject.png",
            alt: "Admin screening detail modal showing rejected status and logged reason in timeline",
            caption: "Admin — Rejected status recorded with reason in action history",
          },
          {
            src: "/projects/scholarship-management/student/screening-1-pass.png",
            alt: "Student application status timeline showing screening passed and document upload step unlocked",
            caption: "Student — Passed screening unlocks the document upload step",
          },
          {
            src: "/projects/scholarship-management/student/screening-2-reject-show.png",
            alt: "Student application status timeline showing screening rejection and required reason",
            caption: "Student — Rejected status clearly displays the admin's reason",
          },
        ],
        contributionsTitle: "What I built across frontend & backend",
        contributions: [
          { t: "Announcement management (CRUD & uploads)", d: "Built news post APIs and Vue 3 screens for admins to create, edit, filter by status (Published / Archived), preview linked scholarships, and upload attachments." },
          { t: "Student news discovery & favorites", d: "Implemented announcement browsing with category and status visibility plus a toggle API for students to like/favorite scholarship posts they want to track." },
          { t: "Screening queue & manual decisions", d: "Developed screening list and detail views with status counters, transactional pass/reject updates in Go + GORM, mandatory rejection reasons, and automatic status progression for student applications." },
          { t: "Auto-screening & real-time WebSocket sync", d: "Added single and batch auto-screening endpoints against scholarship criteria and broadcast screening updates over WebSocket so student timelines reflect pass/reject outcomes immediately." },
        ],
        flowKicker: "MODULE WORKFLOWS",
        flowTitle: "Announcement & screening flow",
        flows: [
          { t: "Publish & organize announcements", d: "Admins create announcements linked to scholarships with attachments, manage public/archived status, and search or filter the news list." },
          { t: "Read & favorite scholarships", d: "Students browse open announcements, inspect scholarship details and requirements, and bookmark/like announcements for quick reference." },
          { t: "Auto-screen & manual review", d: "Single or batch auto-screening checks applicants against scholarship criteria; admins review pending cases and approve or reject with a required reason." },
          { t: "Real-time student status timeline", d: "WebSocket broadcasts push screening outcomes directly to the student tracking view — unlocking document upload on pass or showing the rejection reason on fail." },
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
      viewCaseStudy: "ดูกรณีศึกษา \u2197\uFE0E",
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
        designLink: {
          kicker: "การออกแบบ UI",
          title: "Design (Figma)",
          label: "ดูแบบร่าง UI ใน Figma \u2197\uFE0E",
          href: "https://www.figma.com/design/23BXxOOedLxJLYd8BMDKV8/AI-Dashcam-Patrol?node-id=0-1&t=z4O7l1A8BuX4BPkI-1",
          note: "เป็นแบบร่างช่วงเริ่มต้น (Early Design) ภายหลังมีการปรับโครงสร้าง Sidebar และรายละเอียดบางส่วนในหน้าเว็บจริง",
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
        designLink: {
          kicker: "การออกแบบ UI และ WORKFLOW",
          title: "Design (สงวนสิทธิ์ข้อมูล)",
          note: "เนื่องจากข้อจำกัดด้านความลับขององค์กร จึงไม่สามารถเผยแพร่ไฟล์ออกแบบ UI ภายในได้ แต่สามารถอธิบายขั้นตอนการทำงาน (workflow) และแนวคิดการออกแบบระบบในระดับภาพรวมได้ค่ะ",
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
      "scholarship-management": {
        alt: {
          desktop: "ตัวอย่างหน้าแรกบนเดสก์ท็อปของ Scholarship Management System",
        },
        galleryKicker: "ภาพหน้าจอระบบ",
        galleryTitle: "มุมมองผู้ดูแลระบบและนักศึกษา",
        gallery: [
          {
            src: "/projects/scholarship-management/admin/show-all-report.png",
            alt: "หน้าจัดการข่าวสารประชาสัมพันธ์ฝั่งแอดมิน แสดงตัวกรองสถานะและช่องค้นหา",
            caption: "แอดมิน — จัดการข่าวสารประชาสัมพันธ์พร้อมตัวกรองสถานะและค้นหา",
          },
          {
            src: "/projects/scholarship-management/admin/screening.png",
            alt: "หน้าคัดกรองผู้สมัครฝั่งแอดมิน แสดงการ์ดสรุปจำนวนรอตรวจ ผ่าน และไม่ผ่าน",
            caption: "แอดมิน — คิวคัดกรองผู้สมัครพร้อมสรุปสถานะและแท็บประวัติ",
          },
          {
            src: "/projects/scholarship-management/admin/screening-1.png",
            alt: "หน้ารอตรวจสอบการคัดกรองฝั่งแอดมิน แสดงปุ่มผ่านและไม่ผ่านการคัดกรอง",
            caption: "แอดมิน — หน้ารอตรวจสอบพร้อมปุ่มผ่าน / ไม่ผ่านการคัดกรอง",
          },
          {
            src: "/projects/scholarship-management/admin/screening-1-pass.png",
            alt: "หน้ารายละเอียดการคัดกรองแสดงผลตรวจสอบอัตโนมัติและไทม์ไลน์การอนุมัติ",
            caption: "แอดมิน — ตรวจสอบคุณสมบัติอัตโนมัติพร้อมไทม์ไลน์ประวัติการดำเนินการ",
          },
          {
            src: "/projects/scholarship-management/admin/screeing-1-reject.png",
            alt: "หน้าต่างปฏิเสธการคัดกรองฝั่งแอดมินที่บังคับระบุเหตุผลก่อนยืนยัน",
            caption: "แอดมิน — หน้ากดไม่ผ่านคัดกรองพร้อมช่องบังคับระบุเหตุผล",
          },
          {
            src: "/projects/scholarship-management/admin/screening-2-reject.png",
            alt: "หน้ารายละเอียดการคัดกรองฝั่งแอดมินแสดงสถานะไม่ผ่านและเหตุผลในไทม์ไลน์",
            caption: "แอดมิน — บันทึกสถานะไม่ผ่านพร้อมเหตุผลในไทม์ไลน์ประวัติ",
          },
          {
            src: "/projects/scholarship-management/student/screening-1-pass.png",
            alt: "ไทม์ไลน์ติดตามสถานะฝั่งนักศึกษาแสดงว่าผ่านการคัดกรองและเปิดขั้นตอนอัปโหลดเอกสาร",
            caption: "นักศึกษา — เมื่อผ่านคัดกรอง ระบบปลดล็อกขั้นตอนอัปโหลดเอกสารทันที",
          },
          {
            src: "/projects/scholarship-management/student/screening-2-reject-show.png",
            alt: "ไทม์ไลน์ติดตามสถานะฝั่งนักศึกษาแสดงผลไม่ผ่านพร้อมเหตุผลจากเจ้าหน้าที่",
            caption: "นักศึกษา — กรณีไม่ผ่านการคัดกรองจะแสดงเหตุผลจากเจ้าหน้าที่ชัดเจน",
          },
        ],
        contributionsTitle: "สิ่งที่ฉันพัฒนาทั้งฝั่ง Frontend และ Backend",
        contributions: [
          { t: "ระบบจัดการข่าวสาร (CRUD & อัปโหลดไฟล์)", d: "พัฒนา API และหน้าจอ Vue 3 สำหรับสร้าง แก้ไข กรองสถานะ (สาธารณะ / จัดเก็บ) ดูพรีวิวเชื่อมโยงข้อมูลทุน และอัปโหลดไฟล์แนบ" },
          { t: "อ่านข่าวทุนและกดถูกใจสำหรับนักศึกษา", d: "พัฒนาระบบแสดงข่าวทุนพร้อมรายละเอียดและ API สำหรับกดถูกใจ/ยกเลิกถูกใจ (toggle favorite) เพื่อให้นักศึกษาติดตามข่าวทุนที่สนใจได้สะดวก" },
          { t: "คิวคัดกรองและพิจารณาผลแบบบันทึกเหตุผล", d: "พัฒนาหน้าคิวและรายละเอียดการคัดกรองพร้อมสรุปสถานะ บันทึกผลผ่าน/ไม่ผ่านแบบ transaction ด้วย Go + GORM บังคับกรอกเหตุผลเมื่อไม่ผ่าน และอัปเดตสถานะใบสมัครอัตโนมัติ" },
          { t: "คัดกรองอัตโนมัติและอัปเดตเรียลไทม์", d: "รองรับการคัดกรองอัตโนมัติทั้งรายคนและแบบกลุ่ม (batch) ตามเกณฑ์ของทุน พร้อมส่งอัปเดตผ่าน WebSocket ให้หน้าติดตามสถานะฝั่งนักศึกษาเปลี่ยนตามทันที" },
        ],
        flowKicker: "WORKFLOW ของระบบย่อย",
        flowTitle: "ขั้นตอนการทำงานของระบบข่าวสารและคัดกรอง",
        flows: [
          { t: "เผยแพร่และจัดการข่าวทุน", d: "แอดมินสร้างข่าวที่เชื่อมกับโครงการทุน แนบไฟล์ จัดการสถานะสาธารณะ/จัดเก็บ และค้นหาหรือกรองรายการข่าวได้" },
          { t: "ค้นหา อ่าน และกดถูกใจข่าว", d: "นักศึกษาดูข่าวทุนที่เปิดรับ อ่านรายละเอียดเงื่อนไข และกดถูกใจเก็บไว้ติดตามต่อ" },
          { t: "คัดกรองอัตโนมัติและตรวจอนุมัติ", d: "ระบบคัดกรองอัตโนมัติตรวจคุณสมบัติทั้งรายคนและแบบกลุ่ม ส่วนเจ้าหน้าที่ตรวจรายการที่รอพิจารณาและอนุมัติหรือปฏิเสธพร้อมเหตุผล" },
          { t: "ติดตามสถานะแบบเรียลไทม์", d: "WebSocket ส่งผลคัดกรองไปที่หน้าไทม์ไลน์ของนักศึกษาทันที หากผ่านจะปลดล็อกขั้นตอนอัปโหลดเอกสาร หากไม่ผ่านจะแสดงเหตุผลชัดเจน" },
        ],
      },
    },
  },
};
