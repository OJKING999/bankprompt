# BANKPROMPT Project Rules

## 1. Project Scope & Isolation
- This rule set applies strictly to the `bankprompt` project (`index.html`, `styles.css`, `script.js`, and assets inside `bankprompt`).
- **Strict Isolation:** NEVER modify, delete, or alter any files in `OJBANK` or `OJ1NTELLIGENCE`.

## 2. Target Audience & Copywriting
- **Target Audience:**
  1. คนที่อยากเริ่ม Tracking เงินและดูพอร์ตหุ้น/สินทรัพย์รายตัว
  2. เจ้าของร้าน (ร้านเจ้าของคนเดียว และร้านที่มีทีม/กำลังขยายระบบ)
- **Forbidden Terms:** Do NOT use the words `"นักเรียน"`, `"นักศึกษา"`, or `"วัยเรียน"` anywhere on the site (including headings, body copy, badges, FAQ, and meta tags).
- **Brand Voice:** Short, crisp, trustworthy Fintech tone. Highlight data ownership (Google Drive / OneDrive, Google Sheets / Google Finance) and transparent 30-day prepaid pricing with no auto-renewing credit card charges.

## 3. Visual Direction & Design Tokens (Mobile-First)
- **Inspiration:** Crisp Dribbble Fintech Bento Grid — clean card hierarchy, generous whitespace, prominent tabular numbers (`font-variant-numeric: tabular-nums`), sharp borders, and Mobile-First responsiveness.
- **Core Palette:**
  - White (Canvas): `#FFFFFF`
  - Dark Yellow (Primary Accent / CTA): `#E0A100` (Hover: `#C98E00`)
  - Black (Primary Ink / Featured Surface): `#0E0E0E`
  - Soft Surface / Borders: `#F6F6F3`, `#E6E6E0`
  - Semantic Fintech Accents (for app preview numbers): Green `#10B981`, Red `#EF4444`

## 4. Typography Rules
- **Headings Only (`h1`, `h2`, section titles):** Use `Mali` (`--font-display`) with generous Thai-friendly line-height (`1.45`–`1.5`) so upper/lower Thai vowels and tone marks never collide.
- **Body Copy:** Use `IBM Plex Sans Thai` + `Plus Jakarta Sans` (`--font-sans`) for crisp readability.
- **Numbers, Tickers & Mono Labels:** Use `Plus Jakarta Sans` (with `tabular-nums`) for large numeric KPIs and `IBM Plex Mono` (`--font-mono`) for badges, stock tickers, percentages, and technical labels.

## 5. Hero Section Specification
- **Hero Left:**
  - Short, sharp headline introducing `bankprompt.`
  - Subtitle tailored for people starting to track money & stock portfolios, plus shop owners
  - Primary Dark Yellow (`#E0A100`) CTA button
  - Direct `"คุยกับผู้สร้าง"` link opening the Contact Modal (`Thaweesak.prom@gmail.com`)
- **Hero Right (Bento Preview — Inspired by OJBANK):**
  - Interactive Bento Grid preview showing:
    - Cash & Transfer balances (ยอดเงินสด / เงินโอน)
    - Spending summary & category breakdown (รายจ่าย)
    - Individual stock portfolio (พอร์ตหุ้นรายตัว: ต้นทุน, กำไร/ขาดทุน, รวมพอร์ต) synced via Google Sheets / Google Finance in the user's own Drive

## 6. Standalone Packages Structure
All packages are independent Standalone WebApps:
1. **01 — Track & Invest (Active):** `49 บาท / 30 วัน`
   - สำหรับคนที่อยากเริ่ม Tracking เงินและดูพอร์ตหุ้น/สินทรัพย์รายตัว
   - เก็บข้อมูลบน Google Drive / OneDrive ส่วนตัว (รองรับ Google Sheets / Google Finance)
   - ปักหมุดลงหน้าจอมือถือ (Add to Home Screen) ใช้งานได้เหมือนแอป
2. **02 — Solo Shop (Coming Soon):** `199 บาท / 30 วัน`
   - สำหรับร้านเจ้าของคนเดียว (อาหาร / เสื้อผ้า / ร้านเล็ก)
   - เน้น POS กดขายไว แยกเงินร้าน และงบกำไรขาดทุน (P&L)
3. **03 — Team & Scale (Coming Soon):**
   - สำหรับร้านที่มีลูกน้องหรือขยายระบบ
   - แยกแอปฝั่งพนักงานรับออเดอร์ ระบบบัญชีเต็มรูปแบบ และรองรับการเชื่อมเดลิเวอรีในอนาคต

## 7. Preserved Interactive Flows
- **PromptPay Payment Modal (2-Step):**
  - Step 1: Email login (Google quick option or manual email)
  - Step 2: PromptPay QR (`064-723-8802`, Kasikornbank, EMVCo CRC16-CCITT), copy number, save QR SVG, slip upload, and submit confirmation
- **Contact Creator Modal (`คุยกับผู้สร้าง`):**
  - Direct email `Thaweesak.prom@gmail.com` with `mailto:` button and copy-to-clipboard action
- **FAQ Accordion:** Clean accessible expand/collapse interaction
