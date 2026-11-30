/* ==========================================================================
   Erdek Dalış Kulübü — Interactive Logic, Weather, Simulator, Dive Log (v3)
   ========================================================================== */

document.documentElement.classList.add("js-enabled");

const SVG_ICONS = {
  whatsapp: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  fish: '<svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C5.4 9.5 3.6 8.6 2 8c.6 1.5.9 2.8.9 4s-.3 2.5-.9 4c1.6-.6 3.4-1.5 5-2.67"/></svg>',
  moon: '<svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  info: '<svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  arrowRight: '<svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
};

const CLUB_CONFIG = {
  name: "Erdek Dalış Kulübü",
  founded: 2010,
  whatsappPrimary: "905326148070",
  phonePrimaryDisplay: "0532 614 80 70",
  phoneSecondaryDisplay: "0544 234 30 41",
  email: "bilgi@erdekdalis.com",
  coords: { lat: 40.3986, lon: 27.7931 },
  prices: {
    tanitim: { label: "Tanıtım Dalışı (İlk Kez Dalacaklar)", price: 2000, unit: "kişi" },
    sertifikali: { label: "Sertifikalı Dalış", price: 2000, unit: "kişi" },
    tavsan: { label: "Tavşan Adası Dalışı", price: 2500, unit: "kişi" },
    gece: { label: "Gece Dalışı", price: 2500, unit: "kişi" },
    yildiz1: { label: "1 Yıldız Dalıcı Kursu (TSSF)", price: 15000, unit: "kişi" },
    yildiz2: { label: "2 Yıldız Dalıcı Kursu (TSSF)", price: 15000, unit: "kişi" },
    yildiz3: { label: "3 Yıldız Dalıcı Kursu (TSSF)", price: 15000, unit: "kişi" },
    uzmanlik: { label: "TSSF Uzmanlık Kursu", price: 4000, unit: "kişi" },
    samandira: { label: "Şamandıra Kontrol / Temizlik", price: 4000, unit: "hizmet" }
  },
  addons: {
    videoFoto: { label: "Sualtı Video-Foto Çekimi", price: 600, perPerson: true },
    tup10: { label: "10 lt Tüp Dolumu", price: 500, perPerson: true },
    tup10Plus: { label: "10 lt Üzeri Tüp Dolumu", price: 600, perPerson: true }
  },
  fallbackPhotos: {
    "foto-1.jpg": "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    "foto-2.jpg": "https://images.unsplash.com/photo-1682687982501-1e58ab814714?auto=format&fit=crop&w=1200&q=80",
    "foto-3.jpg": "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=1200&q=80",
    "foto-4.jpg": "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80",
    "foto-5.jpg": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80",
    "foto-6.jpg": "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=1200&q=80",
    "foto-7.jpg": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    "foto-8.jpg": "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=1200&q=80"
  }
};

function makeOfflineSvg(label) {
  const safe = String(label || "Erdek Dalış Kulübü").replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b3b5c"/>
        <stop offset="100%" stop-color="#031220"/>
      </linearGradient>
    </defs>
    <rect width="800" height="520" fill="url(#g)"/>
    <circle cx="620" cy="120" r="90" fill="#00d4ff" opacity="0.12"/>
    <circle cx="190" cy="370" r="140" fill="#14b8a6" opacity="0.1"/>
    <text x="50%" y="48%" fill="#00d4ff" font-family="sans-serif" font-size="22" font-weight="700" text-anchor="middle">${safe}</text>
    <text x="50%" y="56%" fill="#a8cbe6" font-family="monospace" font-size="14" text-anchor="middle">ERDEK DALIŞ KULÜBÜ · 2010</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

window.handleLogoError = function (img) {
  const wrap = img.closest(".brand-mark");
  if (wrap) wrap.classList.add("logo-fallback");
};

window.handleDiveImgError = function (img) {
  const step = Number(img.dataset.fallbackStep || 0);
  const slot = img.dataset.slot || "foto-1.jpg";
  if (step === 0 && CLUB_CONFIG.fallbackPhotos[slot]) {
    img.dataset.fallbackStep = "1";
    img.src = CLUB_CONFIG.fallbackPhotos[slot];
    const box = img.closest("figure, .spot-photo, .hero-frame");
    if (box) box.classList.add("is-sample");
  } else if (step < 2) {
    img.dataset.fallbackStep = "2";
    img.src = makeOfflineSvg(img.alt || "Erdek Dalış Kulübü");
  }
};

window.handleYtThumbError = function (img) {
  img.onerror = null;
  img.src = makeOfflineSvg(img.alt || "Erdek Dalış Kulübü Video");
};

function formatTL(val) {
  return Number(val || 0).toLocaleString("tr-TR") + " TL";
}

function formatDateTR(iso) {
  const p = String(iso || "").split("-");
  return p.length === 3 ? `${p[2]}.${p[1]}.${p[0]}` : iso;
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${CLUB_CONFIG.whatsappPrimary}?text=${encodeURIComponent(message)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // app.js sayfa sonunda yüklendiği için, daha önce hata veren görseller için yedekleri şimdi uygula
  document.querySelectorAll("img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("onerror")) {
      const fn = /handleYtThumbError/.test(img.getAttribute("onerror")) ? window.handleYtThumbError
               : /handleLogoError/.test(img.getAttribute("onerror")) ? window.handleLogoError
               : window.handleDiveImgError;
      if (typeof fn === "function") fn(img);
    }
  });
  initBubbles();
  initDiveComputerHUD();
  initLiveErdekWeather();
  initRevealObserver();
  initMobileNav();
  highlightActiveNav();
  initQuoteCalculator();
  initDiveMatcherWizard();
  initDepthSimulator();
  initDiveSpotExplorer();
  initGalleryAndLightbox();
  initVideoCinemaModal();
  initFaqAccordion();
  initContactForm();
  initExtras();
  initDiveLog();
  initMoonNotes();
  initGoogleReviews();

  document.querySelectorAll(".year-now").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});

/* 1. Ambient Underwater Bubbles (Desktop only; hidden via CSS <= 1024px) */
function initBubbles() {
  const layer = document.getElementById("bubbleLayer");
  if (!layer || window.innerWidth <= 1024) return;
  const count = 16;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const b = document.createElement("span");
    b.className = "bubble";
    const size = 5 + Math.random() * 14;
    b.style.width = size + "px";
    b.style.height = size + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = (9 + Math.random() * 14) + "s";
    b.style.animationDelay = (-Math.random() * 16) + "s";
    frag.appendChild(b);
  }
  layer.appendChild(frag);
}

/* 2. Live Dive Computer HUD & Scroll Progress */
function initDiveComputerHUD() {
  const progress = document.getElementById("scrollProgress");
  const hudDepth = document.getElementById("hudDepth");
  const hudBar = document.getElementById("hudBar");
  const hudBarFill = document.getElementById("hudBarFill");
  const hudZone = document.getElementById("hudZone");
  const hudTemp = document.getElementById("hudTemp");

  function updateHUD() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    if (progress) progress.style.width = (ratio * 100).toFixed(1) + "%";
    doc.style.setProperty("--depth-tint", ratio.toFixed(3));

    const depth = ratio * 30;
    const bar = 1 + depth / 10;
    const temp = (22 - ratio * 7).toFixed(0);

    let zone = "Yüzey · Erdek";
    if (depth >= 24) zone = "30m · 2★ Derin";
    else if (depth >= 14) zone = "18m · 1★ Limiti";
    else if (depth >= 4) zone = "5m · Tanıtım";

    if (hudDepth) hudDepth.textContent = depth.toFixed(1);
    if (hudBar) hudBar.textContent = bar.toFixed(1) + " BAR";
    if (hudTemp) hudTemp.textContent = temp + "°C";
    if (hudZone) hudZone.textContent = zone;
    if (hudBarFill) hudBarFill.style.height = Math.max(4, ratio * 100) + "%";
  }

  window.addEventListener("scroll", updateHUD, { passive: true });
  updateHUD();
}

/* 3. Live Erdek Weather & Sea Condition Bar (Open-Meteo API) */
function initLiveErdekWeather() {
  const tempEl = document.getElementById("wxTemp");
  const windEl = document.getElementById("wxWind");
  const dirEl = document.getElementById("wxDir");
  const statusEl = document.getElementById("wxStatus");
  if (!tempEl || !windEl || !statusEl) return;

  function degToCompass(deg) {
    const dirs = ["Kuzey (Yıldız)", "KD (Poyraz)", "Doğu (Gündoğusu)", "GD (Keşişleme)", "Güney (Kıble)", "GB (Lodos)", "Batı", "KB (Karayel)"];
    return dirs[Math.round(deg / 45) % 8];
  }

  function applyMetrics(temp, windKmh, windDeg, isFallback) {
    const knots = (windKmh * 0.539957).toFixed(1);
    tempEl.textContent = `${Math.round(temp)}°C`;
    windEl.textContent = `${Math.round(windKmh)} km/s (${knots} kt)`;
    if (dirEl) dirEl.textContent = degToCompass(windDeg);

    if (windKmh <= 24) {
      statusEl.className = "dive-status-badge";
      statusEl.textContent = isFallback ? "● Erdek Körfezi Dalışa Uygun" : "● Deniz Sakin · Dalışa Uygun";
    } else {
      statusEl.className = "dive-status-badge warn";
      statusEl.textContent = "▲ Rüzgârlı · Kıyı Koyu Planlanır";
    }
  }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${CLUB_CONFIG.coords.lat}&longitude=${CLUB_CONFIG.coords.lon}&current=temperature_2m,wind_speed_10m,wind_direction_10m&timezone=Europe%2FIstanbul`;

  fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error("Weather fetch failed");
      return r.json();
    })
    .then((data) => {
      const c = data && data.current;
      if (!c) throw new Error("No current weather");
      applyMetrics(c.temperature_2m, c.wind_speed_10m, c.wind_direction_10m, false);
    })
    .catch(() => {
      applyMetrics(19, 12, 45, true);
    });
}

/* 4. Safe Intersection Reveal */
function initRevealObserver() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* 5. Mobile Drawer & Active Navigation */
function initMobileNav() {
  const toggle = document.getElementById("mobileToggle");
  const drawer = document.getElementById("mobileDrawer");
  const closeBtn = document.getElementById("mobileClose");
  if (!toggle || !drawer) return;

  const setOpen = (state) => {
    drawer.classList.toggle("open", state);
    drawer.setAttribute("aria-hidden", String(!state));
  };

  toggle.addEventListener("click", () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) setOpen(false);
  });
}

function highlightActiveNav() {
  const file = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-panel nav a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === file || (file === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });
}

/* 6. Live Dive & Service Quote Calculator */
function initQuoteCalculator() {
  const serviceSel = document.getElementById("calcService");
  if (!serviceSel) return;

  const qtyMinus = document.getElementById("qtyMinus");
  const qtyPlus = document.getElementById("qtyPlus");
  const qtyVal = document.getElementById("qtyVal");
  const dateInput = document.getElementById("calcDate");
  const linesWrap = document.getElementById("calcLines");
  const totalEl = document.getElementById("calcTotal");
  const waBtn = document.getElementById("calcWaBtn");
  const addonBoxes = document.querySelectorAll(".calc-addon");

  let qty = 1;

  function renderCalc() {
    const key = serviceSel.value;
    const item = CLUB_CONFIG.prices[key] || CLUB_CONFIG.prices.tanitim;
    const baseTotal = item.price * qty;
    let grandTotal = baseTotal;

    const lines = [{ label: `${item.label} × ${qty}`, amount: baseTotal }];
    const selectedAddonNames = [];

    addonBoxes.forEach((cb) => {
      if (!cb.checked) return;
      const addon = CLUB_CONFIG.addons[cb.value];
      if (!addon) return;
      const mult = addon.perPerson ? qty : 1;
      const amt = addon.price * mult;
      grandTotal += amt;
      const suffix = addon.perPerson && qty > 1 ? ` × ${qty}` : "";
      lines.push({ label: addon.label + suffix, amount: amt });
      selectedAddonNames.push(addon.label + suffix);
    });

    if (linesWrap) {
      linesWrap.innerHTML = lines
        .map(
          (l) => `<div class="summary-line">
            <span>${l.label}</span>
            <strong class="mono">${formatTL(l.amount)}</strong>
          </div>`
        )
        .join("");
    }
    if (totalEl) totalEl.textContent = formatTL(grandTotal);
    if (qtyVal) qtyVal.textContent = qty;

    if (waBtn) {
      const dateStr = dateInput && dateInput.value ? formatDateTR(dateInput.value) : "Esnek / Birlikte Planlayalım";
      const msg =
        `Merhaba Erdek Dalış Kulübü, web sitenizdeki hesaplayıcı üzerinden planlama yaptım:\n` +
        `• Seçilen Hizmet: ${item.label}\n` +
        `• Kişi / Adet: ${qty}\n` +
        (selectedAddonNames.length ? `• Ek Hizmetler: ${selectedAddonNames.join(", ")}\n` : "") +
        `• Tercih Edilen Tarih: ${dateStr}\n` +
        `• Hesaplanan Tutar: ${formatTL(grandTotal)}\n` +
        `Müsaitlik ve rezervasyon bilgisi alabilir miyim?`;
      waBtn.href = buildWhatsAppUrl(msg);
    }
  }

  serviceSel.addEventListener("change", renderCalc);
  if (dateInput) dateInput.addEventListener("change", renderCalc);
  addonBoxes.forEach((cb) => cb.addEventListener("change", renderCalc));

  if (qtyMinus) {
    qtyMinus.addEventListener("click", () => {
      qty = Math.max(1, qty - 1);
      renderCalc();
    });
  }
  if (qtyPlus) {
    qtyPlus.addEventListener("click", () => {
      qty = Math.min(12, qty + 1);
      renderCalc();
    });
  }

  renderCalc();
}

/* 7. 3-Step Smart Dive Matcher Wizard */
function initDiveMatcherWizard() {
  const body = document.getElementById("wizardBody");
  if (!body) return;

  const steps = [
    {
      title: "1/3 · Daha önce tüplü dalış deneyimin veya TSSF belgen var mı?",
      key: "exp",
      options: [
        { label: "İlk kez dalacağım (Deneyimim yok)", sub: "Sıfırdan güvenli başlangıç", val: "none" },
        { label: "1 Yıldız Dalıcı belgem var", sub: "18m sertifikalı dalıcıyım", val: "1star" },
        { label: "2 Yıldız Dalıcı belgem var", sub: "30m & gece dalışı yetkiliyim", val: "2star" },
        { label: "Sertifikalıyım, günübirlik keşif dalışı arıyorum", sub: "Tavşan Adası, Marmara Adası veya Gece", val: "certified" }
      ]
    },
    {
      title: "2/3 · Yaş aralığın hangisi?",
      key: "age",
      options: [
        { label: "14 yaşındayım", sub: "1 Yıldız başlangıç yaşına uygun", val: "14" },
        { label: "15 – 17 yaş arası", sub: "1 ve 2 Yıldız kurslarına uygun", val: "15-17" },
        { label: "18 yaş ve üzeri", sub: "Tüm eğitim ve dalışlara uygun", val: "18+" },
        { label: "14 yaş altı (Ailece bilgi alıyorum)", sub: "Birebir eğitmen danışmanlığı", val: "under14" }
      ]
    },
    {
      title: "3/3 · Erdek'te en çok ne deneyimlemek istiyorsun?",
      key: "goal",
      options: [
        { label: "Tek günde su altını keşfetmek", sub: "Tanıtım veya Tavşan Adası dalışı", val: "discover" },
        { label: "Uluslararası geçerli TSSF sertifikası almak", sub: "1, 2 veya 3 Yıldız dalıcı kursu", val: "cert" },
        { label: "Gece dalışı veya özel uzmanlık geliştirmek", sub: "17 TSSF uzmanlık & gece dalışı", val: "spec" },
        { label: "Fotoğraf / video anısı ile dalış yapmak", sub: "Dalış + Sualtı Video-Foto çekimi", val: "photo" }
      ]
    }
  ];

  let stepIdx = 0;
  const ans = {};

  function renderWizard() {
    [0, 1, 2].forEach((i) => {
      const pip = document.getElementById("wPip" + i);
      if (pip) pip.classList.toggle("active", i <= stepIdx);
    });

    if (stepIdx < steps.length) {
      const s = steps[stepIdx];
      body.innerHTML = `
        <h3 class="wizard-title">${s.title}</h3>
        <div class="wizard-options">
          ${s.options
            .map(
              (o) => `<button type="button" class="wizard-opt" data-val="${o.val}">
                <div>
                  <strong>${o.label}</strong>
                  <small>${o.sub}</small>
                </div>
                <span class="text-cyan">${SVG_ICONS.arrowRight}</span>
              </button>`
            )
            .join("")}
        </div>
      `;
      body.querySelectorAll(".wizard-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          ans[s.key] = btn.dataset.val;
          stepIdx++;
          renderWizard();
        });
      });
    } else {
      let recTitle = "Tanıtım Dalışı (Birebir Eğitmen Eşliğinde)";
      let recPrice = "2.000 TL";
      let recDesc =
        "Hiç dalış tecrübesi gerektirmeden, tüm ekipmanlar kulübümüzden sağlanarak eğitmenlerimizle güvenli bir ilk su altı deneyimi yaşayabilirsiniz.";
      let extraTip = "İsterseniz 600 TL farkla Sualtı Video-Foto çekimi ekleyerek ilk dalışınızı ölümsüzleştirebilirsiniz.";

      if (ans.exp === "none" && ans.goal === "cert" && ans.age !== "under14") {
        recTitle = "1 Yıldız Dalıcı Kursu (TSSF)";
        recPrice = "15.000 TL";
        recDesc =
          "12 teorik ders ve 5 deniz dalışı ile su altı haberleşme, ekipman kullanımı ve temel su altı becerilerini öğrenerek 18 metreye kadar dalış yetkisi kazanırsınız.";
        extraTip = "14 yaşını dolduran herkes bu kursla dalış dünyasına resmi adım atabilir.";
      } else if (ans.exp === "1star" && ans.goal === "cert" && (ans.age === "15-17" || ans.age === "18+")) {
        recTitle = "2 Yıldız Dalıcı Kursu (TSSF)";
        recPrice = "15.000 TL";
        recDesc =
          "1 yıldız sonrası 20 dalışını tamamlayanlar için 8 teorik + 5 deniz dalışıyla pusulalı navigasyon, derin dalış, gece dalışı ve kurtarma becerileri kazandırır (30m limit).";
        extraTip = "20 dalış şartınız henüz tamamlanmadıysa önce Tavşan Adası ve Erdek sertifikalı dalışlarıyla dalış sayınızı tamamlayabilirsiniz.";
      } else if (ans.exp === "2star" && ans.goal === "cert" && ans.age === "18+") {
        recTitle = "3 Yıldız Dalıcı Kursu (Dalış Liderliği)";
        recPrice = "15.000 TL";
        recDesc =
          "18 yaşını doldurmuş ve 2 yıldız sonrası 50 dalışı tamamlamış dalıcılar için su altında her düzeyde dalıcıya önderlik yetkisi sunar.";
        extraTip = "Ayrıca TSSF'nin 17 uzmanlık dalından (4.000 TL) dilediğinizi seçebilirsiniz.";
      } else if (ans.goal === "spec" && ans.exp !== "none") {
        recTitle = "Gece Dalışı (2.500 TL) veya TSSF Uzmanlık Kursu (4.000 TL)";
        recPrice = "2.500 TL – 4.000 TL";
        recDesc =
          "Sertifikalı dalıcılar için gece su altı canlılığını keşfetme deneyimi veya TSSF onaylı 17 farklı uzmanlık branşından birinde derinleşme imkânı.";
        extraTip = "Uzmanlık eğitimleri Erdek Körfezi'nin farklı su altı yapılarında uygulamalı yapılır.";
      } else if (ans.exp === "certified" || (ans.exp !== "none" && ans.goal === "discover")) {
        recTitle = "Tavşan Adası Dalışı veya Sertifikalı Erdek Dalışı";
        recPrice = "2.000 TL – 2.500 TL";
        recDesc =
          "Erdek Körfezi, Tavşan Adası ve Marmara Adası Saraylar hattındaki zengin su altı yaşamında rehberli tekne dalışı.";
        extraTip = "Kendi tüpünüzle geliyorsanız 10 lt (500 TL) ve 10 lt üzeri (600 TL) tüp dolum hizmetimizden faydalanabilirsiniz.";
      } else if (ans.age === "under14") {
        recTitle = "Genç Dalıcı Bilgilendirme & Aile Dalış Planlaması";
        recPrice = "Eğitmen Görüşmesi";
        recDesc =
          "1 Yıldız TSSF dalıcı kursu 14 yaş itibarıyla başlamaktadır. 14 yaş altı misafirlerimiz için yaşa uygun güvenli yönlendirme adına doğrudan eğitmenlerimizle görüşebilirsiniz.";
        extraTip = "Aile bireyleri için aynı gün Tanıtım Dalışı (2.000 TL) planlayabiliriz.";
      }

      const waUrl = buildWhatsAppUrl(
        `Merhaba Erdek Dalış Kulübü, web sitenizdeki "Hangi Dalış Sana Uygun?" sihirbazını tamamladım:\n` +
        `• Önerilen Program: ${recTitle} (${recPrice})\n` +
        `Uygun tarihler ve kayıt detayları hakkında bilgi alabilir miyim?`
      );

      body.innerHTML = `
        <div class="wizard-result">
          <div class="row-between-wrap mb-sm">
            <span class="card-tag mb-0">Sana Özel Öneri Hazır</span>
            <span class="mono text-cyan fw-700">${recPrice}</span>
          </div>
          <h3 class="card-title-lg">${recTitle}</h3>
          <p class="mb-sm">${recDesc}</p>
          <p class="wizard-tip">${SVG_ICONS.info}<span>${extraTip}</span></p>
          <div class="row-wrap">
            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">${SVG_ICONS.whatsapp}<span>WhatsApp ile Planla</span></a>
            <a href="egitimler.html" class="btn btn-primary">Tüm Eğitimleri İncele</a>
            <button type="button" class="btn btn-ghost" id="wizardReset">Yeniden Başlat</button>
          </div>
        </div>
      `;

      document.getElementById("wizardReset").addEventListener("click", () => {
        stepIdx = 0;
        renderWizard();
      });
    }
  }

  renderWizard();
}

/* 8. Interactive Underwater Pressure, Color Loss & Air Time Simulator */
function initDepthSimulator() {
  const slider = document.getElementById("depthSlider");
  if (!slider) return;

  const outDepth = document.getElementById("simDepth");
  const outAtm = document.getElementById("simAtm");
  const outAir = document.getElementById("simAir");
  const outLevel = document.getElementById("simLevel");
  const outColor = document.getElementById("simColor");
  const outTime = document.getElementById("simAirTime");
  const diverDot = document.getElementById("simDiverDot");
  const diverLabel = document.getElementById("simDiverLabel");

  function updateSim() {
    const d = Number(slider.value);
    const atm = 1 + d / 10;

    let level = "Yüzey / Şnorkel";
    if (d > 18) level = "2 Yıldız & 3 Yıldız (30m)";
    else if (d > 5) level = "1 Yıldız Dalıcı (18m)";
    else if (d > 0) level = "Tanıtım Dalışı (5m)";

    let colorNote = "Tüm renk spektrumu görünür";
    if (d >= 25) colorNote = "Kırmızı, turuncu ve sarı emilir · Mavi baskın (Fener önerilir)";
    else if (d >= 15) colorNote = "Kırmızı ve turuncu kaybolur · Turkuaz-mavi tonlar";
    else if (d >= 5) colorNote = "Kırmızı ışık emilmeye başlar";

    if (outDepth) outDepth.textContent = d + " m";
    if (outAtm) outAtm.textContent = atm.toFixed(1) + " ATM";
    if (outAir) outAir.textContent = atm.toFixed(1) + "×";
    if (outLevel) outLevel.textContent = level;
    if (outColor) outColor.textContent = colorNote;

    let box = document.getElementById("simSwatches");
    if (!box && outColor) {
      box = document.createElement("div");
      box.id = "simSwatches";
      box.className = "swatches";
      outColor.insertAdjacentElement("afterend", box);
    }
    if (box) {
      const SW = [
        ["Kırmızı", "#ef4444", 10],
        ["Turuncu", "#f97316", 15],
        ["Sarı", "#facc15", 25],
        ["Yeşil", "#22c55e", 40],
        ["Mavi", "#3b82f6", 120]
      ];
      box.innerHTML =
        SW.map(([n, c, L]) => {
          const v = Math.max(0, 1 - d / L);
          return `<div class="swatch"><i style="background:${c};opacity:${(0.1 + 0.9 * v).toFixed(2)}"></i><small>${n} %${Math.round(v * 100)}</small></div>`;
        }).join("") + '<small class="swatch-note">Yaklaşık görünürlük · su altı feneri emilen renkleri geri getirir</small>';
    }

    if (outTime) outTime.textContent = "≈ " + Math.floor((150 * 12) / (20 * atm)) + " dakika";

    if (diverDot) {
      const pct = 8 + (d / 30) * 80;
      diverDot.style.top = pct + "%";
    }
    if (diverLabel) diverLabel.textContent = d + "m";
  }

  slider.addEventListener("input", updateSim);
  updateSim();
}

/* 9. Interactive Dive Spot Explorer (dalis-noktalari.html) */
function initDiveSpotExplorer() {
  const tabs = document.querySelectorAll(".spot-tab");
  if (!tabs.length) return;

  const spots = {
    tavsan: {
      badge: "En Popüler Rota · 2.500 TL",
      title: "Tavşan Adası Dalış Bölgesi",
      desc: "Erdek Körfezi'nin simgesi Tavşan Adası çevresi; kayalık duvarları, zengin balık popülasyonu ve makro su altı canlılığıyla hem sertifikalı dalıcıların hem de su altı fotoğrafçılarının favori rotasıdır.",
      depth: "6m – 26m",
      level: "1★ ve Üzeri",
      highlight: "Kayalık Resif & Makro Yaşam",
      species: ["Denizatı", "Sarı Sünger Kolonileri", "Deniztavşanı (Nudibranch)", "Karagöz & İsparoz Sürüleri"],
      slot: "foto-2.jpg",
      wa: "Tavşan Adası Dalışı (2.500 TL) hakkında müsaitlik bilgisi alabilir miyim?"
    },
    tanitim: {
      badge: "İlk Kez Dalacaklara Özel · 2.000 TL",
      title: "Erdek Sığ Koy & Tanıtım Dalışı Noktası",
      desc: "Rüzgâra kapalı, akıntısız ve kumluk-kayalık geçişli sığ koylarda birebir eğitmen kontrolünde gerçekleşir. Su altında ilk nefesini almak isteyenler için tamamen konforlu bir parkurdur.",
      depth: "3m – 6m",
      level: "Deneyim Gerekmez",
      highlight: "Birebir Eğitmen · Tam Ekipman",
      species: ["Denizyıldızı", "Yengeç & Karides", "Gümüş Balığı Sürüleri", "Posidonia Deniz Çayırları"],
      slot: "foto-1.jpg",
      wa: "Tanıtım Dalışı (2.000 TL) için randevu ve uygun saat bilgisi alabilir miyim?"
    },
    marmara: {
      badge: "Özel Tekne Rotası · Sertifikalı Dalış",
      title: "Marmara Adası Saraylar & Mağara Keşif Hattı",
      desc: "Kulübümüzün arşiv videolarında da yer alan Marmara Adası Saraylar kıyıları ve su altı mağara/kovuk yapıları; berrak mermer tabanı ve ışık oyunlarıyla unutulmaz bir keşif sunar.",
      depth: "12m – 28m",
      level: "1★ / 2★ Dalıcı",
      highlight: "Mağara Kovukları & Mermer Taban",
      species: ["Müren & Kikla", "Renkli Süngerler", "Denizanası", "Kayalık Duvar Florası"],
      slot: "foto-3.jpg",
      wa: "Marmara Adası Saraylar / Sertifikalı Dalış (2.000 TL) planlaması hakkında bilgi alabilir miyim?"
    },
    gece: {
      badge: "Özel Deneyim · 2.500 TL",
      title: "Erdek Gece Dalışı Parkuru",
      desc: "Güneş battıktan sonra su altı bambaşka bir dünyaya dönüşür. Fener ışığında gece avlanan ahtapotlar, karidesler ve yakamoz eşliğinde unutulmaz bir 2 Yıldız deneyimi.",
      depth: "8m – 18m",
      level: "2★ veya Gece Uzmanlığı",
      highlight: "Gece Canlılığı & Fenerle Keşif",
      species: ["Ahtapot", "Gece Karidesi", "İskorpit", "Yakamoz Planktonları"],
      slot: "foto-4.jpg",
      wa: "Gece Dalışı (2.500 TL) programı ve tarihleri hakkında bilgi alabilir miyim?"
    }
  };

  function selectSpot(key) {
    const s = spots[key];
    if (!s) return;
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.spot === key));
    document.getElementById("spotBadge").textContent = s.badge;
    document.getElementById("spotTitle").textContent = s.title;
    document.getElementById("spotDesc").textContent = s.desc;
    document.getElementById("spotDepth").textContent = s.depth;
    document.getElementById("spotLevel").textContent = s.level;
    document.getElementById("spotHighlight").textContent = s.highlight;

    const spWrap = document.getElementById("spotSpecies");
    if (spWrap && s.species) {
      spWrap.innerHTML = s.species.map((sp) => `<span class="species-tag">${SVG_ICONS.fish}<span>${sp}</span></span>`).join("");
    }

    const img = document.getElementById("spotImg");
    if (img) {
      const box = img.closest(".spot-photo");
      if (box) box.classList.remove("is-sample");
      img.dataset.fallbackStep = "0";
      img.dataset.slot = s.slot;
      img.alt = s.title;
      img.src = "assets/img/" + s.slot;
    }
    const wa = document.getElementById("spotWaBtn");
    if (wa) wa.href = buildWhatsAppUrl("Merhaba Erdek Dalış Kulübü, " + s.wa);
  }

  tabs.forEach((t) => t.addEventListener("click", () => selectSpot(t.dataset.spot)));
  selectSpot("tavsan");
}

/* 10. Filterable Gallery & Photo Lightbox (hizmetler-ve-galeri.html) */
function initGalleryAndLightbox() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  const lbClose = document.getElementById("lightboxClose");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.cat;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      items.forEach((item) => {
        const show = cat === "all" || item.dataset.cat === cat;
        item.style.display = show ? "block" : "none";
      });
    });
  });

  if (lightbox && lbImg && items.length) {
    items.forEach((item) => {
      item.addEventListener("click", () => {
        const img = item.querySelector("img");
        const cap = item.querySelector(".gallery-caption");
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
        if (lbCap) lbCap.textContent = cap ? cap.textContent : "";
        lightbox.classList.add("open");
      });
    });

    const closeLb = () => lightbox.classList.remove("open");
    if (lbClose) lbClose.addEventListener("click", closeLb);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLb();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLb();
    });
  }
}

/* 11. Cinema Mode YouTube Video Showcase Modal */
function initVideoCinemaModal() {
  const cards = document.querySelectorAll(".video-card");
  const modal = document.getElementById("videoModal");
  const frame = document.getElementById("cinemaIframe");
  const titleEl = document.getElementById("cinemaTitle");
  const closeBtn = document.getElementById("videoModalClose");
  if (!cards.length || !modal || !frame) return;

  const ytLink = document.getElementById("cinemaYtLink");
  const isLocalFile = location.protocol === "file:";

  function openVideo(ytId, title) {
    const watchUrl = `https://www.youtube.com/watch?v=${ytId}`;
    // YouTube, dosya olarak (file://) açılan sayfalarda gömülü oynatmayı reddeder (Hata 153).
    // Site sunucuda değilse videoyu doğrudan YouTube'da açıyoruz.
    if (isLocalFile) {
      window.open(watchUrl, "_blank", "noopener");
      return;
    }
    if (titleEl) titleEl.textContent = title || "Erdek Dalış Kulübü";
    if (ytLink) ytLink.href = watchUrl;
    const params = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1", origin: location.origin });
    frame.src = `https://www.youtube.com/embed/${ytId}?${params.toString()}`;
    modal.classList.add("open");
  }

  function closeVideo() {
    modal.classList.remove("open");
    frame.src = "";
  }

  cards.forEach((card) => {
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.addEventListener("click", () => openVideo(card.dataset.ytId, card.dataset.ytTitle));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openVideo(card.dataset.ytId, card.dataset.ytTitle);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeVideo);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeVideo();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeVideo();
  });
}

/* 12. FAQ Accordion (iletisim.html) */
function initFaqAccordion() {
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });
}

/* 13. Contact Page WhatsApp Form (iletisim.html) */
function initContactForm() {
  const form = document.getElementById("contactDiveForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fName").value.trim();
    const topic = document.getElementById("fTopic").value;
    const people = document.getElementById("fPeople").value;
    const dateVal = document.getElementById("fDate").value;
    const date = dateVal ? formatDateTR(dateVal) : "Henüz net değil";
    const note = document.getElementById("fNote").value.trim();

    const msg =
      `Merhaba Erdek Dalış Kulübü, web sitenizdeki iletişim formundan yazıyorum:\n` +
      (name ? `• Ad Soyad: ${name}\n` : "") +
      `• Konu / Hizmet: ${topic}\n` +
      `• Kişi Sayısı: ${people}\n` +
      `• Planlanan Tarih: ${date}\n` +
      (note ? `• Notum: ${note}\n` : "") +
      `Dönüş yapabilir misiniz?`;

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  });
}

/* 14. Extras: WhatsApp FAB (SVG icon), Date Min=Today, Lightbox Arrows, Drawer ESC */
function initExtras() {
  if (!document.querySelector(".wa-fab")) {
    const fab = document.createElement("a");
    fab.className = "wa-fab";
    fab.href = buildWhatsAppUrl("Merhaba Erdek Dalış Kulübü, bilgi almak istiyorum.");
    fab.target = "_blank";
    fab.rel = "noopener";
    fab.setAttribute("aria-label", "WhatsApp ile yazın");
    fab.innerHTML = `${SVG_ICONS.whatsapp}<span class="wa-fab-label">WhatsApp</span>`;
    document.body.appendChild(fab);
  }

  const today = todayISO();
  document.querySelectorAll('input[type="date"]').forEach((i) => {
    i.min = today;
  });

  const lb = document.getElementById("lightbox");
  const items = document.querySelectorAll(".gallery-item");
  if (lb && items.length) {
    let cur = null;
    const visible = () => Array.from(items).filter((i) => i.style.display !== "none");
    items.forEach((i) => {
      i.tabIndex = 0;
      i.setAttribute("role", "button");
      i.addEventListener("click", () => { cur = i; });
      i.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          i.click();
        }
      });
    });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open") || !cur) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const list = visible();
      const idx = list.indexOf(cur);
      if (idx < 0) return;
      list[(idx + (e.key === "ArrowRight" ? 1 : list.length - 1)) % list.length].click();
    });
  }

  const drawer = document.getElementById("mobileDrawer");
  if (drawer) {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
      }
    });
  }
}

/* 15. Dalış Günlüğü (egitimler.html) — localStorage */
function todayISO() {
  return new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function initDiveLog() {
  if (!document.getElementById("diveLog")) return;
  const KEY = "erdekDiveLog";
  const $ = (id) => document.getElementById(id);
  let st = { level: "1", dives: [] };
  try {
    const r = JSON.parse(localStorage.getItem(KEY));
    if (r && Array.isArray(r.dives)) st = { level: r.level === "2" ? "2" : "1", dives: r.dives };
  } catch (e) {}
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  };

  function render() {
    const target = st.level === "2" ? 50 : 20;
    const next = st.level === "2" ? "3★" : "2★";
    const n = st.dives.length;
    const pct = Math.min(100, Math.round((n / target) * 100));
    $("dlLevel").value = st.level;
    $("dlFill").style.width = pct + "%";
    $("dlBarWrap").setAttribute("aria-valuenow", pct);
    $("dlStatus").textContent =
      n >= target
        ? `${n}/${target} · ${next} dalış şartı tamamlandı`
        : `${n}/${target} dalış · ${next} için ${target - n} dalış kaldı`;
    const wa = $("dlWa");
    wa.hidden = n < target;
    wa.href = buildWhatsAppUrl(
      `Merhaba Erdek Dalış Kulübü, ${next} kursu için dalış şartını tamamladım (${n} dalış). Kayıt ve takvim bilgisi alabilir miyim?`
    );
    const list = $("dlList");
    list.innerHTML = "";
    st.dives
      .slice(-5)
      .reverse()
      .forEach((d) => {
        const li = document.createElement("li");
        li.textContent = `${formatDateTR(d.d)} · ${d.p}`;
        list.appendChild(li);
      });
  }

  $("dlLevel").addEventListener("change", (e) => {
    st.level = e.target.value === "2" ? "2" : "1";
    save();
    render();
  });
  $("dlAdd").addEventListener("click", () => {
    st.dives.push({ d: todayISO(), p: $("dlPlace").value });
    save();
    render();
  });
  $("dlUndo").addEventListener("click", () => {
    st.dives.pop();
    save();
    render();
  });
  $("dlReset").addEventListener("click", () => {
    if (st.dives.length && !confirm("Tüm dalış kayıtları silinsin mi?")) return;
    st.dives = [];
    save();
    render();
  });
  render();
}

/* 16. Ay Evresi Notu (SVG ikonlu, emojisiz) */
function moonInfo(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const days = (Date.UTC(y, m - 1, d, 12) - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
  const p = (((days / 29.530588853) % 1) + 1) % 1;
  const names = [
    "Yeni Ay",
    "Büyüyen Hilal",
    "İlk Dördün",
    "Büyüyen Şişkin Ay",
    "Dolunay",
    "Küçülen Şişkin Ay",
    "Son Dördün",
    "Küçülen Hilal"
  ];
  const i = Math.round(p * 8) % 8;
  return { name: names[i], ill: Math.round(((1 - Math.cos(2 * Math.PI * p)) / 2) * 100) };
}

function initMoonNotes() {
  [
    ["calcDate", "calcService"],
    ["fDate", "fTopic"]
  ].forEach(([dId, sId]) => {
    const dateEl = document.getElementById(dId);
    const selEl = document.getElementById(sId);
    if (!dateEl || !selEl) return;
    const note = document.createElement("p");
    note.className = "moon-note";
    note.hidden = true;
    dateEl.insertAdjacentElement("afterend", note);

    function update() {
      if (!dateEl.value) {
        note.hidden = true;
        return;
      }
      const mo = moonInfo(dateEl.value);
      let txt = `${mo.name} · yaklaşık %${mo.ill} aydınlık`;
      if (/gece/i.test(selEl.value)) {
        txt +=
          mo.ill <= 25
            ? " — karanlık gece: fener ışığı ve yakamoz için çok uygun."
            : mo.ill >= 75
              ? " — dolunaya yakın: yüzey aydınlık olur, yakamoz karanlık gecelerde daha rahat görülür."
              : "";
      }
      note.innerHTML = `${SVG_ICONS.moon}<span>${txt}</span>`;
      note.hidden = false;
    }

    dateEl.addEventListener("change", update);
    selEl.addEventListener("change", update);
  });
}


/* 14. Live Google Reviews via Featurable API (Original Turkish Text Only) */
function initGoogleReviews() {
  const grid = document.getElementById("reviewsGrid");
  if (!grid) return;

  const widgetId = grid.dataset.featurableId || "f40f396f-c6be-442e-98ba-cac5e0567d65";
  const ratingBar = document.getElementById("googleRatingBar");
  const fallbackMapsUrl = "https://www.google.com/maps/search/?api=1&query=Erdek+Dalis+Kulubu+Balikesir";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseStars(val) {
    if (typeof val === "number") return Math.max(1, Math.min(5, Math.round(val)));
    const map = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
    const k = String(val || "").toUpperCase().trim();
    if (map[k]) return map[k];
    const n = parseFloat(k);
    return Number.isFinite(n) ? Math.max(1, Math.min(5, Math.round(n))) : 5;
  }

  function extractOriginalText(r) {
    let raw = "";
    if (r && typeof r.originalText === "string" && r.originalText.trim()) {
      raw = r.originalText;
    } else if (r && r.originalText && typeof r.originalText.text === "string" && r.originalText.text.trim()) {
      raw = r.originalText.text;
    } else if (r && typeof r.originalComment === "string" && r.originalComment.trim()) {
      raw = r.originalComment;
    } else if (r && typeof r.comment === "string" && r.comment.trim()) {
      raw = r.comment;
    } else if (r && typeof r.text === "string" && r.text.trim()) {
      raw = r.text;
    } else if (r && r.text && typeof r.text.text === "string" && r.text.text.trim()) {
      raw = r.text.text;
    } else if (r && typeof r.reviewText === "string" && r.reviewText.trim()) {
      raw = r.reviewText;
    }

    raw = String(raw || "").trim();
    if (!raw) return "";

    // Google API "İngilizce Çeviri \n\n(Original)\nOrijinal Türkçe Metin" formatını temizle
    const origMatch = raw.match(/(?:\r?\n)+\s*\((?:Original|Orijinal)\)\s*(?:\r?\n)+([\s\S]+)$/i);
    if (origMatch && origMatch[1] && origMatch[1].trim()) {
      return origMatch[1].trim();
    }

    return raw;
  }

  function formatReviewDateTR(isoStr, relStr) {
    if (isoStr) {
      const d = new Date(isoStr);
      if (!Number.isNaN(d.getTime())) {
        const months = [
          "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
          "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
        ];
        return `${months[d.getMonth()]} ${d.getFullYear()} · Google Yorumu`;
      }
    }
    return relStr ? `${relStr} · Google Yorumu` : "Google Haritalar Yorumu";
  }

  function renderStarSvgRow(count) {
    const star = '<svg class="ico-sm ico-fill-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    return `<div class="star-row mb-sm" aria-label="5 üzerinden ${count} yıldız">${star.repeat(count)}</div>`;
  }

  async function fetchWidgetData() {
    const endpoints = [
      `https://featurable.com/api/v2/widgets/${widgetId}`,
      `https://featurable.com/api/v1/widgets/${widgetId}`
    ];
    for (const url of endpoints) {
      try {
        const res = await fetch(url, { headers: { Accept: "application/json" } });
        if (!res.ok) continue;
        const data = await res.json();
        const widget = data && data.widget ? data.widget : data;
        const reviews = Array.isArray(widget && widget.reviews)
          ? widget.reviews
          : Array.isArray(data && data.reviews)
            ? data.reviews
            : [];
        if (reviews.length) {
          return { widget, reviews };
        }
      } catch (_) {
        // Sonraki uç noktayı dene
      }
    }
    return null;
  }

  fetchWidgetData().then((payload) => {
    if (!payload) return;
    const { widget, reviews } = payload;

    const loc = (widget && (widget.gbpLocation || widget.location)) || {};
    const avg = Number(loc.averageRating || widget.averageRating || 0);
    const total = Number(loc.totalReviewCount || widget.totalReviewCount || reviews.length);
    const mapsUri = loc.writeAReviewUri || loc.mapsUri || widget.googleMapsUri || fallbackMapsUrl;

    if (ratingBar && (avg > 0 || total > 0)) {
      const scoreText = avg > 0 ? `${avg.toFixed(1)} ★` : "5.0 ★";
      ratingBar.innerHTML = `
        <span>Google Puanı:</span>
        <span class="g-score">${escapeHtml(scoreText)}</span>
        <span>(${escapeHtml(total)} doğrulanmış yorum)</span>
        <a href="${escapeHtml(mapsUri)}" target="_blank" rel="noopener" class="g-link">Google'da Gör &amp; Yorum Yaz</a>
      `;
      ratingBar.hidden = false;
    }

    const normalized = reviews
      .map((r) => {
        const text = extractOriginalText(r);
        const stars = parseStars(r.rating != null ? r.rating : r.starRating);
        const authorName =
          (r.author && r.author.name) ||
          (r.reviewer && r.reviewer.displayName) ||
          r.authorName ||
          "Google Kullanıcısı";
        const dateLabel = formatReviewDateTR(
          r.publishedAt || r.createTime || r.updateTime,
          r.relativePublishTimeDescription
        );
        return { text, stars, authorName, dateLabel };
      })
      .filter((item) => item.text.length > 0 && item.stars >= 4);

    if (!normalized.length) return;

    const displayCount = normalized.length >= 6 ? 6 : normalized.length >= 3 ? 3 : normalized.length;
    const selected = normalized.slice(0, displayCount);

    grid.innerHTML = selected
      .map((item, idx) => {
        const isLong = item.text.length > 240;
        const shortText = isLong ? `${item.text.slice(0, 235).trim()}...` : item.text;
        return `
          <article class="testimonial-card reveal visible">
            <div>
              ${renderStarSvgRow(item.stars)}
              <p class="testimonial-quote" data-full="${escapeHtml(item.text)}" data-short="${escapeHtml(shortText)}">"${escapeHtml(shortText)}"</p>
              ${isLong ? `<button type="button" class="review-more-btn" data-review-toggle="${idx}">Devamını oku</button>` : ""}
            </div>
            <div class="testimonial-author">
              <strong>${escapeHtml(item.authorName)}</strong>
              <span>${escapeHtml(item.dateLabel)}</span>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-review-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const quoteEl = btn.previousElementSibling;
        if (!quoteEl) return;
        const expanded = btn.dataset.expanded === "1";
        quoteEl.textContent = `"${expanded ? quoteEl.dataset.short : quoteEl.dataset.full}"`;
        btn.textContent = expanded ? "Devamını oku" : "Küçült";
        btn.dataset.expanded = expanded ? "0" : "1";
      });
    });
  });
}
