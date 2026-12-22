(function () {
  "use strict";

  // Dark / Light Mode Toggle + Automatic Transparent Logo Swap
  const SUN_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const MOON_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  const themeToggleBtn = document.getElementById("themeToggle");
  const themeIconEl = document.getElementById("themeIcon");
  const themeLabelEl = document.getElementById("themeLabel");

  function applyTheme(mode, persist) {
    const isLight = mode === "light";
    if (isLight) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (persist) {
      try {
        localStorage.setItem("lmonde_theme_pref", isLight ? "light" : "dark");
      } catch (e) {}
    }
    if (themeIconEl) themeIconEl.innerHTML = isLight ? MOON_ICON : SUN_ICON;
    if (themeLabelEl) themeLabelEl.textContent = isLight ? "Gelap" : "Terang";
    document.querySelectorAll(".js-brand-logo").forEach(function (img) {
      img.setAttribute("src", isLight ? "./assets/logo-lmonde.png" : "./assets/logo-lmonde-light.png");
    });
  }

  const initialTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  applyTheme(initialTheme, false);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next, true);
    });
  }

  const cfg = window.LMONDE_CONFIG || {};
  const waNumber = String(cfg.WHATSAPP_NUMBER || "6285124358559").replace(/\D/g, "");
  const waMessage = encodeURIComponent(
    cfg.WHATSAPP_MESSAGE ||
      "Halo Lmonde studio! Saya tertarik promo LemonEase POS Rp 309.000 (diskon dari Rp 499.000, sekali bayar tanpa bulanan)."
  );
  const waUrl = "https://wa.me/" + waNumber + "?text=" + waMessage;
  const paymentUrl = String(cfg.PAYMENT_LINK || "").trim();

  // Wire all WhatsApp buttons
  document.querySelectorAll(".js-wa-link").forEach(function (el) {
    el.setAttribute("href", waUrl);
  });

  // Wire all Payment Link buttons
  const modal = document.getElementById("paymentModal");
  const closeModalBtn = document.getElementById("closeModalBtn");

  document.querySelectorAll(".js-payment-link").forEach(function (el) {
    if (paymentUrl && /^https?:\/\//i.test(paymentUrl)) {
      el.setAttribute("href", paymentUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        if (modal) modal.classList.add("open");
      });
    }
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", function () {
      modal.classList.remove("open");
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // Interactive Multi-Device Switcher
  const CHECK_SVG =
    '<span class="check-dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></span>';

  const DEVICES = {
    desktop: {
      img: "./assets/device-desktop.png",
      isPhoto: false,
      alt: "Tampilan Desktop Windows dan macOS LemonEase POS",
      title: "Versi PC & MacBook — Cepat dengan Keyboard & Barcode Scanner",
      desc: "Layar lega dengan keranjang aktif selalu tampil di sisi kanan. Mendukung shortcut kasir profesional dan otomatis membuat icon aplikasi di Desktop Windows & Mac.",
      bullets: [
        "Shortcut instan: <strong>F2</strong> Cari Produk, <strong>F4</strong> Scan QR, <strong>F8</strong> Parkir Bill, <strong>F9</strong> Bayar.",
        "Kompatibel langsung dengan <strong>Scanner Barcode USB / Bluetooth</strong> dan printer thermal 58/80mm.",
        "Sudah termasuk installer ringan untuk <strong>Windows (.exe)</strong> dan <strong>macOS (.app)</strong>."
      ]
    },
    tablet: {
      img: "./assets/device-tablet.png",
      isPhoto: false,
      alt: "Tampilan Tablet Kasir Landscape LemonEase POS",
      title: "Versi Tablet Meja Kasir — Luas, Rapi & Ramah Sentuh",
      desc: "Sempurna untuk meja kasir kafe, restoran, atau layar Mode Review Konsumen agar pelanggan bisa memilih menu sendiri dengan foto produk besar dan jelas.",
      bullets: [
        "Grid katalog responsif 3–4 kolom dengan foto persegi tajam & indikator stok real-time.",
        "Aktifkan <strong>Mode Review Konsumen</strong>: pelanggan pilih menu & loket sepi, lalu dapat nomor antrian otomatis.",
        "Navigasi bawah modern: Kasir, Checkout, Produk, Laporan, dan Pengaturan."
      ]
    },
    mobile: {
      img: "./assets/device-mobile.png",
      isPhoto: false,
      alt: "Tampilan Smartphone Android LemonEase POS",
      title: "Versi HP Android — Kasir Lengkap Langsung di Genggaman",
      desc: "Jualan di kedai minuman, booth, atau bazar? Cukup gunakan HP Android. Foto produk dijepret langsung dari kamera dan otomatis dikompres jadi super ringan.",
      bullets: [
        "Tata letak 2 kolom responsif dengan tombol Checkout melayang agar mudah dioperasikan satu tangan.",
        "Scan barcode & QR langsung dari <strong>kamera HP</strong> lengkap dengan lampu flash & bunyi beep.",
        "Dapat file installer <strong>Android (.apk)</strong> sekaligus bisa dibuka sebagai Web App (PWA)."
      ]
    },
    multi: {
      img: "./assets/showcase-multidevice.webp",
      isPhoto: true,
      alt: "Multi-Device Live Sync LemonEase POS di PC, Tablet, dan HP",
      title: "Multi-Device Live Sync — 25+ Perangkat dalam Satu Google Sheets",
      desc: "Gabungkan PC di kasir utama, tablet di loket kedua, dan HP Owner untuk pantau omzet dari luar toko. Semua transaksi tersinkron atomik tanpa bentrok stok.",
      bullets: [
        "Dilindungi <strong>LockService Google Apps Script</strong> untuk menangani hingga 25+ kasir bersamaan.",
        "Pairing kasir baru cukup <strong>1× scan QR</strong> atau login pakai Nama & Sandi akun kasir.",
        "Dilengkapi <strong>Kode Keamanan Server (LMN-)</strong> buatan Owner sendiri agar akses server anti dibajak."
      ]
    }
  };

  const tabBtns = document.querySelectorAll(".device-tab");
  const visualWrap = document.getElementById("deviceVisual");
  const mainImg = document.getElementById("deviceImg");
  const titleEl = document.getElementById("deviceTitle");
  const descEl = document.getElementById("deviceDesc");
  const bulletsEl = document.getElementById("deviceBullets");

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.getAttribute("data-tab");
      const item = DEVICES[key];
      if (!item) return;

      tabBtns.forEach(function (t) {
        t.classList.remove("active");
      });
      btn.classList.add("active");

      if (visualWrap) visualWrap.classList.toggle("is-photo", Boolean(item.isPhoto));
      if (mainImg) {
        mainImg.style.opacity = "0.25";
        mainImg.src = item.img;
        mainImg.alt = item.alt;
        mainImg.onload = function () {
          mainImg.style.opacity = "1";
        };
      }
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (bulletsEl) {
        bulletsEl.innerHTML = item.bullets
          .map(function (b) {
            return "<li>" + CHECK_SVG + "<span>" + b + "</span></li>";
          })
          .join("");
      }
    });
  });

  // Savings Calculator
  const monthlyInput = document.getElementById("calcMonthly");
  const monthsInput = document.getElementById("calcMonths");
  const monthlyOut = document.getElementById("calcMonthlyOut");
  const monthsOut = document.getElementById("calcMonthsOut");
  const totalOldOut = document.getElementById("calcTotalOld");
  const savingsOut = document.getElementById("calcSavings");

  function formatRp(num) {
    return "Rp " + Math.max(0, Math.round(num)).toLocaleString("id-ID");
  }

  function updateCalc() {
    const mCost = Number(monthlyInput ? monthlyInput.value : 200000);
    const months = Number(monthsInput ? monthsInput.value : 12);
    const oldTotal = mCost * months;
    const saved = Math.max(0, oldTotal - 309000);
    if (monthlyOut) monthlyOut.textContent = formatRp(mCost) + " / bulan";
    if (monthsOut) {
      const yrs = months >= 12 ? " (" + (months / 12).toFixed(months % 12 === 0 ? 0 : 1) + " Tahun)" : "";
      monthsOut.textContent = months + " Bulan" + yrs;
    }
    if (totalOldOut) totalOldOut.textContent = formatRp(oldTotal);
    if (savingsOut) savingsOut.textContent = formatRp(saved);
  }

  if (monthlyInput) monthlyInput.addEventListener("input", updateCalc);
  if (monthsInput) monthsInput.addEventListener("input", updateCalc);
  updateCalc();

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (el) {
        el.classList.remove("open");
      });
      if (!wasOpen) item.classList.add("open");
    });
  });

  // Daily Promo Countdown
  const timerEl = document.getElementById("promoTimer");
  function tickTimer() {
    if (!timerEl) return;
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    const diff = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
    const h = String(Math.floor(diff / 3600)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const s = String(diff % 60).padStart(2, "0");
    timerEl.textContent = h + ":" + m + ":" + s;
  }
  tickTimer();
  setInterval(tickTimer, 1000);
})();
