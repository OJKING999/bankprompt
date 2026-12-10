document.addEventListener("DOMContentLoaded", () => {
  // Hero Bento Preview Tabs (ภาพรวมการเงิน / พอร์ตการลงทุน)
  const previewTabs = document.querySelectorAll("[data-preview-tab]");
  const previewPanels = document.querySelectorAll("[data-preview-panel]");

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

  // FAQ Accordion: toggle any FAQ item open/closed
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
      if (panel) {
        panel.hidden = !nextExpanded;
      }
      if (item) {
        item.classList.toggle("is-open", nextExpanded);
      }
    });
  });

  // Thai PromptPay EMVCo Payload Generator (CRC16-CCITT)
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
          `PromptPay QR Code 064-723-8802 ยอด ${Number(amountStr).toFixed(2)} บาท`
        );
      }
    } catch (_) {
      // Keep clean inline SVG fallback if QR generation fails
    }
  };

  // Modal helpers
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

  // 2-Step Payment Modal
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

  let activePrice = "49.00";
  let activeRegularPrice = "99.00";
  let activeApp = "Track & Invest";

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
      activeApp = btn.getAttribute("data-app-name") || "Track & Invest";
      activePrice = btn.getAttribute("data-price") || "49.00";
      activeRegularPrice = btn.getAttribute("data-regular-price") || "99.00";

      if (modalTitle) modalTitle.textContent = `สมัครใช้งาน ${activeApp}`;
      if (paymentAppName) paymentAppName.textContent = activeApp;
      if (paymentAmount) paymentAmount.textContent = `${activePrice} บาท`;
      if (paymentRegularPrice) {
        paymentRegularPrice.textContent = `${activeRegularPrice} บาท`;
        paymentRegularPrice.hidden = activeRegularPrice === activePrice;
      }
      if (step1Form) step1Form.reset();
      if (step2Form) step2Form.reset();
      if (paymentSlipName) paymentSlipName.textContent = "ยังไม่ได้เลือกไฟล์สลิป";
      if (paymentStatus) paymentStatus.textContent = "";
      if (qrSaveStatus) {
        qrSaveStatus.textContent = "สแกนผ่านแอปธนาคารใดก็ได้ แล้วแนบสลิปด้านล่าง";
      }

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
        copyPromptPayBtn.textContent = "คัดลอกแล้ว ✓";
      } catch (_) {
        copyPromptPayBtn.textContent = "064-723-8802";
      }
      setTimeout(() => {
        copyPromptPayBtn.textContent = "คัดลอกเบอร์";
      }, 2000);
    });
  }

  if (paymentSlip && paymentSlipName) {
    paymentSlip.addEventListener("change", () => {
      const file = paymentSlip.files && paymentSlip.files[0];
      paymentSlipName.textContent = file
        ? `ไฟล์ที่เลือก: ${file.name}`
        : "ยังไม่ได้เลือกไฟล์สลิป";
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

      if (qrSaveStatus) {
        qrSaveStatus.textContent = "บันทึกไฟล์ QR เรียบร้อยแล้ว";
      }
    });
  }

  if (step2Form && paymentStatus) {
    step2Form.addEventListener("submit", (event) => {
      event.preventDefault();
      paymentStatus.textContent =
        "ได้รับสลิปเรียบร้อย — ระบบพร้อมเชื่อมต่อ API ตรวจสลิปและเปิดสิทธิ์ 30 วันในขั้นถัดไป";
      step2Form.reset();
      if (paymentSlipName) paymentSlipName.textContent = "ยังไม่ได้เลือกไฟล์สลิป";
    });
  }

  // Contact Modal ("ทักคุยผู้สร้าง" / "ติดต่อผู้สร้าง")
  const CONTACT_EMAIL = "Thaweesak.prom@gmail.com";
  const contactModal = document.getElementById("contact-modal");
  const contactOpenButtons = document.querySelectorAll("[data-open-contact], a[href='#contact']");
  const contactCloseButtons = document.querySelectorAll("[data-close-contact]");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const contactStatus = document.getElementById("contact-status");

  contactOpenButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      if (contactStatus) contactStatus.textContent = "";
      if (copyEmailBtn) copyEmailBtn.textContent = "คัดลอกอีเมล";
      showModal(contactModal, ".btn--primary");
    });
  });

  contactCloseButtons.forEach((btn) => {
    btn.addEventListener("click", () => hideModal(contactModal));
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } catch (_) {
        // Fallback when clipboard API is unavailable
      }
      copyEmailBtn.textContent = "คัดลอกอีเมลแล้ว ✓";
      if (contactStatus) {
        contactStatus.textContent = `คัดลอกอีเมลเรียบร้อยแล้ว (${CONTACT_EMAIL})`;
      }
      setTimeout(() => {
        copyEmailBtn.textContent = "คัดลอกอีเมล";
      }, 2200);
    });
  }

  // Close active modal on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (paymentModal && !paymentModal.hidden) hideModal(paymentModal);
    if (contactModal && !contactModal.hidden) hideModal(contactModal);
  });
});
