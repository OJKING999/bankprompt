const initBankpromptApp = () => {
  // =========================================================================
  // Bilingual Dictionary (Default: English "en" | Switchable: Thai "th")
  // =========================================================================
  const LANG_STORAGE_KEY = "bp_lang";

  const I18N = {
    en: {
      page_title: "bankprompt. — B-Money & Standalone Personal Finance Web Apps",
      page_desc:
        "bankprompt. is a collection of standalone web apps designed to make daily life and money management effortless. Start with B-Money: one-time 199฿ lifetime promo (regularly 299฿), valid until Dec 31, 2027.",
      brand_home_aria: "bankprompt. Home",
      nav_aria: "Main navigation",
      nav_packages: "Packages",
      nav_how: "How it works",
      nav_faq: "FAQ",
      nav_cta: "Get Started",
      lang_code: "EN",
      lang_toggle_aria: "Switch language to Thai",

      hero_eyebrow: "STANDALONE WEBAPP COLLECTION • STORED ON YOUR DRIVE",
      hero_headline: "Standalone web apps<br>built to simplify daily life<br>and tracking in one screen",
      hero_intro_1:
        '<strong>bank<span class="hero__brand-dot">prompt</span>.</strong> is a collection of standalone products so you only pick what you need — no app store download, no card lock-in. Starting with <strong>Product 01: B-Money</strong>.',
      hero_product_bridge: "Product 01: B-Money — One-time 199฿ for lifetime access",
      hero_cta: "Start B-Money (199฿ Lifetime)",
      hero_try_cta: "Try Free (15 entries)",
      hero_contact: "Contact Creator",

      preview_product_tag: "Product 01 • B-Money (Active Now)",
      preview_aria: "B-Money App Preview",
      preview_privacy_aria: "Toggle privacy mode",
      preview_sync: "Drive & Sheets Sync",
      preview_tabs_aria: "Switch preview views",
      preview_tab_dashboard: "Dashboard",
      preview_tab_accounts: "Accounts",
      preview_tab_credit: "Pending Credit",

      kpi_balance_label: "Bank Balance",
      kpi_balance_meta: "2 Bank Accounts",
      kpi_cash_label: "Cash Wallet",
      kpi_cash_meta: "In +5,000 • Out 1,580",
      kpi_credit_label: "Credit Debt",
      kpi_credit_meta: "Pending Cycle 17–18",
      kpi_net_label: "Net Cashflow",
      kpi_net_meta: "Income 38,500 • Spend 22,080",

      cat_title: "Category Breakdown (%)",
      cat_total_label: "Total Spend",
      cat_food: "Food & Drinks",
      cat_bills: "Essentials & Bills",
      cat_transport: "Transport & Fuel",
      cat_other: "Others",

      acc_total_bank: "Total Bank",
      acc_total_credit: "Credit Pending",
      acc_net_pos: "Net Position",
      acc_list_title: "Accounts & Wallets",
      acc_transfer_badge: "Transfer-Safe",
      acc_main_name: "Main Bank Account",
      acc_main_sub: "Daily Spending & Salary",
      acc_save_name: "Savings Reserve",
      acc_save_sub: "Emergency & Goals",
      acc_cash_name: "Cash Wallet",
      acc_cash_sub: "Tracked Separately from Bank",
      acc_card_name: "Primary Credit Card",
      acc_card_sub: "Unpaid Current Cycle",

      cre_pending_label: "Pending Credit Total",
      cre_cycle_pill: "Cycle 17–18 • 3 Items",
      cre_pending_meta: "Ready for batch bill settlement",
      cre_breakdown_title: "Pending Breakdown",
      cre_status_pill: "Unpaid",
      cre_item1_name: "Online Shopping",
      cre_item1_sub: "Card • 14 Dec",
      cre_item2_name: "Dining & Coffee",
      cre_item2_sub: "Card • 11 Dec",
      cre_item3_name: "Subscriptions & Bills",
      cre_item3_sub: "Card • 05 Dec",
      cre_no_double_note:
        "Zero double-counting: paying your credit bill never inflates monthly spend.",
      preview_add_btn: "New Entry",

      pkg_kicker: "STANDALONE APPS • INDEPENDENT MODULES",
      pkg_title: "Choose the app that fits your goals",
      pkg_desc:
        "Every app works independently with no forced bundles. Start with our first live app today.",
      highlights_aria: "Core highlights",
      hl_drive:
        "<strong>Personal Google Drive / OneDrive</strong> — Sync with your own Google Sheets &amp; Local Backup. You own 100% of your data.",
      hl_lifetime:
        "<strong>Pay Once, Use for Life</strong> — PromptPay one-time payment, no recurring fees, free bug fixes, and E-Receipt sent to your email.",

      badge_active: "Active Now",
      pkg1_regular_aria: "Regular price 299 THB",
      pkg1_unit: "THB • One-time payment",
      pkg1_promo:
        "Regular 299฿ • Promo 199฿ valid until Dec 31, 2027 • Lifetime access",
      pkg1_summary:
        "For anyone who wants clear control over bank accounts, cash wallet, credit card bills, and monthly cashflow in one screen.",
      pkg1_f1: "Track multiple bank accounts, cash wallet, and inter-account transfers cleanly",
      pkg1_f2: "Manage pending credit card bills & batch settlements with zero double-counting",
      pkg1_f3: "Lifetime access (one-time payment) with free bug fixes, Privacy Mode & PIN Lock",
      pkg1_f4: "100% private Google Drive / Local backup + Add to Home Screen (PWA)",
      pkg1_cta: "Get B-Money Lifetime — 199฿ (Reg. 299฿)",
      pkg1_try_cta: "Try Free (15 entries)",

      soon_price_label: "In Development",
      soon_details_locked: "Details revealed soon",
      soon_btn: "In Development — Coming Soon",
      pkg2_summary:
        "Built for solo business owners (food, apparel, small shops) — fast POS checkout, separate shop cashflow, and clear P&L.",
      pkg2_f1: "Fast POS checkout for cash & bank transfers, in-store and online",
      pkg2_f2: "Keep shop finances separate from personal money with inventory purchase logs",
      pkg2_f3: "Automatic Profit & Loss (P&L) summaries with Excel / CSV export",

      pkg3_summary:
        "For growing shops with staff — dedicated staff order app, full accounting & tax workflows, and future delivery integrations.",
      pkg3_f1: "Separate staff order-taking app with role-based access",
      pkg3_f2: "Full accounting and tax documentation for growing teams",
      pkg3_f3: "Ready for future food & parcel delivery integrations",

      steps_title: "Get started in 3 simple steps",
      step1_title: "Pick your active app",
      step1_desc:
        "Start with B-Money — one-time 199฿ promo (regularly 299฿), valid until Dec 31, 2027.",
      step2_title: "Log in & Scan PromptPay",
      step2_desc:
        "Pay once via PromptPay to unlock your lifetime license — no recurring charges, with E-Receipt by email.",
      step3_title: "Connect Drive & Pin to Home Screen",
      step3_desc:
        "Sync with Google Drive or Local Backup and tap Add to Home Screen — use across devices anytime.",

      faq_title: "Frequently Asked Questions",
      faq1_q: "Which app is available now? When are Solo Shop and Team & Scale launching?",
      faq1_a1:
        "<strong>B-Money (Active Now):</strong> One-time lifetime purchase at 199฿ promo (regularly 299฿), valid until Dec 31, 2027.",
      faq1_a2:
        "<strong>Solo Shop &amp; Team &amp; Scale:</strong> Currently in development and rolling out soon.",
      faq2_q: "How do I pay and unlock my lifetime license? Are bug fixes included?",
      faq2_a1: "Log in with your email, scan the PromptPay QR, and upload your transfer slip.",
      faq2_a2: "One-time payment unlocks lifetime access tied to your email — zero recurring charges and free bug-fix updates.",
      faq2_a3: "An E-Receipt is sent directly to your email after verification.",
      faq3_q: "What happens if I switch phones or use multiple devices?",
      faq3_a:
        "Not at all. Your lifetime license stays tied to your email, and 100% of your data lives in your personal Google Drive / OneDrive. Just sign in on any device and reconnect Drive.",
      faq4_q: "How does B-Money handle credit cards, cash wallet, and privacy?",
      faq4_a1: "Separates Bank Accounts, Cash Wallet, and Pending Credit bills with zero double-counting when you pay your card.",
      faq4_a2: "Includes one-tap Privacy Mode (*****), 4-digit PIN Lock, and Dark/Light themes.",
      faq4_a3: "Gives you Category Breakdown (%) and Monthly/Yearly Cashflow Trends synced to your own Drive or Local Backup.",
      faq5_q: "Do I need to download an app from the App Store or Play Store?",
      faq5_a:
        "No download required. Open it in Safari or Chrome on iOS/Android and tap Add to Home Screen for a full-screen native app experience.",

      footer_tagline:
        "Standalone web apps for personal finance and shops — 100% stored on your own Drive.",
      footer_cta_label: "Start B-Money or reach out directly",
      footer_btn_packages: "View Packages",
      footer_btn_contact: "Contact Creator",
      footer_nav_aria: "Footer links",
      footer_nav_packages: "Packages",
      footer_nav_how: "How it works",
      footer_nav_faq: "FAQ",
      footer_nav_privacy: "Privacy Policy",

      privacy_page_title: "Privacy Policy — bankprompt. (B-Money)",
      privacy_page_desc:
        "Privacy Policy for B-Money and bankprompt. — Local-First financial tracking with optional least-privilege Google Drive backup (drive.file).",
      privacy_back: "Back to bankprompt.",
      privacy_eyebrow: "PRIVACY POLICY • B-MONEY & BANKPROMPT.",
      privacy_title: "Privacy Policy",
      privacy_subtitle:
        "Your financial records belong 100% to you. B-Money is built Local-First with optional, least-privilege Google Drive backup.",
      privacy_updated: "Last updated: December 23, 2026",
      privacy_s1_title: "1. Data Storage (Local-First)",
      privacy_s1_p1:
        "All financial records, accounts, categories, and settings you enter in <strong>B-Money</strong> are stored locally in your browser (<strong>Local-First</strong> via localStorage / IndexedDB).",
      privacy_s1_p2:
        "<strong>bankprompt.</strong> does <strong>NOT</strong> operate a central database storing your personal financial records, balances, or transaction history.",
      privacy_s2_title: "2. Google Drive Sync (<code>drive.file</code> Scope)",
      privacy_s2_p1:
        "If you choose to connect your Google Drive account for backup and cross-device sync, B-Money requests <strong>ONLY</strong> the least-privilege scope:",
      privacy_s2_p2:
        "This permission is used solely to create, read, and update B-Money's own backup file (<code>B-Money/b-money-backup.json</code>) inside your Google Drive. We <strong>never</strong> access, read, modify, or share any other files or folders in your Google Drive.",
      privacy_s3_title: "3. Google API Services User Data Policy",
      privacy_s3_p1:
        'B-Money\'s use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements:',
      privacy_s3_li1: "Data accessed via Google APIs is never sold to anyone.",
      privacy_s3_li2: "Data is never used for advertising, profiling, or marketing.",
      privacy_s3_li3: "Data is never transferred or shared with third parties.",
      privacy_s4_title: "4. Payments & Licensing",
      privacy_s4_p1:
        'B-Money offers a free trial (up to 15 entries) and an optional one-time PromptPay lifetime license. PromptPay payments and transfer slips are verified manually via our official Line OA (<a href="https://lin.ee/nshY7gv" target="_blank" rel="noopener noreferrer">https://lin.ee/nshY7gv</a>) or email (<a href="mailto:Thaweesak.prom@gmail.com">Thaweesak.prom@gmail.com</a>).',
      privacy_s5_title: "5. Data Deletion & User Control",
      privacy_s5_p1: "You remain in complete control of your data at all times:",
      privacy_s5_li1:
        "<strong>Disconnect Google Drive:</strong> You can disconnect Google Drive sync from B-Money Settings or revoke access anytime in your Google Account security settings.",
      privacy_s5_li2:
        "<strong>Delete Drive Backup:</strong> You can delete the <code>B-Money/b-money-backup.json</code> file directly from your Google Drive at any time.",
      privacy_s5_li3:
        "<strong>Reset Local Data:</strong> You can clear or reset all local financial records from B-Money Settings at any time.",
      privacy_s6_title: "6. Contact Us",
      privacy_s6_p1:
        'If you have any questions about this Privacy Policy or how B-Money handles data, please contact us via Line OA (<a href="https://lin.ee/nshY7gv" target="_blank" rel="noopener noreferrer">https://lin.ee/nshY7gv</a>) or email at <a href="mailto:Thaweesak.prom@gmail.com">Thaweesak.prom@gmail.com</a>.',

      modal_close_aria: "Close dialog",
      pay_modal_title_prefix: "Start",
      pay_pill_1: "01 Email Login",
      pay_pill_2: "02 PromptPay & Slip",
      pay_step1_desc:
        "Sign in with your email to link your lifetime license and receive your E-Receipt.",
      pay_google_btn: "Continue with Google",
      pay_or_email: "or enter your email (Google / Outlook)",
      pay_email_label: "Account Email",
      pay_next_btn: "Continue to Payment",
      pay_sum_email: "Account Email",
      pay_sum_app: "Selected App",
      pay_sum_amount: "Promo Amount",
      pay_currency: "THB",
      pay_sum_note:
        "Regular 299฿ • Promo 199฿ until Dec 31, 2027 • Lifetime license & free bug fixes",
      pay_bank_kicker: "PROMPTPAY • KASIKORNBANK",
      pay_bank_text: "PromptPay: <strong>064-723-8802</strong> • Kasikornbank",
      pay_copy_num: "Copy Number",
      pay_copied: "Copied ✓",
      pay_save_qr: "Save QR",
      pay_qr_hint: "Scan with any Thai banking app, then upload your slip below",
      pay_qr_saved: "QR image saved successfully",
      pay_slip_label: "Upload Transfer Slip",
      pay_slip_none: "No slip file selected",
      pay_slip_selected: "Selected file:",
      pay_back_btn: "Change Email",
      pay_confirm_btn: "Confirm Transfer",
      pay_submitted:
        "Slip received — ready to connect verification API and activate your lifetime license.",

      contact_kicker: "Direct Contact",
      contact_title: "Contact Creator",
      contact_desc:
        "Questions about B-Money, Solo Shop, Team & Scale, or feature ideas? Reach out directly via LINE below.",
      contact_email_label: "LINE Official",
      contact_open_mail: "Open LINE Chat",
      contact_copy_btn: "Copy LINE Link",
      contact_copied_btn: "Link Copied ✓",
      contact_copied_status: "LINE link copied"
    },
    th: {
      page_title: "bankprompt. — B-Money และเว็บแอปจัดการเงินส่วนบุคคล จบในมือคุณ",
      page_desc:
        "bankprompt. พื้นที่รวมเว็บแอปแยกอิสระที่ออกแบบมาเพื่อให้ชีวิตและการจัดการเงินของคุณสะดวกขึ้นในทุกๆ วัน เปิดตัวด้วย B-Money จ่ายครั้งเดียว 199฿ ใช้ได้ตลอดชีพ (ปกติ 299฿) ถึง 31 ธันวาคม 2027",
      brand_home_aria: "หน้าแรก bankprompt.",
      nav_aria: "เมนูหลัก",
      nav_packages: "แพ็กเกจ",
      nav_how: "วิธีเริ่มใช้",
      nav_faq: "คำถามที่พบบ่อย",
      nav_cta: "เริ่มต้นใช้งาน",
      lang_code: "TH",
      lang_toggle_aria: "สลับภาษาเป็นภาษาอังกฤษ",

      hero_eyebrow: "คลังเว็บแอปแยกอิสระ • เก็บข้อมูลบน Drive ส่วนตัว",
      hero_headline: "รวมเว็บแอปแยกชิ้น<br>ช่วยให้ชีวิตและการจัดการ<br>ง่ายขึ้นในจอเดียว",
      hero_intro_1:
        '<strong>bank<span class="hero__brand-dot">prompt</span>.</strong> คือเว็บที่รวมหลาย Products ไว้ให้คุณเลือกใช้เฉพาะตัวที่ใช่ ไม่ต้องโหลดแอป ไม่ผูกบัตร เริ่มต้นจาก <strong>Product แรก: B-Money</strong>',
      hero_product_bridge: "Product 01: B-Money — จ่ายครั้งเดียว 199฿ ใช้ได้ตลอดชีพ",
      hero_cta: "เริ่มใช้ B-Money (199฿ ตลอดชีพ)",
      hero_try_cta: "ทดลองใช้ฟรี 15 รายการ",
      hero_contact: "ทักคุยผู้สร้าง",

      preview_product_tag: "Product 01 • B-Money (พร้อมใช้งาน)",
      preview_aria: "ตัวอย่างหน้าจอแอป B-Money",
      preview_privacy_aria: "ซ่อนหรือแสดงตัวเลข (Privacy Mode)",
      preview_sync: "ซิงก์ Drive & Sheets",
      preview_tabs_aria: "สลับมุมมองตัวอย่างหน้าจอ",
      preview_tab_dashboard: "ภาพรวม",
      preview_tab_accounts: "บัญชีทั้งหมด",
      preview_tab_credit: "บิลบัตรเครดิต",

      kpi_balance_label: "ยอดเงินในบัญชี",
      kpi_balance_meta: "2 บัญชีธนาคาร",
      kpi_cash_label: "กระเป๋าเงินสด",
      kpi_cash_meta: "เข้า +5,000 • ออก 1,580",
      kpi_credit_label: "ยอดค้างบัตรเครดิต",
      kpi_credit_meta: "รอบบิล 17–18",
      kpi_net_label: "กระแสเงินสดสุทธิ",
      kpi_net_meta: "รับ 38,500 • จ่าย 22,080",

      cat_title: "สัดส่วนรายจ่าย • Category Breakdown (%)",
      cat_total_label: "รายจ่ายรวม",
      cat_food: "อาหารและเครื่องดื่ม",
      cat_bills: "ของใช้และบิล",
      cat_transport: "เดินทางและน้ำมัน",
      cat_other: "อื่นๆ",

      acc_total_bank: "เงินบัญชีรวม",
      acc_total_credit: "ค้างบัตรเครดิต",
      acc_net_pos: "ยอดสุทธิ",
      acc_list_title: "บัญชีและกระเป๋าเงิน",
      acc_transfer_badge: "โอนไม่นับซ้ำ",
      acc_main_name: "บัญชีธนาคารหลัก",
      acc_main_sub: "เงินเดือนและใช้จ่ายประจำวัน",
      acc_save_name: "บัญชีเงินออม",
      acc_save_sub: "เงินสำรองและเป้าหมาย",
      acc_cash_name: "กระเป๋าเงินสด",
      acc_cash_sub: "แยกยอดจากบัญชีธนาคารชัดเจน",
      acc_card_name: "บัตรเครดิตหลัก",
      acc_card_sub: "ยอดรอชำระรอบปัจจุบัน",

      cre_pending_label: "ยอดค้างบัตรเครดิตรวม",
      cre_cycle_pill: "รอบบิล 17–18 • 3 รายการ",
      cre_pending_meta: "พร้อมตัดจ่ายบิลแบบรวมรอบ",
      cre_breakdown_title: "รายการรอชำระ",
      cre_status_pill: "รอชำระ",
      cre_item1_name: "ช้อปปิ้งออนไลน์",
      cre_item1_sub: "รูดบัตร • 14 ธ.ค.",
      cre_item2_name: "อาหารและกาแฟ",
      cre_item2_sub: "รูดบัตร • 11 ธ.ค.",
      cre_item3_name: "ค่าบริการและบิลรายเดือน",
      cre_item3_sub: "รูดบัตร • 05 ธ.ค.",
      cre_no_double_note:
        "ไม่นับรายจ่ายซ้ำ: เมื่อตัดจ่ายบิลบัตรเครดิต ยอดค่าใช้จ่ายรายเดือนจะไม่บวมซ้ำ",
      preview_add_btn: "บันทึกรายการใหม่",

      pkg_kicker: "STANDALONE APPS • แยกอิสระตามการใช้งาน",
      pkg_title: "เลือกแพ็กเกจที่ตรงกับเป้าหมายของคุณ",
      pkg_desc:
        "ทุกแพ็กเกจแยกใช้งานอิสระ ไม่บังคับผูกซ้อนกัน เริ่มจากตัวที่พร้อมใช้ได้ทันที",
      highlights_aria: "จุดเด่นหลัก",
      hl_drive:
        "<strong>Google Drive / OneDrive ส่วนตัว</strong> — เชื่อม Google Sheets และสำรองข้อมูลในเครื่องเอง ข้อมูลอยู่กับคุณ 100%",
      hl_lifetime:
        "<strong>จ่ายครั้งเดียว ใช้ได้ตลอดชีพ</strong> — ชำระผ่าน PromptPay ไม่มีค่ารายเดือน พร้อมอัปเดตแก้บัคฟรีและ E-Receipt เข้าอีเมล",

      badge_active: "เปิดใช้งานแล้ว",
      pkg1_regular_aria: "ราคาปกติ 299 บาท",
      pkg1_unit: "บาท • จ่ายครั้งเดียว",
      pkg1_promo:
        "ราคาปกติ 299฿ • โปรโมชัน 199฿ ถึง 31 ธันวาคม 2027 • ใช้ได้ตลอดชีพ",
      pkg1_summary:
        "สำหรับคนที่อยากคุมเงินส่วนบุคคล แยกบัญชีธนาคาร เงินสด ยอดค้างบัตรเครดิต และกระแสเงินสดให้ชัดในจอเดียว",
      pkg1_f1: "แยกยอดหลายบัญชีธนาคาร กระเป๋าเงินสด และการโอนระหว่างบัญชีไม่นับซ้ำ",
      pkg1_f2: "จัดการยอดค้างบัตรเครดิตและตัดจ่ายรอบบิลอัตโนมัติ ไม่นับรายจ่ายซ้ำ",
      pkg1_f3: "จ่ายครั้งเดียวใช้ได้ตลอดชีพ พร้อมอัปเดตแก้บัคฟรี โหมดซ่อนตัวเลข และล็อก PIN",
      pkg1_f4: "เก็บข้อมูลบน Google Drive / สำรองในเครื่อง 100% พร้อมปักหมุดลงมือถือ (PWA)",
      pkg1_cta: "ซื้อ B-Money ตลอดชีพ 199฿ (ปกติ 299฿)",
      pkg1_try_cta: "ทดลองใช้ฟรี 15 รายการ",

      soon_price_label: "เร็วๆ นี้",
      soon_details_locked: "รายละเอียดเปิดเผยเร็วๆ นี้",
      soon_btn: "กำลังพัฒนา — ยังไม่เปิดใช้งาน",
      pkg2_summary:
        "สำหรับร้านเจ้าของคนเดียว (อาหาร / เสื้อผ้า / ร้านเล็ก) เน้น POS กดขายไว แยกเงินร้าน และงบกำไรขาดทุน (P&L)",
      pkg2_f1: "POS กดขายไว รับเงินสด-เงินโอน แยกหน้าร้านและออนไลน์",
      pkg2_f2: "แยกเงินร้านไม่ปนเงินส่วนตัว พร้อมจดต้นทุนซื้อของเข้าร้าน",
      pkg2_f3: "สรุปงบกำไรขาดทุน (P&L) และส่งออก Excel / CSV",

      pkg3_summary:
        "สำหรับร้านที่มีลูกน้องหรือกำลังขยายระบบ ครบทั้งฝั่งพนักงานและบัญชี",
      pkg3_f1: "แยกแอปฝั่งพนักงานรับออเดอร์หน้าร้าน",
      pkg3_f2: "ระบบบัญชีและเอกสารภาษีเต็มรูปแบบ",
      pkg3_f3: "รองรับการเชื่อมแพลตฟอร์มเดลิเวอรีในอนาคต",

      steps_title: "เริ่มใช้งานใน 3 ขั้นตอน",
      step1_title: "เลือกแพ็กเกจที่พร้อมใช้",
      step1_desc:
        "เริ่มที่ B-Money จ่ายครั้งเดียว 199฿ ตลอดชีพ (ปกติ 299฿) ถึง 31 ธันวาคม 2027",
      step2_title: "ล็อกอิน & สแกน PromptPay",
      step2_desc:
        "จ่ายครั้งเดียวผ่าน PromptPay เพื่อปลดล็อกสิทธิ์ตลอดชีพ ไม่มีค่ารายเดือน พร้อมรับ E-Receipt ทางอีเมล",
      step3_title: "เชื่อม Drive & ปักหมุดลงมือถือ",
      step3_desc:
        "ซิงก์ผ่าน Google Drive หรือสำรองในเครื่อง แล้วกด Add to Home Screen ใช้งานข้ามเครื่องได้ทันที",

      faq_title: "คำถามที่พบบ่อย",
      faq1_q: "ตอนนี้เปิดให้ใช้งานแพ็กเกจไหนบ้าง? Solo Shop และ Team & Scale เปิดเมื่อไหร่?",
      faq1_a1:
        "<strong>B-Money (เปิดใช้งานแล้ว):</strong> จ่ายครั้งเดียวใช้ได้ตลอดชีพ โปรโมชัน 199฿ (ปกติ 299฿) ถึง 31 ธันวาคม 2027",
      faq1_a2:
        "<strong>Solo Shop &amp; Team &amp; Scale:</strong> กำลังพัฒนาและจะทยอยเปิดให้ใช้งานเร็วๆ นี้",
      faq2_q: "ชำระเงินและปลดล็อกสิทธิ์ตลอดชีพยังไง? มีอัปเดตแก้บัคฟรีไหม?",
      faq2_a1: "ล็อกอินด้วยอีเมล แล้วสแกน PromptPay QR พร้อมแนบสลิป",
      faq2_a2: "จ่ายครั้งเดียวปลดล็อกสิทธิ์ตลอดชีพผูกกับอีเมล ไม่มีค่ารายเดือน และรวมอัปเดตแก้บัคฟรี",
      faq2_a3: "ส่งใบเสร็จ (E-Receipt) เข้าอีเมลให้ทันทีหลังตรวจสอบเรียบร้อย",
      faq3_q: "ถ้าเปลี่ยนมือถือหรือใช้งานหลายเครื่อง สิทธิ์และข้อมูลใน Drive จะหายไหม?",
      faq3_a:
        "ไม่หายครับ สิทธิ์ตลอดชีพผูกกับอีเมลของคุณ และข้อมูลทั้งหมดอยู่บน Google Drive หรือ OneDrive ส่วนตัว 100% เปลี่ยนเครื่องใหม่แค่ล็อกอินด้วยอีเมลเดิมและเชื่อม Drive ก็ใช้ต่อได้ทันที",
      faq4_q: "B-Money จัดการบัตรเครดิต เงินสด และความเป็นส่วนตัวอย่างไร?",
      faq4_a1: "แยกบัญชีธนาคาร กระเป๋าเงินสด และบิลบัตรเครดิตชัดเจน พร้อมตัดจ่ายรอบบิลโดยไม่นับรายจ่ายซ้ำ",
      faq4_a2: "มีปุ่ม Privacy Mode (*****) ซ่อนตัวเลขทันที, ล็อก PIN 4 หลัก และสลับโหมด Dark/Light",
      faq4_a3: "ดูสัดส่วนหมวดหมู่ (%) และกราฟกระแสเงินสดรายเดือน/รายปี ซิงก์ลง Drive ส่วนตัวหรือสำรองในเครื่องได้",
      faq5_q: "ต้องโหลดแอปจาก App Store / Play Store ไหม?",
      faq5_a:
        "ไม่ต้องโหลดครับ เปิดผ่านเบราว์เซอร์บน iPhone หรือ Android แล้วกด Add to Home Screen เพื่อปักหมุดใช้งานเต็มจอเหมือนแอปจริงได้ทันที",

      footer_tagline:
        "เครื่องมือจัดการเงินส่วนบุคคลและร้านค้าแบบแยกอิสระ — จบในมือ ข้อมูลอยู่บน Drive คุณ 100%",
      footer_cta_label: "เริ่มใช้งาน B-Money หรือสอบถามเพิ่มเติมโดยตรง",
      footer_btn_packages: "ดูแพ็กเกจทั้งหมด",
      footer_btn_contact: "ติดต่อผู้สร้าง",
      footer_nav_aria: "ลิงก์ส่วนท้าย",
      footer_nav_packages: "แพ็กเกจทั้งหมด",
      footer_nav_how: "ขั้นตอนการทำงาน",
      footer_nav_faq: "คำถามที่พบบ่อย",
      footer_nav_privacy: "นโยบายความเป็นส่วนตัว",

      privacy_page_title: "นโยบายความเป็นส่วนตัว — bankprompt. (B-Money)",
      privacy_page_desc:
        "นโยบายความเป็นส่วนตัวสำหรับ B-Money และ bankprompt. — เก็บข้อมูลการเงินในเครื่องผู้ใช้ (Local-First) พร้อมตัวเลือกสำรองข้อมูลบน Google Drive ด้วยสิทธิ์จำกัด drive.file",
      privacy_back: "กลับหน้าหลัก bankprompt.",
      privacy_eyebrow: "นโยบายความเป็นส่วนตัว • B-MONEY & BANKPROMPT.",
      privacy_title: "นโยบายความเป็นส่วนตัว",
      privacy_subtitle:
        "ข้อมูลการเงินของคุณเป็นของคุณ 100% แอป B-Money ทำงานแบบ Local-First พร้อมตัวเลือกสำรองข้อมูลบน Google Drive ด้วยสิทธิ์จำกัดเท่าที่จำเป็น",
      privacy_updated: "อัปเดตล่าสุด: 23 ธันวาคม 2026",
      privacy_s1_title: "1. การจัดเก็บข้อมูล (Local-First)",
      privacy_s1_p1:
        "ข้อมูลรายรับ-รายจ่าย บัญชี หมวดหมู่ และการตั้งค่าทั้งหมดที่คุณบันทึกใน <strong>B-Money</strong> จะถูกจัดเก็บไว้ในเบราว์เซอร์บนอุปกรณ์ของคุณเอง (<strong>Local-First</strong>)",
      privacy_s1_p2:
        "<strong>bankprompt.</strong> <strong>ไม่มี</strong>ฐานข้อมูลส่วนกลางสำหรับเก็บข้อมูลการเงินส่วนบุคคล ยอดเงิน หรือประวัติธุรกรรมของผู้ใช้งาน",
      privacy_s2_title: "2. การซิงก์ Google Drive (สิทธิ์ <code>drive.file</code>)",
      privacy_s2_p1:
        "หากคุณเลือกเชื่อมต่อบัญชี Google Drive เพื่อสำรองข้อมูลหรือซิงก์ข้ามอุปกรณ์ B-Money จะขอสิทธิ์เพียงระดับที่จำเป็นน้อยที่สุด (Least-Privilege) เท่านั้น คือ:",
      privacy_s2_p2:
        "สิทธิ์นี้ใช้เพื่อสร้าง อ่าน และอัปเดตไฟล์สำรองข้อมูลของ B-Money เท่านั้น (<code>B-Money/b-money-backup.json</code>) ภายใน Google Drive ของคุณเอง เรา<strong>ไม่เคย</strong>เข้าถึง อ่าน แก้ไข หรือแชร์ไฟล์อื่นๆ ใน Google Drive ของคุณ",
      privacy_s3_title: "3. นโยบายข้อมูลผู้ใช้บริการ Google API",
      privacy_s3_p1:
        'การใช้งานและการส่งต่อข้อมูลที่ได้รับจาก Google API ของ B-Money ปฏิบัติตาม <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a> รวมถึงข้อกำหนดการใช้งานแบบจำกัด (Limited Use) อย่างเคร่งครัด:',
      privacy_s3_li1: "ไม่มีการขายข้อมูลที่เข้าถึงผ่าน Google APIs ให้แก่บุคคลใดๆ",
      privacy_s3_li2: "ไม่มีการนำข้อมูลไปใช้เพื่อการโฆษณา การวิเคราะห์พฤติกรรม หรือการตลาด",
      privacy_s3_li3: "ไม่มีการส่งต่อหรือเปิดเผยข้อมูลแก่บุคคลที่สาม",
      privacy_s4_title: "4. การชำระเงินและสิทธิ์การใช้งาน",
      privacy_s4_p1:
        'B-Money เปิดให้ทดลองใช้ฟรี (สูงสุด 15 รายการ) และมีสิทธิ์ใช้งานตลอดชีพแบบชำระครั้งเดียวผ่าน PromptPay โดยตรวจสอบสลิปและการชำระเงินด้วยตนเองผ่าน Line OA (<a href="https://lin.ee/nshY7gv" target="_blank" rel="noopener noreferrer">https://lin.ee/nshY7gv</a>) หรืออีเมล (<a href="mailto:Thaweesak.prom@gmail.com">Thaweesak.prom@gmail.com</a>)',
      privacy_s5_title: "5. การลบข้อมูลและการควบคุมโดยผู้ใช้",
      privacy_s5_p1: "คุณสามารถควบคุมข้อมูลของคุณเองได้ตลอดเวลา:",
      privacy_s5_li1:
        "<strong>ยกเลิกการเชื่อมต่อ Google Drive:</strong> สามารถกดยกเลิกการเชื่อมต่อได้จากหน้า Settings ใน B-Money หรือเพิกถอนสิทธิ์ได้ตลอดเวลาในการตั้งค่าความปลอดภัยของบัญชี Google",
      privacy_s5_li2:
        "<strong>ลบไฟล์สำรองข้อมูลบน Drive:</strong> สามารถลบไฟล์ <code>B-Money/b-money-backup.json</code> ออกจาก Google Drive ของคุณได้โดยตรงทุกเมื่อ",
      privacy_s5_li3:
        "<strong>ล้างข้อมูลในเครื่อง:</strong> สามารถรีเซ็ตหรือลบข้อมูลทั้งหมดในเครื่องได้จากหน้า Settings ของ B-Money ได้ตลอดเวลา",
      privacy_s6_title: "6. ช่องทางติดต่อ",
      privacy_s6_p1:
        'หากมีคำถามเกี่ยวกับนโยบายความเป็นส่วนตัวนี้ หรือการจัดการข้อมูลของ B-Money สามารถติดต่อได้ทาง Line OA (<a href="https://lin.ee/nshY7gv" target="_blank" rel="noopener noreferrer">https://lin.ee/nshY7gv</a>) หรืออีเมล <a href="mailto:Thaweesak.prom@gmail.com">Thaweesak.prom@gmail.com</a>',

      modal_close_aria: "ปิดหน้าต่าง",
      pay_modal_title_prefix: "สมัครใช้งาน",
      pay_pill_1: "01 ล็อกอินอีเมล",
      pay_pill_2: "02 ชำระเงิน & แนบสลิป",
      pay_step1_desc:
        "เข้าสู่ระบบด้วยอีเมลเพื่อผูกสิทธิ์ใช้งานตลอดชีพ และรับใบเสร็จ (E-Receipt)",
      pay_google_btn: "ดำเนินการต่อด้วย Google",
      pay_or_email: "หรือกรอกอีเมลของคุณ (Google / Outlook)",
      pay_email_label: "อีเมลผู้ใช้งาน",
      pay_next_btn: "ไปหน้าชำระเงิน",
      pay_sum_email: "อีเมลผู้ใช้งาน",
      pay_sum_app: "แอปที่เลือก",
      pay_sum_amount: "ยอดชำระช่วงโปรโมชัน",
      pay_currency: "บาท",
      pay_sum_note:
        "ราคาปกติ 299฿ • โปรโมชัน 199฿ ถึง 31 ธันวาคม 2027 • ใช้ได้ตลอดชีพ พร้อมแก้บัคฟรี",
      pay_bank_kicker: "PROMPTPAY • ธนาคารกสิกรไทย",
      pay_bank_text: "พร้อมเพย์ (PromptPay): <strong>064-723-8802</strong> • ธนาคารกสิกรไทย",
      pay_copy_num: "คัดลอกเบอร์",
      pay_copied: "คัดลอกแล้ว ✓",
      pay_save_qr: "บันทึก QR",
      pay_qr_hint: "สแกนผ่านแอปธนาคารใดก็ได้ แล้วแนบสลิปด้านล่าง",
      pay_qr_saved: "บันทึกไฟล์ QR เรียบร้อยแล้ว",
      pay_slip_label: "อัปโหลดรูปสลิปการโอนเงิน",
      pay_slip_none: "ยังไม่ได้เลือกไฟล์สลิป",
      pay_slip_selected: "ไฟล์ที่เลือก:",
      pay_back_btn: "เปลี่ยนอีเมล",
      pay_confirm_btn: "ยืนยันการโอนเงิน",
      pay_submitted:
        "ได้รับสลิปเรียบร้อย — ระบบพร้อมเชื่อมต่อ API ตรวจสลิปและเปิดสิทธิ์ตลอดชีพในขั้นถัดไป",

      contact_kicker: "ช่องทางติดต่อโดยตรง",
      contact_title: "ติดต่อผู้สร้าง",
      contact_desc:
        "สอบถามการใช้งาน B-Money, Solo Shop, Team & Scale หรือแนะนำฟีเจอร์เพิ่มเติม ทักแชท LINE มาคุยกันได้โดยตรงครับ",
      contact_email_label: "LINE สำหรับติดต่อ",
      contact_open_mail: "เปิดแชท LINE",
      contact_copy_btn: "คัดลอกลิงก์ LINE",
      contact_copied_btn: "คัดลอกลิงก์แล้ว ✓",
      contact_copied_status: "คัดลอกลิงก์ LINE เรียบร้อยแล้ว"
    }
  };

  let currentLang = "en";
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "en" || saved === "th") {
      currentLang = saved;
    }
  } catch (_) {
    currentLang = "en";
  }

  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || "";

  const langToggleBtn = document.getElementById("lang-toggle");
  const langToggleCode = document.getElementById("lang-toggle-code");
  const metaDesc = document.querySelector('meta[name="description"]');
  const contactMailtoBtn = document.getElementById("contact-mailto-btn");

  const applyLanguage = (lang) => {
    currentLang = lang === "th" ? "th" : "en";
    document.documentElement.lang = currentLang;

    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore storage errors in private mode
    }

    const pageKey = document.body ? document.body.getAttribute("data-page") : null;
    if (pageKey === "privacy") {
      document.title = t("privacy_page_title");
      if (metaDesc) metaDesc.setAttribute("content", t("privacy_page_desc"));
    } else {
      document.title = t("page_title");
      if (metaDesc) metaDesc.setAttribute("content", t("page_desc"));
    }

    if (langToggleCode) langToggleCode.textContent = t("lang_code");
    if (langToggleBtn) langToggleBtn.setAttribute("aria-label", t("lang_toggle_aria"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && I18N[currentLang][key] !== undefined) {
        el.textContent = I18N[currentLang][key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && I18N[currentLang][key] !== undefined) {
        el.innerHTML = I18N[currentLang][key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && I18N[currentLang][key] !== undefined) {
        el.setAttribute("aria-label", I18N[currentLang][key]);
      }
    });

    if (contactMailtoBtn) {
      contactMailtoBtn.href = CONTACT_LINE_URL;
    }

    // Sync dynamic modal text when switching languages
    if (modalTitle) modalTitle.textContent = `${t("pay_modal_title_prefix")} ${activeApp}`;
    if (paymentAmount) paymentAmount.textContent = `${activePrice} ${t("pay_currency")}`;
    if (paymentRegularPrice) {
      paymentRegularPrice.textContent = `${activeRegularPrice} ${t("pay_currency")}`;
    }
    if (paymentSlipName && (!paymentSlip || !paymentSlip.files || !paymentSlip.files[0])) {
      paymentSlipName.textContent = t("pay_slip_none");
    }
  };

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", (event) => {
      event.preventDefault();
      applyLanguage(currentLang === "en" ? "th" : "en");
    });
  }

  // =========================================================================
  // Hero B-Money Preview Tabs (Dashboard / Accounts / Pending Credit) + Privacy Mode
  // =========================================================================
  const previewTabs = document.querySelectorAll("[data-preview-tab]");
  const previewPanels = document.querySelectorAll("[data-preview-panel]");
  const previewPrivacyBtn = document.getElementById("preview-privacy-toggle");
  const maskedNodes = document.querySelectorAll("[data-mask-value]");
  let isPreviewPrivate = false;

  if (previewPrivacyBtn) {
    previewPrivacyBtn.addEventListener("click", () => {
      isPreviewPrivate = !isPreviewPrivate;
      previewPrivacyBtn.setAttribute("aria-pressed", String(isPreviewPrivate));
      maskedNodes.forEach((node) => {
        const original = node.getAttribute("data-mask-value") || "";
        node.textContent = isPreviewPrivate ? "฿•••••" : original;
      });
    });
  }

  previewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetKey = tab.getAttribute("data-preview-tab");

      previewTabs.forEach((otherTab) => {
        const isTarget = otherTab === tab;
        otherTab.classList.toggle("is-active", isTarget);
        otherTab.setAttribute("aria-selected", String(isTarget));
      });

      previewPanels.forEach((panel) => {
        const isTarget = panel.getAttribute("data-preview-panel") === targetKey;
        panel.hidden = !isTarget;
      });
    });
  });

  // =========================================================================
  // FAQ Accordion
  // =========================================================================
  const faqTriggers = document.querySelectorAll(".faq-trigger");

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const item = trigger.closest(".faq-item");

      faqTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute("aria-expanded", "false");
          const otherId = other.getAttribute("aria-controls");
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          const otherItem = other.closest(".faq-item");
          if (otherPanel) otherPanel.hidden = true;
          if (otherItem) otherItem.classList.remove("is-open");
        }
      });

      const nextExpanded = !isExpanded;
      trigger.setAttribute("aria-expanded", String(nextExpanded));
      if (panel) panel.hidden = !nextExpanded;
      if (item) item.classList.toggle("is-open", nextExpanded);
    });
  });

  // =========================================================================
  // Thai PromptPay EMVCo Payload Generator (CRC16-CCITT)
  // =========================================================================
  const PROMPTPAY_NUMBER = "0647238802";

  const formatTLV = (tag, value) => {
    const len = String(value.length).padStart(2, "0");
    return `${tag}${len}${value}`;
  };

  const crc16CCITT = (payload) => {
    let crc = 0xffff;
    for (let i = 0; i < payload.length; i += 1) {
      crc ^= payload.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j += 1) {
        crc = (crc & 0x8000) !== 0 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  };

  const buildPromptPayPayload = (mobileNumber, amountStr) => {
    const sanitized = mobileNumber.replace(/\D/g, "");
    const formattedPhone = sanitized.startsWith("0")
      ? `0066${sanitized.slice(1)}`
      : sanitized;

    const merchantInfo =
      formatTLV("00", "A000000677010111") + formatTLV("01", formattedPhone);

    const amountFixed = Number(amountStr).toFixed(2);
    const body =
      formatTLV("00", "01") +
      formatTLV("01", "12") +
      formatTLV("29", merchantInfo) +
      formatTLV("53", "764") +
      formatTLV("54", amountFixed) +
      formatTLV("58", "TH") +
      "6304";

    return body + crc16CCITT(body);
  };

  const renderPromptPayQR = (container, amountStr) => {
    if (!container || typeof window.qrcode !== "function") return;
    try {
      const payload = buildPromptPayPayload(PROMPTPAY_NUMBER, amountStr);
      const qr = window.qrcode(0, "M");
      qr.addData(payload);
      qr.make();

      const svgMarkup = qr.createSvgTag({ cellSize: 4, margin: 3, scalable: true });
      container.innerHTML = svgMarkup;
      const svgEl = container.querySelector("svg");
      if (svgEl) {
        svgEl.id = "promptpay-qr-svg";
        svgEl.setAttribute("width", "176");
        svgEl.setAttribute("height", "176");
        svgEl.setAttribute("role", "img");
        svgEl.setAttribute(
          "aria-label",
          `PromptPay QR Code 064-723-8802 ${Number(amountStr).toFixed(2)} ${t("pay_currency")}`
        );
      }
    } catch (_) {
      // Keep clean inline SVG fallback if QR generation fails
    }
  };

  // =========================================================================
  // Modal Helpers
  // =========================================================================
  const showModal = (modalEl, focusSelector) => {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    const target = focusSelector ? modalEl.querySelector(focusSelector) : null;
    if (target) target.focus();
  };

  const hideModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = "";
  };

  // =========================================================================
  // 2-Step Payment Modal (PromptPay 064-723-8802 Kasikornbank)
  // =========================================================================
  const paymentModal = document.getElementById("payment-modal");
  const paymentOpenButtons = document.querySelectorAll("[data-open-payment]");
  const paymentCloseButtons = document.querySelectorAll("[data-close-payment]");
  const stepKicker = document.getElementById("payment-step-kicker");
  const modalTitle = document.getElementById("payment-modal-title");
  const pillStep1 = document.getElementById("pill-step-1");
  const pillStep2 = document.getElementById("pill-step-2");
  const step1Form = document.getElementById("payment-step-1");
  const step2Form = document.getElementById("payment-step-2");
  const googleLoginBtn = document.getElementById("google-login-btn");
  const emailInput = document.getElementById("payment-email");
  const summaryEmail = document.getElementById("summary-email");
  const paymentAppName = document.getElementById("payment-app-name");
  const paymentAmount = document.getElementById("payment-amount");
  const paymentRegularPrice = document.getElementById("payment-regular-price");
  const backToStep1Btn = document.getElementById("back-to-step-1-btn");
  const copyPromptPayBtn = document.getElementById("copy-promptpay-btn");
  const saveQrBtn = document.getElementById("save-qr-btn");
  const qrWrap = document.getElementById("qr-svg-wrap");
  const qrSaveStatus = document.getElementById("qr-save-status");
  const paymentSlip = document.getElementById("payment-slip");
  const paymentSlipName = document.getElementById("payment-slip-name");
  const paymentStatus = document.getElementById("payment-status");

  let activePrice = "199.00";
  let activeRegularPrice = "299.00";
  let activeApp = "B-Money";

  const goToStep = (stepNumber) => {
    const isStep1 = stepNumber === 1;
    if (step1Form) step1Form.hidden = !isStep1;
    if (step2Form) step2Form.hidden = isStep1;
    if (pillStep1) pillStep1.classList.toggle("is-active", isStep1);
    if (pillStep2) pillStep2.classList.toggle("is-active", !isStep1);
    if (stepKicker) {
      stepKicker.textContent = isStep1
        ? "STEP 01 / 02 • LOGIN EMAIL"
        : "STEP 02 / 02 • PROMPTPAY & SLIP";
    }
  };

  paymentOpenButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeApp = btn.getAttribute("data-app-name") || "B-Money";
      activePrice = btn.getAttribute("data-price") || "199.00";
      activeRegularPrice = btn.getAttribute("data-regular-price") || "299.00";

      if (modalTitle) modalTitle.textContent = `${t("pay_modal_title_prefix")} ${activeApp}`;
      if (paymentAppName) paymentAppName.textContent = activeApp;
      if (paymentAmount) paymentAmount.textContent = `${activePrice} ${t("pay_currency")}`;
      if (paymentRegularPrice) {
        paymentRegularPrice.textContent = `${activeRegularPrice} ${t("pay_currency")}`;
        paymentRegularPrice.hidden = activeRegularPrice === activePrice;
      }
      if (step1Form) step1Form.reset();
      if (step2Form) step2Form.reset();
      if (paymentSlipName) paymentSlipName.textContent = t("pay_slip_none");
      if (paymentStatus) paymentStatus.textContent = "";
      if (qrSaveStatus) qrSaveStatus.textContent = t("pay_qr_hint");

      goToStep(1);
      showModal(paymentModal, "#payment-email");
    });
  });

  paymentCloseButtons.forEach((btn) => {
    btn.addEventListener("click", () => hideModal(paymentModal));
  });

  const proceedToPaymentStep = (emailValue) => {
    if (summaryEmail) summaryEmail.textContent = emailValue;
    renderPromptPayQR(qrWrap, activePrice);
    goToStep(2);
  };

  if (googleLoginBtn && emailInput) {
    googleLoginBtn.addEventListener("click", () => {
      const email = emailInput.value.trim() || "user.google@gmail.com";
      emailInput.value = email;
      proceedToPaymentStep(email);
    });
  }

  if (step1Form && emailInput) {
    step1Form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();
      if (!email) {
        emailInput.focus();
        return;
      }
      proceedToPaymentStep(email);
    });
  }

  if (backToStep1Btn) {
    backToStep1Btn.addEventListener("click", () => {
      goToStep(1);
      if (emailInput) emailInput.focus();
    });
  }

  if (copyPromptPayBtn) {
    copyPromptPayBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PROMPTPAY_NUMBER);
        copyPromptPayBtn.textContent = t("pay_copied");
      } catch (_) {
        copyPromptPayBtn.textContent = "064-723-8802";
      }
      setTimeout(() => {
        copyPromptPayBtn.textContent = t("pay_copy_num");
      }, 2000);
    });
  }

  if (paymentSlip && paymentSlipName) {
    paymentSlip.addEventListener("change", () => {
      const file = paymentSlip.files && paymentSlip.files[0];
      paymentSlipName.textContent = file
        ? `${t("pay_slip_selected")} ${file.name}`
        : t("pay_slip_none");
    });
  }

  if (saveQrBtn) {
    saveQrBtn.addEventListener("click", () => {
      const currentSvg = document.getElementById("promptpay-qr-svg");
      if (!currentSvg) return;

      const serializer = new XMLSerializer();
      const svgSource = serializer.serializeToString(currentSvg);
      const blob = new Blob([svgSource], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `bankprompt-promptpay-${activePrice}thb.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      if (qrSaveStatus) qrSaveStatus.textContent = t("pay_qr_saved");
    });
  }

  if (step2Form && paymentStatus) {
    step2Form.addEventListener("submit", (event) => {
      event.preventDefault();
      paymentStatus.textContent = t("pay_submitted");
      step2Form.reset();
      if (paymentSlipName) paymentSlipName.textContent = t("pay_slip_none");
    });
  }

  // =========================================================================
  // Contact Modal (LINE: https://lin.ee/nshY7gv)
  // =========================================================================
  const CONTACT_LINE_URL = "https://lin.ee/nshY7gv";
  const contactModal = document.getElementById("contact-modal");
  const contactOpenButtons = document.querySelectorAll("[data-open-contact], a[href='#contact']");
  const contactCloseButtons = document.querySelectorAll("[data-close-contact]");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const contactStatus = document.getElementById("contact-status");

  contactOpenButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      if (contactStatus) contactStatus.textContent = "";
      if (copyEmailBtn) copyEmailBtn.textContent = t("contact_copy_btn");
      showModal(contactModal, ".btn--primary");
    });
  });

  contactCloseButtons.forEach((btn) => {
    btn.addEventListener("click", () => hideModal(contactModal));
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_LINE_URL);
      } catch (_) {
        // Fallback when clipboard API is unavailable
      }
      copyEmailBtn.textContent = t("contact_copied_btn");
      if (contactStatus) {
        contactStatus.textContent = `${t("contact_copied_status")} (${CONTACT_LINE_URL})`;
      }
      setTimeout(() => {
        copyEmailBtn.textContent = t("contact_copy_btn");
      }, 2200);
    });
  }

  // Close active modal on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (paymentModal && !paymentModal.hidden) hideModal(paymentModal);
    if (contactModal && !contactModal.hidden) hideModal(contactModal);
  });

  // Apply initial language (defaults to "en" if bp_lang is unset)
  applyLanguage(currentLang);
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initBankpromptApp);
} else {
  initBankpromptApp();
}
