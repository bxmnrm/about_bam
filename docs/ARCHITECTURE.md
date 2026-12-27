# โครงสร้างโปรเจกต์ (`about_bam`)

เอกสารนี้สรุปภาพรวมการทำงานและหน้าที่ของไฟล์สำคัญทั้งหมดใน `frontend/` เพื่อให้ง่ายต่อการอ่านและแก้ไขในอนาคต

---

## 1. ภาพรวม Flow การทำงาน

```mermaid
flowchart TD
    A["frontend/app/*<br/>(Next.js routes & layout)"] --> B["frontend/components/themed-shell.tsx<br/>(Shell + ปุ่มสลับภาษา/ธีม)"]
    A --> C["frontend/components/pages/*.tsx<br/>(Wrapper แต่ละหน้า)"]
    B --> C
    C --> D["frontend/components/themed.tsx<br/>(createThemed)"]
    D -->|"draft1 (default · eager)"| T1["themes/draft1/*<br/>(Pastel)"]
    D -->|"draft2 (lazy)"| T2["themes/draft2/*<br/>(Slide)"]
    D -->|"draft3 (lazy)"| T3["themes/draft3/*<br/>(Minimal)"]
    T1 & T2 & T3 --> L["frontend/lib/*<br/>(ข้อความ & ข้อมูลโปรเจกต์ 2 ภาษา)"]
    T1 & T2 & T3 --> CS["components/case-study.tsx<br/>(เนื้อหา Case Study กลาง)"]
```

จำง่ายๆ:
- **`app/`** — ผูก URL route, metadata, global CSS และ API route
- **`components/`** — ตัวกลางจัดการธีม/ภาษา, `createThemed`, และ shared UI
- **`themes/`** — หน้าตา (UI, CSS, animation) ที่แยกกันของทั้ง 3 ธีม
- **`lib/`** — เนื้อหา/ข้อมูล 2 ภาษา (`en` / `th`) และ helper ฝั่ง backend (`/api/contact`)

---

## 2. รายละเอียดแต่ละโฟลเดอร์และไฟล์

### `frontend/app/` — Routes & Layout
| ไฟล์ | หน้าที่ |
|---|---|
| `layout.tsx` | Root layout, โหลดฟอนต์ (`IBM Plex Sans` + `Thai`), ใส่ `metadata`, script ตั้งค่าเริ่มต้น `data-theme="draft1"` และ `lang="en"` กันกระพริบ, ครอบด้วย `LanguageProvider` → `ThemeProvider` → `ThemedShell` |
| `globals.css` | CSS กลางของทั้งเว็บ |
| `preflight-scoped.css` | CSS reset แบบจำกัด scope |
| `icon.svg` | Favicon ของเว็บ |
| `page.tsx` | หน้า `/` (เรียก `components/pages/home.tsx`) |
| `about/page.tsx` | หน้า `/about` |
| `skills/page.tsx` | หน้า `/skills` |
| `experience/page.tsx` | หน้า `/experience` |
| `projects/page.tsx` | หน้า `/projects` |
| `projects/[slug]/page.tsx` | หน้า `/projects/:slug` (Case Study รายโปรเจกต์) |
| `contact/page.tsx` | หน้า `/contact` |
| `api/contact/route.ts` | Backend API รับฟอร์มติดต่อ (`POST /api/contact`) แล้วส่งอีเมลผ่าน Resend |

---

### `frontend/components/` — ส่วนกลาง & ระบบธีม/ภาษา
| ไฟล์ | หน้าที่ |
|---|---|
| `theme-provider.tsx` | เก็บ state ธีมปัจจุบัน (`draft1` / `draft2` / `draft3`), ค่าเริ่มต้น `DEFAULT_THEME = "draft1"`, บันทึกลง `localStorage`, และทำ View Transition animation ตอนสลับธีม |
| `theme-switcher.tsx` + `.module.css` | ปุ่มลอยสำหรับเลือกสลับธีม (trigger preload ธีมอื่นเมื่อ hover/focus) |
| `language-provider.tsx` | เก็บ state ภาษาปัจจุบัน (`en` / `th`) และบันทึกลง `localStorage` |
| `lang-switcher.tsx` | ปุ่มลอยสำหรับสลับภาษา EN/TH |
| `themed-shell.tsx` | โครงหลักที่ครอบทุกหน้า: แสดง `SiteLayoutThemed` + dock ปุ่มสลับภาษาและธีม |
| `floating-controls.module.css` | สไตล์ของ dock ปุ่มลอยมุมจอ |
| `themed.tsx` | ฟังก์ชัน `createThemed` — เลือก render คอมโพเนนต์ตามธีมปัจจุบัน โดย bundle `draft1` แบบ **eager** (ไม่กระพริบตอนเปิดเว็บ) และแยก bundle `draft2`/`draft3` แบบ **lazy** (preload ตอนเบราว์เซอร์ว่าง) |
| `case-study.tsx` | คอมโพเนนต์แสดงเนื้อหา Case Study กลางที่ทั้ง 3 ธีมใช้ร่วมกัน (รับ `project` + `styles` ของแต่ละธีม) |
| `pages/*.tsx` | Wrapper ของแต่ละหน้า (`home`, `about`, `skills`, `experience`, `projects`, `project-detail`, `contact`, `site-layout`) ที่เชื่อม route ใน `app/` เข้ากับ `themes/draft1\|2\|3` ผ่าน `createThemed` |

---

### `frontend/lib/` — ข้อมูลและเนื้อหา 2 ภาษา
| ไฟล์ | หน้าที่ |
|---|---|
| `content.ts` | ข้อความทั้งหมดของเว็บ (`siteContent.en` / `siteContent.th`) ใช้ร่วมกันทุกหน้าในทั้ง 3 ธีม (เมนู, หน้าแรก, About, Skills, Experience, Contact) |
| `projects.ts` | ข้อมูลหลักของโปรเจกต์ทั้ง 3 ชิ้น (ภาษาอังกฤษเป็นฐาน + slug, รูปปก, tech stack, accent color) |
| `project-content.ts` | คำแปลภาษาไทยของข้อมูลโปรเจกต์ (`projectTranslations.th`) + เนื้อหาหน้ารายละเอียด Case Study ทั้ง 2 ภาษา |
| `use-projects.ts` | React hook ที่คืนรายการโปรเจกต์ตามภาษาปัจจุบัน (ถ้าเป็น `th` จะเอาคำแปลมาทับค่าจาก `projects.ts` ให้อัตโนมัติ) |

---

### `frontend/lib/contact/` — Helper ของ Contact API
| ไฟล์ | หน้าที่ |
|---|---|
| `messages.ts` | ข้อความ error 2 ภาษา (`en` / `th`) สำหรับ `/api/contact` |
| `rate-limit.ts` | `getClientIp` และ `checkRateLimit` (จำกัด 3 ครั้ง / 10 นาที ต่อ IP ผ่าน Upstash Redis REST API แบบ atomic Lua script พร้อมแฮช IP ด้วย SHA-256 และ fallback เป็น in-memory `Map` อัตโนมัติ) |
| `security.ts` | ชุดป้องกันความปลอดภัยของฟอร์มติดต่อ (ดูหัวข้อที่ 3) |

---

### `frontend/themes/` — UI ของแต่ละธีม (3 สไตล์)
| ธีม | สไตล์ | ไฟล์เฉพาะของธีม |
|---|---|---|
| `draft1/` (default) | Fresh Pastel แนวตั้ง | `main_page/landing-motion.tsx`, `app/projects/project-stack.tsx`, `components/project-card.tsx` |
| `draft2/` | Horizontal Slide | `main_page/project-motion.tsx`, `components/walking-girl.tsx`, `app/inner-page.module.css` |
| `draft3/` | Minimal Editorial | `app/about/about.module.css`, `app/skills/skills.module.css`, `app/contact/contact-form.tsx`, `app/contact/contact.module.css`, `app/inner-page.module.css` |

ทุกธีมมีโครง `main_page/` (home + site-layout) และ `app/` (about, skills, experience, projects/[slug], contact) ของตัวเอง แต่ใช้ข้อมูลจาก `frontend/lib/` และเนื้อหา case study จาก `frontend/components/case-study.tsx` ร่วมกัน

---

## 3. Flow ความปลอดภัยของ `POST /api/contact`

1. ตรวจ `Sec-Fetch-Site` และ `Origin` (กัน CSRF / cross-site request)
2. ตรวจ `Content-Type` ต้องเป็น `application/json` และขนาดไม่เกิน `16 KB`
3. ตรวจ honeypot field (`website`) — ถ้าบอทกรอกมา ให้แกล้งตอบ `{ ok: true }` แล้วทิ้ง
4. Sanitize ข้อความด้วย `sanitizeText` (ลบอักขระล่องหน BiDi และ control chars)
5. Validate ชื่อ, อีเมล, ความยาวข้อความ (10–4000 ตัวอักษร)
6. สแกน phishing ด้วย `scanForPhishing` (บล็อก `javascript:`/`vbscript:`/`file:`/`data:text/html`, ลิงก์ปลอม `@`, และจำกัดไม่เกิน 5 ลิงก์) พร้อม defang ลิงก์เป็น `hxxps://...[.]...`
7. เช็ก rate limit (3 ครั้ง / 10 นาที ต่อ IP ผ่าน Upstash Redis REST API หรือ fallback เป็น in-memory `Map` หากไม่ได้ตั้งค่า env)
8. ตรวจ Cloudflare Turnstile CAPTCHA และ `hostname` (ทำงานเมื่อตั้ง `TURNSTILE_SECRET_KEY`)
9. ตรวจ DNS MX record ของโดเมนอีเมลผู้ส่ง (`hasValidMxRecord`)
10. ส่งอีเมลแบบ plain text ผ่าน Resend API พร้อมแนบแถบเตือน `[Security]` / `[Link Alert]`

นอกจากนี้ `frontend/next.config.ts` ยังตั้ง Security Headers ระดับแอปทั้งหมดไว้ด้วย (`Content-Security-Policy` แยกสำหรับหน้าเว็บและ `.pdf`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `Permissions-Policy`, และปิด `X-Powered-By`)

---

## 4. คู่มือแก้ของยอดฮิต (Quick Guide)

| อยากทำอะไร | แก้ที่ไหน |
|---|---|
| แก้ข้อความ/คำแปลทั่วไป | `frontend/lib/content.ts` |
| แก้ข้อมูลโปรเจกต์ / Case Study | `frontend/lib/projects.ts` (EN) และ `frontend/lib/project-content.ts` (TH + รายละเอียด) |
| แก้หน้าตาของธีมใดธีมหนึ่ง | `frontend/themes/draft1/`, `draft2/`, หรือ `draft3/` |
| เปลี่ยนธีมเริ่มต้น (default) | แก้ให้ตรงกันทั้ง 3 จุด: `components/theme-provider.tsx`, `app/layout.tsx`, และ `components/themed.tsx` + `components/pages/*.tsx` |
| แก้ logic การรับส่งอีเมล/กันสแปม | `frontend/app/api/contact/route.ts` และ `frontend/lib/contact/*` |

> **หมายเหตุหลังแก้โค้ดเยอะๆ:** รัน `trail build` เพื่ออัปเดต context graph ใน `.trail/cache/` ให้ตรงกับโครงสร้างไฟล์ล่าสุดก่อน commit (และรัน `trail check` หากมี learnings ที่เกี่ยวข้อง)

