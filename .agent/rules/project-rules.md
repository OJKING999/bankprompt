# BANKPROMPT Project Rules

## 1. Project Scope & Isolation
- This rule set applies strictly to the `bankprompt` project (`index.html`, `styles.css`, `script.js`, and assets inside `bankprompt`).
- **Strict Isolation:** NEVER modify, delete, or alter any files in `OJBANK` or `OJ1NTELLIGENCE`.

## 2. Target Audience & Copywriting
- **Target Audience:**
  1. คนที่อยากเริ่ม Tracking เงินและดูพอร์ตลงทุน/สินทรัพย์รายตัว
  2. เจ้าของร้าน (ร้านเจ้าของคนเดียว และร้านที่มีทีม/กำลังขยายระบบ)
- **Forbidden Terms:** Do NOT use `"นักเรียน"`, `"นักศึกษา"`, `"วัยเรียน"`, `"ชานม"`, `"Dime!"`, `"KYD"`, `"490฿"`, `"อัปเดตสด"`, or outdated package names anywhere on the site (including headings, body copy, badges, FAQ, and meta tags).
- **Scannable Mobile Copy:** Break long 3–4 line blocks into concise sentences or short bullet points so mobile visitors can scan comfortably without dense walls of text.
- **Consistent System Terminology:** Use `"ซิงก์ Drive & Sheets"` for the preview sync badge and concise workflow titles (e.g., `"ล็อกอิน & สแกน PromptPay"`).
- **Natural Thai Contact Copy:** Use natural Thai labels for contacting the creator (e.g., `"ทักคุยผู้สร้าง"`, `"ติดต่อผู้สร้าง"`, `"ช่องทางติดต่อโดยตรง"`, `"อีเมลสำหรับติดต่อ"`, `"เปิดแอปอีเมล"`, `"คัดลอกอีเมล"`). Avoid stiff English labels in the creator-contact flow.

## 3. Visual Direction & Design Tokens (Mobile-First)
- **Inspiration:** Crisp Dribbble Fintech Bento Grid — clean card hierarchy, generous whitespace, prominent tabular numbers (`font-variant-numeric: tabular-nums`), sharp borders, and Mobile-First overflow protection (`min-width: 0` on grid/flex children).
- **Core Palette:**
  - White (Canvas): `#FFFFFF`
  - Dark Yellow / Gold (Primary Accent / CTA): `#E0A100` / `#EAB308` (Hover: `#C98E00`)
  - Black (Primary Ink / Featured Surface): `#0E0E0E` (Pitch-Black Preview Shell: `#080808`)
  - Soft Surface / Borders: `#F6F6F3`, `#E5E5DE`
  - Semantic Fintech Accents (for directional numbers): Green `#10B981` / `#34D399`, Red `#EF4444` / `#F87171`

## 4. Typography & Bilingual (EN / TH) Rules
- **Bilingual Default & Switcher:**
  - **Default Language:** English (`<html lang="en">`) on first visit.
  - **Persistence:** Store user selection in `localStorage` under key `bp_lang` (`"en"` or `"th"`), updating `<html lang>`, `document.title`, meta description, and all `data-i18n` / `data-i18n-html` / `data-i18n-aria` nodes instantaneously without page reload.
  - **Top-Right Switcher:** Compact pill button (`#lang-toggle`) with inline SVG Globe icon + short code (`EN` / `TH`) placed next to the primary CTA in the Top Bar, responsive down to 320px without crowding.
- **Headings (`h1`, `h2`, section titles, modal titles):**
  - English (`html[lang="en"]`): `Plus Jakarta Sans` (`--font-display-en`) with crisp tight tracking (`-0.025em`) and `line-height: 1.22`–`1.26`.
  - Thai (`html[lang="th"]`): `Mali` (`--font-display-th`) with generous Thai-friendly `line-height: 1.45`–`1.55` so upper/lower Thai vowels and tone marks never collide.
- **Body Copy:** Use `IBM Plex Sans Thai` + `Plus Jakarta Sans` (`--font-sans`) with `line-height: 1.6` for crisp, airy readability on both mobile and desktop.
- **Numbers, Tickers & Mono Labels:** Use `Plus Jakarta Sans` (with `tabular-nums`) for large numeric KPIs and `IBM Plex Mono` (`--font-mono`) for badges, stock tickers, percentages, and technical labels.

## 5. Hero Section & Interactive Preview Specification
- **Hero Left:**
  - Short, sharp headline introducing `bankprompt.`
  - Official Brand Intro copy: `"bankprompt. พื้นที่รวมเว็บแอปแยกอิสระที่ออกแบบมาเพื่อให้ชีวิตและการจัดการเงินของคุณสะดวกขึ้นในทุกๆ วัน เปิดตัวด้วยโปรดักต์แรกที่ช่วย Track รายรับ-รายจ่ายและติดตามพอร์ตลงทุน แบบเข้าใจง่าย ครบจบในจอเดียว ใช้งานลื่นได้ทั้งบนมือถือและคอมพิวเตอร์ พร้อมเก็บข้อมูลไว้บน Drive ส่วนตัวของคุณเอง"`
  - Primary Dark Yellow (`#E0A100`) CTA button
  - Natural Thai `"ทักคุยผู้สร้าง →"` button opening the Contact Modal (`Thaweesak.prom@gmail.com`)
- **Hero Right (Pitch-Black Fintech Preview — 2 Switchable Views):**
  - Styled in pitch black (`#080808`) with thin subtle borders, gold accents (`#E0A100` / `#EAB308`), and green/red directional numbers.
  - **View 1 — ภาพรวมการเงิน & หมวดหมู่:**
    - Summary cards: ยอดเงินคงเหลือ (เงินสด/เงินโอน), รายรับเดือนนี้, รายจ่ายเดือนนี้, กระแสเงินสดสุทธิ
    - Category Breakdown (%) donut chart paired with category list, percentages, and proportion bars
  - **View 2 — พอร์ตการลงทุน:**
    - Summary cards: การเปลี่ยนแปลงรายวัน, กำไร/ขาดทุน, เงินลงทุนรวม, ผลตอบแทนตั้งแต่เริ่มต้น, อัตราแลกเปลี่ยน
    - Asset Allocation donut chart paired with individual asset holdings (`NVDA`, `AAPL`, `PTT.BK`)
  - **No "บันทึกล่าสุด" Tab:** แอป `Track & Invest` ไม่มีแท็บ `"บันทึกล่าสุด"` ในหน้า Preview หรือหน้าหลัก เพื่อคงหน้าจอให้กระชับและโฟกัสเฉพาะ **ภาพรวมการเงิน** กับ **พอร์ตการลงทุน** เท่านั้น
  - **Bottom Action:** Realistic `"+ บันทึกรายการใหม่"` gold button at the bottom of the preview shell.
  - **Mobile Overflow Safety:** Must never overflow horizontally on mobile screens (320px–390px).

## 6. Standalone Packages Structure
All packages are independent Standalone WebApps:
1. **01 — Track & Invest (Active):**
   - ราคาปกติ `99 บาท / 30 วัน` — โปรโมชันลดพิเศษเหลือ `49 บาท / 30 วัน` ถึงสิ้นปีหน้า (`31 ธ.ค. 2569 / 2027`) • ไม่มีตัดบัตรอัตโนมัติ
   - สำหรับคนที่อยากเริ่ม Tracking เงินและดูพอร์ตหุ้น/สินทรัพย์รายตัว
   - เก็บข้อมูลบน Google Drive / OneDrive ส่วนตัว (รองรับ Google Sheets / Google Finance)
   - ปักหมุดลงหน้าจอมือถือ (Add to Home Screen) ใช้งานได้เหมือนแอป
   - **Roadmap (Not Active Yet):** ในอนาคตจะมีการเพิ่มตัวเลือกโปรเหมาจ่าย `3 / 6 / 12 เดือน` (ยังไม่เปิดใช้งานในรอบนี้)
2. **02 — Solo Shop (Coming Soon):** ไม่แสดงตัวเลขราคา (แสดง `เร็วๆ นี้` และ `aria-disabled="true"`)
   - สำหรับร้านเจ้าของคนเดียว (อาหาร / เสื้อผ้า / ร้านเล็ก)
   - เน้น POS กดขายไว แยกเงินร้าน และงบกำไรขาดทุน (P&L)
3. **03 — Team & Scale (Coming Soon):**
   - สำหรับร้านที่มีลูกน้องหรือขยายระบบ
   - แยกแอปฝั่งพนักงานรับออเดอร์ ระบบบัญชีเต็มรูปแบบ และรองรับการเชื่อมเดลิเวอรีในอนาคต

## 7. Preserved Interactive Flows
- **PromptPay Payment Modal (2-Step):**
  - Step 1: Email login (Google quick option or manual email)
  - Step 2: PromptPay QR (`064-723-8802`, ธนาคารกสิกรไทย, EMVCo CRC16-CCITT), copy number, save QR SVG, slip upload, and submit confirmation
- **Contact Creator Modal (`ติดต่อผู้สร้าง`):**
  - Displays `Thaweesak.prom@gmail.com` clearly with `"เปิดแอปอีเมล"` (`mailto:`) and `"คัดลอกอีเมล"` buttons
- **FAQ Accordion:** Clean accessible expand/collapse interaction
