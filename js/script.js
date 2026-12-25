/* Shared interactions for SETARA */
(() => {
  const detectForcedDesktopMode = () => {
    const physicalWidth = window.screen?.width || window.innerWidth;
    const layoutWidth = document.documentElement.clientWidth;
    const isSmallDevice = physicalWidth <= 480;
    const isRenderingWide = layoutWidth >= 800;
    document.documentElement.classList.toggle(
      "forced-desktop-mode",
      isSmallDevice && isRenderingWide,
    );
  };
  detectForcedDesktopMode();
  window.addEventListener("resize", detectForcedDesktopMode);
  window.addEventListener("orientationchange", detectForcedDesktopMode);
  const EMAILJS_PUBLIC_KEY = "bYLInAvQ278R9-qke";
  const EMAILJS_SERVICE_ID = "service_femfd7h";
  const EMAILJS_TEMPLATE_ID = "template_0iaygds";
  if (window.emailjs) {
    window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }
  const body = document.body;
  const t = (enText, idText) =>
    document.documentElement.lang === "id" ? idText : enText;
  const loader = document.getElementById("site-loader");
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  const scrollTopButton = document.querySelector(".scroll-top");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const closeMenu = () => {
    if (!menuToggle || !primaryNav) return;
    menuToggle.classList.remove("is-open");
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", t("Open navigation", "Buka navigasi"));
    body.classList.remove("menu-open");
  };
  const openMenu = () => {
    if (!menuToggle || !primaryNav) return;
    menuToggle.classList.add("is-open");
    primaryNav.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", t("Close navigation", "Tutup navigasi"));
    body.classList.add("menu-open");
  };
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      primaryNav.classList.contains("is-open") ? closeMenu() : openMenu();
    });
    primaryNav
      .querySelectorAll("a")
      .forEach((link) => link.addEventListener("click", closeMenu));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
      closeMenu();
    });
  });
  if (scrollTopButton) {
    const toggleScrollTop = () => {
      scrollTopButton.classList.toggle("is-visible", window.scrollY > 500);
    };
    window.addEventListener("scroll", toggleScrollTop, { passive: true });
    toggleScrollTop();
    scrollTopButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }
  const revealItems = document.querySelectorAll(".reveal");
  if (revealItems.length) {
    document.documentElement.classList.add("reveal-ready");
    if ("IntersectionObserver" in window && !reducedMotion) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -28px" },
      );
      revealItems.forEach((item) => revealObserver.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  }
  if (!reducedMotion) {
    document.querySelectorAll(".button").forEach((button) => {
      button.addEventListener("pointerdown", (event) => {
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement("span");
        const size = Math.max(rect.width, rect.height);
        ripple.className = "ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${event.clientX - rect.left}px`;
        ripple.style.top = `${event.clientY - rect.top}px`;
        button.querySelector(".ripple")?.remove();
        button.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove(), {
          once: true,
        });
      });
    });
  }
  const heroImage = document.querySelector("[data-parallax]");
  if (heroImage && !reducedMotion) {
    let frameRequested = false;
    const updateParallax = () => {
      const hero = heroImage.closest(".hero");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const offset = Math.max(-22, Math.min(22, -rect.top * 0.055));
      heroImage.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
      frameRequested = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!frameRequested) {
          window.requestAnimationFrame(updateParallax);
          frameRequested = true;
        }
      },
      { passive: true },
    );
    updateParallax();
  }
  const originSlider = document.getElementById("originSlider");
  if (originSlider) {
    const slides = [...originSlider.querySelectorAll(".slide")];
    const dots = [...originSlider.querySelectorAll(".dot")];
    const captionText = originSlider.querySelector(".slide-caption-text");
    const prevButton = originSlider.querySelector("[data-slider-prev]");
    const nextButton = originSlider.querySelector("[data-slider-next]");
    const autoplayDelay = Number(originSlider.dataset.autoplay) || 5000;
    let activeIndex = 0;
    let autoplayTimer = null;
    const updateActiveCaption = () => {
      if (!captionText) return;
      const activeSlide = slides[activeIndex];
      if (!activeSlide) return;
      captionText.textContent = activeSlide.dataset.caption || "";
    };
    window.setaraRefreshSliderCaption = updateActiveCaption;
    const goToSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, i) =>
        slide.classList.toggle("is-active", i === activeIndex),
      );
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === activeIndex);
        dot.setAttribute("aria-selected", String(i === activeIndex));
      });
      updateActiveCaption();
    };
    const nextSlide = () => goToSlide(activeIndex + 1);
    const prevSlide = () => goToSlide(activeIndex - 1);
    const stopAutoplay = () => {
      if (autoplayTimer) window.clearInterval(autoplayTimer);
    };
    const startAutoplay = () => {
      if (reducedMotion || slides.length < 2) return;
      stopAutoplay();
      autoplayTimer = window.setInterval(nextSlide, autoplayDelay);
    };
    nextButton?.addEventListener("click", () => {
      nextSlide();
      startAutoplay();
    });
    prevButton?.addEventListener("click", () => {
      prevSlide();
      startAutoplay();
    });
    dots.forEach((dot, i) =>
      dot.addEventListener("click", () => {
        goToSlide(i);
        startAutoplay();
      }),
    );
    originSlider.addEventListener("mouseenter", stopAutoplay);
    originSlider.addEventListener("mouseleave", startAutoplay);
    originSlider.addEventListener("focusin", stopAutoplay);
    originSlider.addEventListener("focusout", startAutoplay);
    let touchStartX = 0;
    originSlider.addEventListener("pointerdown", (event) => {
      touchStartX = event.clientX;
    });
    originSlider.addEventListener("pointerup", (event) => {
      const delta = event.clientX - touchStartX;
      if (Math.abs(delta) < 40) return;
      delta > 0 ? prevSlide() : nextSlide();
      startAutoplay();
    });
    goToSlide(0);
    startAutoplay();
  }
  const requestModal = document.getElementById("requestModal");
  const requestForm = document.getElementById("requestForm");
  const requestNote = document.getElementById("requestModalNote");
  const openRequestTriggers = document.querySelectorAll("[data-open-request]");
  const closeRequestTriggers = document.querySelectorAll(
    "[data-close-request]",
  );
  let lastFocusedBeforeModal = null;
  const openRequestModal = () => {
    if (!requestModal) return;
    closeMenu();
    lastFocusedBeforeModal = document.activeElement;
    requestModal.classList.add("is-open");
    requestModal.setAttribute("aria-hidden", "false");
    body.classList.add("menu-open");
    window.setTimeout(() => document.getElementById("reqName")?.focus(), 200);
  };
  const closeRequestModal = () => {
    if (!requestModal) return;
    requestModal.classList.remove("is-open");
    requestModal.setAttribute("aria-hidden", "true");
    body.classList.remove("menu-open");
    lastFocusedBeforeModal?.focus();
  };
  openRequestTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openRequestModal();
    });
  });
  closeRequestTriggers.forEach((trigger) =>
    trigger.addEventListener("click", closeRequestModal),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && requestModal?.classList.contains("is-open"))
      closeRequestModal();
  });
  if (requestForm) {
    requestForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = requestForm.name.value.trim();
      const email = requestForm.email.value.trim();
      const message = requestForm.message.value.trim();
      if (!name || !email || !message) {
        if (requestNote)
          requestNote.textContent =
            t("Please fill in all fields first.", "Mohon lengkapi semua kolom terlebih dahulu.");
        return;
      }
      if (!window.emailjs) {
        openMailtoFallback({ name, email, message });
        return;
      }
      const submitButton = requestForm.querySelector(".request-submit");
      if (submitButton) submitButton.disabled = true;
      if (requestNote) requestNote.textContent = t("Sending your request…", "Mengirim permintaan…");
      window.emailjs
        .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { name, email, message })
        .then(() => {
          if (requestNote)
            requestNote.textContent =
              t("Your request has been sent. Thank you!", "Permintaan berhasil dikirim. Terima kasih!");
          requestForm.reset();
          window.setTimeout(() => {
            closeRequestModal();
            if (requestNote) requestNote.textContent = "";
          }, 1800);
        })
        .catch((err) => {
          console.error("EmailJS:", err);
          if (requestNote)
            requestNote.textContent = `${t("Failed", "Gagal")}: ${err.status} - ${err.text || err.message}`;
        })
        .finally(() => {
          if (submitButton) submitButton.disabled = false;
        });
    });
  }
  const SETARA_FALLBACK_EMAIL = "info@senyumtaninusantara.com";
  function openMailtoFallback({ name, email, message }) {
    const subject = `Permintaan Baru dari ${name}`;
    const body = `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
    const mailtoUrl = `mailto:${SETARA_FALLBACK_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  }
  const animateCount = (el) => {
    const target = parseInt(el.dataset.target, 10);
    if (!target || el.dataset.animated) return;
    el.dataset.animated = "true";
    if (reducedMotion) {
      el.textContent = target.toLocaleString("id-ID");
      return;
    }
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString("id-ID");
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        el.textContent = target.toLocaleString("id-ID");
      }
    };
    window.requestAnimationFrame(tick);
  };
  const initCounters = () => {
    const counters = document.querySelectorAll(
      ".count-num:not([data-animated])",
    );
    if (!counters.length) return;
    if ("IntersectionObserver" in window) {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCount(entry.target);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.4 },
      );
      counters.forEach((el) => counterObserver.observe(el));
    } else {
      counters.forEach(animateCount);
    }
  };
  initCounters();
  window.setaraInitCounters = initCounters;
  window.addEventListener("load", () => {
    window.setTimeout(
      () => loader?.classList.add("is-hidden"),
      reducedMotion ? 0 : 320,
    );
  });
  window.setTimeout(() => loader?.classList.add("is-hidden"), 2400);
})();
/* SETARA — Multi-language switcher (ID default, EN toggle) */
(() => {
  const STORAGE_KEY = "setara-lang";
  const id = {
      "privacy.title": "Kebijakan <em>Privasi</em>",
      "footer.privacy": "Kebijakan Privasi",
      "privacy.0": "Data yang kami kumpulkan",
      "privacy.1": "Saat memakai form permintaan, Anda memberikan nama, alamat email, dan isi pesan.",
      "privacy.2": "Cara kami menggunakannya",
      "privacy.3": "Data ini hanya dipakai untuk membalas permintaan Anda dan menindaklanjuti kemungkinan kerja sama. Kami tidak menjual data Anda.",
      "privacy.4": "Layanan pihak ketiga",
      "privacy.5": "Pesan form dikirim melalui EmailJS dan penyedia email kami. Web ini juga memuat Google Fonts, Google Maps, dan skrip dari jsDelivr. Penyedia tersebut dapat menerima data teknis seperti alamat IP Anda.",
      "privacy.6": "Penyimpanan di browser",
      "privacy.7": "Kami menyimpan pilihan bahasa di browser Anda agar web terbuka dalam bahasa itu pada kunjungan berikutnya.",
      "privacy.8": "Pilihan Anda",
      "privacy.9": "Anda dapat meminta untuk melihat, memperbaiki, atau menghapus data yang Anda kirim dengan menghubungi <a href=\"mailto:info@senyumtaninusantara.com\">info@senyumtaninusantara.com</a>.",
      "modal.submitArrow": "Kirim Permintaan <span aria-hidden=\"true\">→</span>",
      "nav.beranda": "Beranda",
      "nav.about": "Tentang Kami",
      "nav.product": "Produk",
      "nav.contact": "Kontak",
      "nav.request": "Ajukan Permintaan",
      "index.hero.eyebrow": "Dari Nusantara untuk dunia",
      "index.hero.title": "PT SENYUM TANI <em>NUSANTARA</em>",
      "index.hero.copy": "Membawa karakter terbaik kopi Indonesia dari kebun pilihan menuju mitra global, dengan kualitas yang terukur dan relasi yang berkelanjutan.",
      "index.hero.explore": "Lihat Produk",
      "index.hero.contact": "Hubungi Kami",
      "index.badge.label": "Asli<br />Indonesia",
      "index.intro.eyebrow": "Tentang Kami",
      "index.intro.title": "Berakar dari asal.<br /><em>Siap untuk dunia.</em>",
      "index.intro.p1": "SETARA adalah perusahaan ekspor kopi Indonesia yang berkomitmen menghadirkan green bean berkualitas tinggi dari petani lokal ke pasar internasional.",
      "index.intro.p2": "Kami menjaga setiap tahap perjalanan kopi—dari pemilihan asal, kurasi mutu, hingga kesiapan ekspor—dengan fondasi kualitas, kepercayaan, dan keberlanjutan.",
      "index.intro.trust1": "<strong>Asal pilihan</strong><br />Terhubung dengan kebun dan komunitas pilihan.",
      "index.intro.trust2": "<strong>Berorientasi ekspor</strong><br />Setiap lot disiapkan dengan perhatian pada detail.",
      "index.intro.link": "Kenali SETARA",
      "index.map.title": "PT Senyum Tani Nusantara Ekspor menjangkau perdagangan pasar global",
      "index.stats.tons.number": "<span class=\"count-num\" data-target=\"1000\">0</span>+ Ton",
      "index.stats.tons.label": "Produksi Tahunan",
      "index.stats.farmers.number": "<span class=\"count-num\" data-target=\"30\">0</span>+ Petani",
      "index.stats.farmers.label": "Tahun Pengalaman",
      "index.stats.global.number": "Global",
      "index.stats.global.label": "Jangkauan Pasar",
      "index.partner.eyebrow": "Kemitraan",
      "index.partner.title": "Our <em>Partner</em>",
      "index.partner.lead": "Kami bekerja sama dengan institusi terpercaya untuk memastikan kualitas dan layanan terbaik.",
      "index.partner.cta": "Hubungi Kami",
      "footer.pages.title": "Semua Halaman",
      "footer.products.title": "Produk Kami",
      "footer.contact.title": "Hubungi Kami",
      "footer.copyright": "Copyright © 2026 SETARA — Senyum Tani Nusantara. Seluruh hak cipta dilindungi.",
      "footer.backtotop": "Kembali ke atas <span aria-hidden=\"true\">↑</span>",
      "modal.eyebrow": "Ajukan Permintaan",
      "modal.title": "Ceritakan kebutuhan Anda",
      "modal.lead": "Isi form singkat ini, permintaan Anda akan langsung dibuka lewat aplikasi email menuju tim kami.",
      "modal.label.name": "Nama",
      "modal.label.email": "Email",
      "modal.label.message": "Permintaan",
      "modal.submit": "Kirim Permintaan",
      "about.breadcrumb": "Tentang Kami",
      "about.hero.eyebrow": "Kisah kami",
      "about.hero.title": "PT SENYUM <em>TANI NUSANTARA</em>",
      "about.hero.lead": "Jembatan tepercaya antara asal kopi Indonesia yang istimewa dengan para pembeli terbaik di dunia.",
      "about.story.eyebrow": "Siapa kami",
      "about.story.title": "Perjalanan ekspor yang lebih baik dimulai dari <em>asalnya.</em>",
      "about.story.p1": "Kami hadir untuk memperkenalkan kekayaan kopi Indonesia melalui green bean yang dipilih dengan cermat. Kami membangun hubungan yang bertumbuh bersama petani, mitra pengolahan, dan pembeli internasional.",
      "about.story.p2": "Dengan perhatian pada konsistensi, transparansi, dan kesiapan ekspor, kami merawat setiap lot agar karakter khas asalnya tetap sampai ke tujuan.",
      "about.story.signature": "<strong>SETARA</strong><br />Perusahaan Ekspor Kopi Indonesia",
      "about.origin.card": "<strong>Indonesia</strong><br />Lanskap dengan karakter kopi yang khas di tiap daerahnya.",
      "about.values.eyebrow": "Yang memandu kami",
      "about.values.title": "Dibangun di atas <em>nilai-nilai</em> yang abadi.",
      "about.values.desc": "Keempat prinsip ini menjaga cara kami memilih, memproses, dan memperkenalkan kopi Indonesia ke pasar dunia.",
      "about.value1.title": "Sumber Terpercaya",
      "about.value1.desc": "Dipilih langsung dari petani lokal terbaik dengan standar kualitas yang terjaga.",
      "about.value2.title": "Proses Higienis",
      "about.value2.desc": "Diproses melalui sistem produksi yang bersih, aman, dan memenuhi standar operasional.",
      "about.value3.title": "Jaminan Mutu",
      "about.value3.desc": "Setiap produk melewati proses inspeksi dan kurasi untuk memastikan kualitas terbaik.",
      "about.value4.title": "Kemitraan Berkelanjutan",
      "about.value4.desc": "Mendukung kesejahteraan petani melalui praktik bisnis yang adil, transparan, dan berkelanjutan.",
      "about.values.pdf": "Lihat PDF Company Profile",
      "about.gallery.eyebrow": "Di balik biji kopi",
      "about.gallery.title": "Dari pembibitan menuju <em>kebun yang terus tumbuh.</em>",
      "about.gallery.desc": "Sekilas proses di lapangan — bagaimana setiap bibit dirawat sebelum menjadi kopi yang siap diekspor.",
      "about.quote": "Kami percaya kemitraan kopi yang paling kuat lahir dari kejelasan, perhatian, dan rasa hormat bersama terhadap asalnya.",
      "product.breadcrumb": "Produk",
      "product.hero.eyebrow": "Biji Kopi pilihan",
      "product.hero.title": "Produk <em>Kami</em>",
      "product.hero.lead": "Green bean Indonesia dengan karakter khas, dipilih dengan standar ekspor yang memperhatikan kualitas, profil rasa, dan konsistensi.",
      "product.intro.eyebrow": "Pilihan Kami",
      "product.intro.title": "Portofolio green bean dengan <em>karakter yang jelas.</em>",
      "product.intro.desc": "Setiap lot merupakan undangan untuk mengeksplorasi karakter khas kopi Indonesia. Hubungi tim kami untuk asal, ketersediaan, dan spesifikasi lot terbaru.",
      "product.spec.process": "Proses",
      "product.link": "Minta detail",
      "product.note.eyebrow": "Dibuat untuk kebutuhan Anda",
      "product.note.title": "Mencari profil kopi yang disesuaikan?",
      "product.note.cta": "Hubungi tim kami",
      "contact.breadcrumb": "Kontak",
      "contact.hero.eyebrow": "Mari terhubung",
      "contact.hero.title": "Hubungi <em>Kami</em>",
      "contact.hero.lead": "Mari mulai percakapan tentang kebutuhan kopi Anda. Kami siap membantu menemukan lot yang tepat untuk pasar Anda.",
      "contact.card.email.note": "Business & Export Partnership",
      "contact.card.phone.label": "Nomor HP",
      "contact.card.phone.note": "Tersedia sesuai janji temu",
      "contact.card.address.label": "Alamat",
      "contact.card.address.note": "Melayani mitra di seluruh dunia",
      "contact.map.eyebrow": "Temukan kami",
      "contact.map.title": "Dari Indonesia, <em>untuk dunia.</em>",
      "contact.closing.eyebrow": "Kemitraan dimulai di sini",
      "contact.closing.desc": "Untuk ketersediaan lot, spesifikasi, atau diskusi kemitraan, silakan kirimkan email kepada tim kami.",
      "contact.closing.link": "Kirim email"
  };
  const en = {
    "nav.beranda": "Home",
    "nav.about": "About Us",
    "nav.product": "Products",
    "nav.contact": "Contact",
    "nav.request": "Make a Request",
    "index.hero.eyebrow": "From Nusantara to the world",
    "index.hero.title": "PT SENYUM TANI <em>NUSANTARA</em>",
    "index.hero.kicker": "Premium Indonesian Coffee Export Company",
    "index.hero.copy":
      "Bringing the finest character of Indonesian coffee from selected farms to global partners, with measured quality and lasting relationships.",
    "index.hero.explore": "Explore Products",
    "index.hero.contact": "Contact Us",
    "index.hero.scroll": "Scroll to discover",
    "index.badge.label": "Indonesian<br />origin",
    "index.slide1.caption": "From selected seedlings",
    "index.slide2.caption": "A garden that keeps growing",
    "index.slide3.caption": "Carefully nurtured",
    "index.intro.eyebrow": "About Us",
    "index.intro.title": "Rooted in origin.<br /><em>Ready for the world.</em>",
    "index.intro.p1":
      "SETARA is an Indonesian coffee export company committed to bringing high-quality green beans from local farmers to international markets.",
    "index.intro.p2":
      "We care for every stage of the coffee's journey — from origin selection, quality curation, to export readiness — grounded in quality, trust, and sustainability.",
    "index.intro.trust1":
      "<strong>Curated origins</strong><br />Connected to selected farms and communities.",
    "index.intro.trust2":
      "<strong>Export mindset</strong><br />Every lot is prepared with attention to detail.",
    "index.intro.link": "Meet SETARA",
    "footer.tagline":
      "<strong>Because We Are Setara.</strong><br /><em>Growing together, bringing value from Indonesia to the world.</em>",
    "footer.pages.title": "All Pages",
    "footer.products.title": "Our Products",
    "footer.contact.title": "Contact Us",
    "footer.copyright":
      "Copyright © 2026 SETARA — Senyum Tani Nusantara. All Rights Reserved.",
    "footer.backtotop": 'Back to top <span aria-hidden="true">↑</span>',
    "modal.eyebrow": "Make a Request",
    "modal.title": "Tell us what you need",
    "modal.lead":
      "Fill out this short form — your request will open directly in your email app, addressed to our team.",
    "modal.label.name": "Name",
    "modal.label.email": "Email",
    "modal.label.message": "Request",
    "modal.submit": "Send Request",
    "about.breadcrumb": "About Us",
    "about.hero.eyebrow": "Our story",
    "about.hero.title": "PT SENYUM <em>TANI NUSANTARA</em>",
    "about.hero.lead":
      "A trusted bridge between Indonesia's remarkable coffee origins and the world's most discerning buyers.",
    "about.story.eyebrow": "Who we are",
    "about.story.title":
      "A better export journey starts at <em>the origin.</em>",
    "about.story.p1":
      "We are here to introduce the richness of Indonesian coffee through carefully selected green beans. We build relationships that grow together with farmers, processing partners, and international buyers.",
    "about.story.p2":
      "With attention to consistency, transparency, and export readiness, we care for every lot so its distinct origin character reaches its destination.",
    "about.story.signature":
      "<strong>SETARA</strong><br />Indonesian Coffee Export Company",
    "about.origin.card":
      "<strong>Indonesia</strong><br />A landscape of distinct coffee origins.",
    "about.values.eyebrow": "What guides us",
    "about.values.title": "Built around enduring <em>values.</em>",
    "about.values.desc":
      "These four principles guide how we select, process, and introduce Indonesian coffee to the world market.",
    "about.value1.title": "Trusted Sources",
    "about.value1.desc":
      "Selected directly from the best local farmers with maintained quality standards.",
    "about.value2.title": "Hygienic Process",
    "about.value2.desc":
      "Processed through a clean, safe production system that meets operational standards.",
    "about.value3.title": "Quality Assurance",
    "about.value3.desc":
      "Every product goes through inspection and curation to ensure the best quality.",
    "about.value4.title": "Sustainable Partnership",
    "about.value4.desc":
      "Supporting farmers' welfare through fair, transparent, and sustainable business practices.",
    "about.values.pdf": "View Company Profile PDF",
    "about.gallery.eyebrow": "Behind the beans",
    "about.gallery.title": "From nursery to <em>an ever-growing garden.</em>",
    "about.gallery.desc":
      "A glimpse of the field process — how every seedling is cared for before becoming export-ready coffee.",
    "about.quote":
      "We believe the strongest coffee partnerships are made with clarity, care, and a shared respect for origin.",
    "product.breadcrumb": "Products",
    "product.hero.eyebrow": "Curated green coffee",
    "product.hero.title": "Our <em>Products</em>",
    "product.hero.lead":
      "Distinct Indonesian green beans selected with an export-ready attention to quality, profile, and consistency.",
    "product.intro.eyebrow": "Selection",
    "product.intro.title":
      "A green bean portfolio with a <em>clear point of view.</em>",
    "product.intro.desc":
      "Every lot is an invitation to explore the distinct character of Indonesian coffee. Contact our team for origin, availability, and the latest lot specifications.",
    "product.type": "Green Coffee",
    "product.spec.process": "Process",
    "product.spec.profile": "Profile",
    "product.spec.availability": "Availability",
    "product.card1.profile": "Bold · Full body",
    "product.card2.profile": "Complex · Refined",
    "product.availability": "By inquiry",
    "product.link": "Request details",
    "product.note.eyebrow": "Made for your program",
    "product.note.title": "Looking for a tailored coffee profile?",
    "product.note.cta": "Talk to our team",
    "contact.breadcrumb": "Contact",
    "contact.hero.eyebrow": "Let's connect",
    "contact.hero.title": "Contact <em>Us</em>",
    "contact.hero.lead":
      "Let's start a conversation about your coffee needs. We're ready to help you find the right lot for your market.",
    "contact.card.email.note": "Business & Export Partnership",
    "contact.card.phone.label": "Phone Number",
    "contact.card.phone.note": "Available by appointment",
    "contact.card.address.label": "Address",
    "contact.card.address.note": "Serving partners worldwide",
    "contact.map.eyebrow": "Find us",
    "contact.map.title": "From Indonesia, <em>to the world.</em>",
    "contact.closing.eyebrow": "Partnerships start here",
    "contact.closing.desc":
      "For lot availability, specifications, or partnership discussions, please email our team.",
    "contact.closing.link": "Send an email",
    "index.stats.tons.number":
      '<span class="count-num" data-target="1000">0</span>+ Tons',
    "index.stats.tons.label": "Annual Production",
    "index.stats.farmers.number":
      '<span class="count-num" data-target="30">0</span>+ Farmers',
    "index.stats.farmers.label": "Years of Experience",
    "index.stats.global.number": "Global",
    "index.stats.global.label": "Market Reach",
    "index.map.title":
      "PT Senyum Tani Nusantara Export reaches global trade markets",
    "index.partner.eyebrow": "Partnership",
    "index.partner.title": "Our <em>Partner</em>",
    "index.partner.lead":
      "We work with trusted institutions to ensure the best quality and service.",
    "index.partner.cta": "Contact Us",
  };
  const originals = new WeakMap();
  window.setaraEnDict = en;
  const applyLanguage = (lang) => {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      el.innerHTML = lang === "id" && id[key] ? id[key] : originals.get(el);
    });
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-caption-id]").forEach((el) => {
      el.dataset.captionEn = el.dataset.captionEn || el.dataset.caption;
      const text = lang === "id" ? el.dataset.captionId : el.dataset.captionEn;
      el.dataset.caption = text;
      const label = el.querySelector(".gallery-item-caption");
      if (label) label.textContent = text;
    });
    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.langOption === lang);
    });
    const currentLabel = document.querySelector("[data-lang-current]");
    if (currentLabel) currentLabel.textContent = lang.toUpperCase();
    window.setaraInitCounters?.();
    window.setaraRefreshSliderCaption?.();
  };
  const setLanguage = (lang) => {
    localStorage.setItem(STORAGE_KEY, lang);
    applyLanguage(lang);
  };
  const buildSwitcher = () => {
    const wrap = document.createElement("div");
    wrap.className = "lang-switcher";
    wrap.innerHTML = `
      <button type="button" class="lang-switcher-toggle" aria-haspopup="true" aria-expanded="false" aria-label="Change language">
        <span class="lang-globe" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.6 4 5.8 4 9s-1.5 6.4-4 9c-2.5-2.6-4-5.8-4-9s1.5-6.4 4-9Z"></path></svg>
        </span>
        <span data-lang-current>EN</span>
        <span class="lang-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="lang-switcher-menu" role="menu">
        <button type="button" class="lang-switcher-option" role="menuitem" data-lang-option="id">Bahasa Indonesia</button>
        <button type="button" class="lang-switcher-option" role="menuitem" data-lang-option="en">English</button>
      </div>
    `;
    document.body.appendChild(wrap);
    const toggleBtn = wrap.querySelector(".lang-switcher-toggle");
    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = wrap.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
    wrap.querySelectorAll("[data-lang-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.dataset.langOption);
        wrap.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", (event) => {
      if (!wrap.contains(event.target)) {
        wrap.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  };
  const SCROLL_TOP_BASE_BOTTOM = 22;
  const LANG_SWITCHER_BASE_BOTTOM = 78;
  const FOOTER_CLEARANCE = 20;
  const updateFloatingButtonOffsets = () => {
    const footerBottomRow = document.querySelector(".footer-bottom");
    const scrollTopBtn = document.querySelector(".scroll-top");
    const langSwitcherEl = document.querySelector(".lang-switcher");
    if (!footerBottomRow) return;
    const rowTop = footerBottomRow.getBoundingClientRect().top;
    const overlap = Math.max(0, window.innerHeight - rowTop + FOOTER_CLEARANCE);
    if (scrollTopBtn) {
      scrollTopBtn.style.bottom = `${SCROLL_TOP_BASE_BOTTOM + overlap}px`;
      // Dekat footer, tombol panah disembunyikan (footer sudah punya "Kembali ke atas")
      scrollTopBtn.classList.toggle("is-near-footer", overlap > 0);
    }
    if (langSwitcherEl)
      langSwitcherEl.style.bottom = `${Math.max(
        LANG_SWITCHER_BASE_BOTTOM,
        SCROLL_TOP_BASE_BOTTOM + overlap,
      )}px`;
  };
  window.addEventListener("scroll", updateFloatingButtonOffsets, {
    passive: true,
  });
  window.addEventListener("resize", updateFloatingButtonOffsets);
  document.addEventListener("DOMContentLoaded", () => {
    buildSwitcher();
    applyLanguage(localStorage.getItem(STORAGE_KEY) || "en");
    updateFloatingButtonOffsets();
  });
})();