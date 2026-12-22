/* ==========================================================================
   PT Bhineka Jaya Sentosa — Lightweight Pure Vanilla JS
   Zero frameworks: Drawer, Header/Floating WA Observer, Hero Parallax,
   Segmen Showcase, 11-SKU Catalog + Modal, and RFQ -> WhatsApp Builder.
   ========================================================================== */
(function () {
  "use strict";

  const WA_NUMBER = "6281200000000";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const WA_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.17h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.4c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.41a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.25-8.24 8.25Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.09-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.87.85-.87 2.07s.9 2.4 1.02 2.56c.12.17 1.75 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z"/></svg>';

  const ARROW_SVG =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="10" x2="16" y2="10"/><polyline points="11 5 16 10 11 15"/></svg>';

  const CHEVRON_SVG =
    '<svg class="bjs-segmen-acc__chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 7.5 10 12.5 15 7.5"/></svg>';

  function buildWaUrl(text) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function scrollToSection(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion.matches ? "auto" : "smooth",
      block: "start"
    });
  }

  /* ------------------------------------------------------------------------
     DATA: Segments & 11 Product SKUs
     ------------------------------------------------------------------------ */
  const SEGMEN_DATA = [
    {
      id: "distributor",
      num: "01",
      label: "Distributor & Retail",
      kicker: "Skema 01 · Distributor & Retail",
      headline: "Pasokan Rutin Karton untuk Jaringan Distributor & Retail",
      image: "assets/images/proses-pengemasan.webp",
      imageAlt: "Lini sortir dan pengemasan tray produk pangan siap distribusi",
      cocok: "Distributor makanan & minuman, jaringan retail modern, toko oleh-oleh, serta penyedia paket hampers.",
      sku: "6 varian Snacks Keripik Buah Vacuum-Fried (50 g) dan 4 varian Makanan Siap Saji Retort (375 g).",
      skema: "Pasokan karton rutin; MOQ mulai 5 karton untuk Snacks atau 50 tray untuk Makanan, tersedia sampel SKU.",
      ctaLabel: "Lihat Katalog Snacks & Makanan",
      ctaType: "katalog",
      ctaTarget: "snacks"
    },
    {
      id: "institusi",
      num: "02",
      label: "Institusi & Pengadaan",
      kicker: "Skema 02 · Institusi & Pengadaan",
      headline: "Pengadaan Paket Ransum Siap Simpan untuk Institusi",
      image: "assets/images/ransum-paket-siap-saji.webp",
      imageAlt: "Susunan lengkap komponen Paket Ransum Siap Saji untuk pengadaan institusi",
      cocok: "Instansi pemerintahan, logistik tanggap darurat, penyelenggara diklat, dan divisi pengadaan korporasi.",
      sku: "Paket Ransum Siap Saji (Set 1 Hari) dan 4 varian Nasi Siap Saji Retort (375 g).",
      skema: "Pengadaan per batch terjadwal dengan daya simpan 18 bulan suhu ruang; MOQ mulai 25 set ransum.",
      ctaLabel: "Minta Penawaran Ransum",
      ctaType: "rfq",
      ctaTarget: "Paket Ransum"
    },
    {
      id: "proyek",
      num: "03",
      label: "Proyek & Operasional",
      kicker: "Skema 03 · Proyek & Operasional",
      headline: "Suplai Konsumsi Praktis untuk Tim Proyek & Lokasi Lapangan",
      image: "assets/images/proses-penyegelan.webp",
      imageAlt: "Proses penyegelan kemasan tray makanan siap saji retort secara higienis",
      cocok: "Site pertambangan, perkebunan, proyek konstruksi jarak jauh, katering operasional, dan tim lapangan.",
      sku: "4 varian Nasi Siap Saji Retort (375 g) dan Paket Ransum Siap Saji tanpa butuh dapur penuh.",
      skema: "Pengiriman berkala mingguan atau bulanan; MOQ mulai 50 tray dengan opsi campuran 4 varian menu.",
      ctaLabel: "Konsultasi Pasokan WA",
      ctaType: "wa",
      ctaTarget: "Halo PT Bhineka Jaya Sentosa, saya ingin konsultasi pasokan makanan siap saji/ransum untuk kebutuhan proyek & operasional."
    }
  ];

  const PRODUK_DATA = [
    {
      id: "nasi-opor-ayam",
      nama: "Nasi Opor Ayam",
      kategori: "makanan",
      kategoriLabel: "Makanan",
      gramasi: "375 g",
      simpan: "18 bln",
      moq: "50 tray",
      proses: "Sterilisasi Retort Suhu & Tekanan Terkontrol",
      kemasan: "Tray retort kedap bersegel film food-grade",
      gambar: "assets/images/cutouts/makanan-opor-ayam.png",
      alt: "Kemasan tray utuh Nasi Siap Saji Opor Ayam 375 gram",
      deskripsi: "Nasi siap saji dengan opor ayam berbumbu gurih dalam tray retort kedap, praktis dihangatkan kapan saja.",
      saji: [
        "Buka sebagian kecil segel plastik atas tray (atau rendam tray tertutup dalam air panas 5–7 menit).",
        "Jika menggunakan microwave, panaskan selama 2–3 menit pada daya sedang.",
        "Aduk merata dan sajikan selagi hangat; produk juga aman dikonsumsi langsung dalam kondisi darurat."
      ],
      rfqKategori: "Makanan Siap Saji"
    },
    {
      id: "nasi-ikan-asam-manis",
      nama: "Nasi Ikan Asam Manis",
      kategori: "makanan",
      kategoriLabel: "Makanan",
      gramasi: "375 g",
      simpan: "18 bln",
      moq: "50 tray",
      proses: "Sterilisasi Retort Suhu & Tekanan Terkontrol",
      kemasan: "Tray retort kedap bersegel film food-grade",
      gambar: "assets/images/cutouts/makanan-ikan-asam-manis.png",
      alt: "Kemasan tray utuh Nasi Siap Saji Ikan Asam Manis 375 gram",
      deskripsi: "Sajian nasi pulen dengan fillet ikan saus asam manis segar, stabil disimpan di suhu ruang tanpa pendingin.",
      saji: [
        "Buka sebagian kecil segel plastik atas tray (atau rendam tray tertutup dalam air panas 5–7 menit).",
        "Jika menggunakan microwave, panaskan selama 2–3 menit pada daya sedang.",
        "Sajikan langsung dari tray dengan alat makan bersih."
      ],
      rfqKategori: "Makanan Siap Saji"
    },
    {
      id: "nasi-sambal-goreng-daging",
      nama: "Nasi Sambal Goreng Daging",
      kategori: "makanan",
      kategoriLabel: "Makanan",
      gramasi: "375 g",
      simpan: "18 bln",
      moq: "50 tray",
      proses: "Sterilisasi Retort Suhu & Tekanan Terkontrol",
      kemasan: "Tray retort kedap bersegel film food-grade",
      gambar: "assets/images/cutouts/makanan-sambal-goreng-daging.png",
      alt: "Kemasan tray utuh Nasi Siap Saji Sambal Goreng Daging 375 gram",
      deskripsi: "Menu daging sapi bumbu sambal goreng khas Nusantara, siap distribusi untuk pengadaan dan tim proyek.",
      saji: [
        "Buka sebagian kecil segel plastik atas tray (atau rendam tray tertutup dalam air panas 5–7 menit).",
        "Jika menggunakan microwave, panaskan selama 2–3 menit pada daya sedang.",
        "Aduk bumbu dan nasi sebelum disantap agar cita rasa merata."
      ],
      rfqKategori: "Makanan Siap Saji"
    },
    {
      id: "nasi-kare-ayam",
      nama: "Nasi Kare Ayam",
      kategori: "makanan",
      kategoriLabel: "Makanan",
      gramasi: "375 g",
      simpan: "18 bln",
      moq: "50 tray",
      proses: "Sterilisasi Retort Suhu & Tekanan Terkontrol",
      kemasan: "Tray retort kedap bersegel film food-grade",
      gambar: "assets/images/cutouts/makanan-kare-ayam.png",
      alt: "Kemasan tray utuh Nasi Siap Saji Kare Ayam 375 gram",
      deskripsi: "Nasi retort lengkap dengan potongan daging ayam berkuah kare rempah yang kaya dan praktis disiapkan.",
      saji: [
        "Buka sebagian kecil segel plastik atas tray (atau rendam tray tertutup dalam air panas 5–7 menit).",
        "Jika menggunakan microwave, panaskan selama 2–3 menit pada daya sedang.",
        "Buka penuh segel film setelah hangat dan sajikan segera."
      ],
      rfqKategori: "Makanan Siap Saji"
    },
    {
      id: "paket-ransum-siap-saji",
      nama: "Paket Ransum Siap Saji",
      kategori: "ransum",
      kategoriLabel: "Ransum",
      gramasi: "Set 1 Hari",
      simpan: "18 bln",
      moq: "25 set",
      proses: "Sterilisasi Retort & Pengemasan Set Lapangan",
      kemasan: "Set lengkap ransum harian dalam kemasan pelindung",
      gambar: "assets/images/cutouts/ransum-paket-siap-saji.png",
      alt: "Susunan utuh komponen Paket Ransum Siap Saji Set 1 Hari",
      deskripsi: "Set konsumsi lapangan lengkap berisi menu utama nasi retort, pemanas portabel, biskuit energi, minuman serbuk, dan alat makan.",
      isiPaket: [
        "3 porsi menu utama makanan siap saji retort (sarapan, makan siang, makan malam)",
        "Kompor lipat portabel, tablet bahan bakar padat & korek api",
        "Biskuit energi padat kalori untuk penambah tenaga lapangan",
        "Minuman serbuk instan & perlengkapan seduh praktis",
        "Alat makan (sendok-garpu), tusuk gigi & tisu penyajian"
      ],
      saji: [
        "Rakit kompor lipat portabel di permukaan datar dan aman dari angin kencang.",
        "Letakkan tablet pemanas, nyalakan dengan korek, lalu hangatkan tray menu retort 5–8 menit.",
        "Buka segel tray dengan hati-hati dan nikmati bersama pelengkap minuman serta biskuit energi."
      ],
      rfqKategori: "Paket Ransum"
    },
    {
      id: "keripik-nangka",
      nama: "Keripik Nangka",
      kategori: "snacks",
      kategoriLabel: "Snacks",
      gramasi: "50 g",
      simpan: "12 bln",
      moq: "5 karton",
      proses: "Vacuum Frying Suhu Rendah",
      kemasan: "Standing pouch kedap udara siap pajang retail",
      gambar: "assets/images/cutouts/snack-keripik-nangka.png",
      alt: "Kemasan standing pouch utuh Keripik Nangka 50 gram",
      deskripsi: "Keripik buah nangka matang renyah olahan suhu rendah, dikemas rapi dalam standing pouch kedap udara.",
      saji: [
        "Siap konsumsi langsung dari kemasan tanpa perlu pengolahan tambahan.",
        "Tutup kembali kemasan rapat atau simpan di wadah kedap udara agar kerenyahan tetap terjaga."
      ],
      rfqKategori: "Snacks Keripik"
    },
    {
      id: "keripik-salak",
      nama: "Keripik Salak",
      kategori: "snacks",
      kategoriLabel: "Snacks",
      gramasi: "50 g",
      simpan: "12 bln",
      moq: "5 karton",
      proses: "Vacuum Frying Suhu Rendah",
      kemasan: "Standing pouch kedap udara siap pajang retail",
      gambar: "assets/images/cutouts/snack-keripik-salak.png",
      alt: "Kemasan standing pouch utuh Keripik Salak 50 gram",
      deskripsi: "Camilan salak pilihan bertekstur garing dengan rasa manis-asam alami, siap jual untuk jaringan retail.",
      saji: [
        "Siap konsumsi langsung sebagai camilan buah renyah sehari-hari.",
        "Pastikan kemasan tertutup rapat setelah dibuka untuk menjaga tekstur tetap garing."
      ],
      rfqKategori: "Snacks Keripik"
    },
    {
      id: "keripik-pisang",
      nama: "Keripik Pisang",
      kategori: "snacks",
      kategoriLabel: "Snacks",
      gramasi: "50 g",
      simpan: "12 bln",
      moq: "5 karton",
      proses: "Vacuum Frying Suhu Rendah",
      kemasan: "Standing pouch kedap udara siap pajang retail",
      gambar: "assets/images/cutouts/snack-keripik-pisang.png",
      alt: "Kemasan standing pouch utuh Keripik Pisang 50 gram",
      deskripsi: "Potongan pisang renyah dengan tingkat kematangan seragam, praktis untuk pasokan retail modern dan hampers.",
      saji: [
        "Siap disantap langsung maupun sebagai pendamping sajian kopi dan teh.",
        "Simpan di tempat sejuk dan kering setelah segel kemasan dibuka."
      ],
      rfqKategori: "Snacks Keripik"
    },
    {
      id: "keripik-edamame",
      nama: "Keripik Edamame",
      kategori: "snacks",
      kategoriLabel: "Snacks",
      gramasi: "50 g",
      simpan: "12 bln",
      moq: "5 karton",
      proses: "Vacuum Frying Suhu Rendah",
      kemasan: "Standing pouch kedap udara siap pajang retail",
      gambar: "assets/images/cutouts/snack-keripik-edamame.png",
      alt: "Kemasan standing pouch utuh Keripik Edamame 50 gram",
      deskripsi: "Camilan kacang edamame utuh renyah bercita rasa gurih ringan, cocok untuk segmen camilan modern.",
      saji: [
        "Siap konsumsi langsung dari pouch, cocok untuk snack korporasi maupun retail modern.",
        "Tutup kembali rapat setelah dibuka agar tekstur tetap renyah."
      ],
      rfqKategori: "Snacks Keripik"
    },
    {
      id: "keripik-pepaya",
      nama: "Keripik Pepaya",
      kategori: "snacks",
      kategoriLabel: "Snacks",
      gramasi: "50 g",
      simpan: "12 bln",
      moq: "5 karton",
      proses: "Vacuum Frying Suhu Rendah",
      kemasan: "Standing pouch kedap udara siap pajang retail",
      gambar: "assets/images/cutouts/snack-keripik-pepaya.png",
      alt: "Kemasan standing pouch utuh Keripik Pepaya 50 gram",
      deskripsi: "Keripik buah pepaya pilihan dengan warna alami dan tekstur ringan, dikemas rapi untuk distribusi luas.",
      saji: [
        "Siap konsumsi langsung sebagai camilan buah ringan.",
        "Simpan kembali di tempat kering dan rapat jika tidak habis dalam sekali konsumsi."
      ],
      rfqKategori: "Snacks Keripik"
    },
    {
      id: "keripik-mangga",
      nama: "Keripik Mangga",
      kategori: "snacks",
      kategoriLabel: "Snacks",
      gramasi: "50 g",
      simpan: "12 bln",
      moq: "5 karton",
      proses: "Vacuum Frying Suhu Rendah",
      kemasan: "Standing pouch kedap udara siap pajang retail",
      gambar: "assets/images/cutouts/snack-keripik-mangga.png",
      alt: "Kemasan standing pouch utuh Keripik Mangga 50 gram",
      deskripsi: "Keripik mangga tropis manis segar yang diolah higienis, tersedia untuk pemesanan karton dan grosir.",
      saji: [
        "Siap konsumsi langsung dari standing pouch.",
        "Tutup rapat kemasan setelah dibuka untuk menjaga aroma dan kerenyahan mangga."
      ],
      rfqKategori: "Snacks Keripik"
    }
  ];

  function waUrlForProduct(p) {
    return buildWaUrl(
      "Halo PT Bhineka Jaya Sentosa, saya tertarik meminta penawaran produk " +
        p.nama +
        " (" +
        p.kategoriLabel +
        " · " +
        p.gramasi +
        " · MOQ " +
        p.moq +
        ")."
    );
  }

  /* ------------------------------------------------------------------------
     1. Right Slide-Over Sidebar Drawer + Scroll-Spy
     ------------------------------------------------------------------------ */
  function initDrawer() {
    const drawer = document.getElementById("bjs-drawer");
    const overlay = document.getElementById("bjs-drawer-overlay");
    const openBtn = document.getElementById("drawer-open-btn");
    const closeBtn = document.getElementById("drawer-close-btn");
    const links = Array.from(document.querySelectorAll(".bjs-drawer__link"));

    if (!drawer || !overlay || !openBtn) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      overlay.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      overlay.setAttribute("aria-hidden", open ? "false" : "true");
      openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("drawer-locked", open);
      if (open) {
        if (closeBtn) closeBtn.focus();
      } else {
        openBtn.focus();
      }
    }

    openBtn.addEventListener("click", function () {
      setOpen(true);
    });
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setOpen(false);
      });
    }
    overlay.addEventListener("click", function () {
      setOpen(false);
    });
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });

    // Active section scroll-spy
    const sectionIds = ["beranda", "segmen", "katalog", "tentang", "standar", "cara-pesan"];
    const sections = sectionIds
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    function markActive(id) {
      links.forEach(function (a) {
        const active = a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", active);
        if (active) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
    }

    if (sections.length && "IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) markActive(entry.target.id);
          });
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach(function (sec) {
        spy.observe(sec);
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Hero IntersectionObserver: Header WA Outline->Solid & Floating WA
     ------------------------------------------------------------------------ */
  function initHeroObserver() {
    const hero = document.getElementById("beranda");
    const headerWa = document.getElementById("header-wa-btn");
    const floatStack = document.getElementById("bjs-float-stack");
    const scrollTopBtn = document.getElementById("bjs-scroll-top");

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({
          top: 0,
          behavior: reducedMotion.matches ? "auto" : "smooth"
        });
      });
    }

    if (!hero || !("IntersectionObserver" in window)) return;

    const obs = new IntersectionObserver(
      function (entries) {
        const heroVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (headerWa) headerWa.classList.toggle("is-solid", !heroVisible);
        if (floatStack) floatStack.classList.toggle("is-visible", !heroVisible);
      },
      { threshold: 0.12 }
    );
    obs.observe(hero);
  }

  /* ------------------------------------------------------------------------
     3. Lightweight Hero 2-Layer Parallax (~20 lines, fine mouse only)
     ------------------------------------------------------------------------ */
  function initHeroParallax() {
    const hero = document.getElementById("beranda");
    const stage = document.getElementById("hero-stage");
    if (!hero || !stage) return;
    if (reducedMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    hero.addEventListener("pointermove", function (ev) {
      if (ev.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const px = Math.max(-1, Math.min(1, ((ev.clientX - rect.left) / rect.width) * 2 - 1));
      const py = Math.max(-1, Math.min(1, ((ev.clientY - rect.top) / rect.height) * 2 - 1));
      stage.style.setProperty("--px", px.toFixed(3));
      stage.style.setProperty("--py", py.toFixed(3));
    });

    hero.addEventListener("pointerleave", function () {
      stage.style.setProperty("--px", "0");
      stage.style.setProperty("--py", "0");
    });
  }

  /* ------------------------------------------------------------------------
     4. #segmen Interactive Tabs (Desktop) + Clean Accordion (Mobile)
     ------------------------------------------------------------------------ */
  function renderSegmenActionHtml(seg, fullWidth) {
    const fullCls = fullWidth ? " bjs-btn--full" : "";
    if (seg.ctaType === "wa") {
      return (
        '<a href="' +
        buildWaUrl(seg.ctaTarget) +
        '" target="_blank" rel="noopener" class="bjs-btn bjs-btn--wa-solid' +
        fullCls +
        '">' +
        WA_SVG +
        "<span>" +
        escapeHtml(seg.ctaLabel) +
        "</span></a>"
      );
    }
    return (
      '<button type="button" class="bjs-btn bjs-btn--blue' +
      fullCls +
      '" data-seg-action="' +
      seg.ctaType +
      '" data-seg-target="' +
      escapeHtml(seg.ctaTarget) +
      '"><span>' +
      escapeHtml(seg.ctaLabel) +
      "</span>" +
      ARROW_SVG +
      "</button>"
    );
  }

  function initSegmen(onFilterKatalog, onPrefillRfq) {
    const tabList = document.getElementById("segmen-tabs");
    const panel = document.getElementById("segmen-panel");
    const mobileWrap = document.getElementById("segmen-mobile");
    if (!tabList || !panel || !mobileWrap) return;

    let activeId = SEGMEN_DATA[0].id;
    let mobileOpenId = SEGMEN_DATA[0].id;

    function handleAction(type, target) {
      if (type === "katalog") {
        onFilterKatalog(target, true);
      } else if (type === "rfq") {
        onPrefillRfq(target, "Permintaan penawaran Paket Ransum untuk kebutuhan institusi/pengadaan.", true);
      }
    }

    function renderDesktop() {
      const seg = SEGMEN_DATA.find(function (s) {
        return s.id === activeId;
      }) || SEGMEN_DATA[0];

      tabList.innerHTML = SEGMEN_DATA.map(function (s) {
        const active = s.id === seg.id;
        return (
          '<button type="button" role="tab" id="tab-' +
          s.id +
          '" aria-selected="' +
          (active ? "true" : "false") +
          '" aria-controls="segmen-panel" class="bjs-segmen-tab' +
          (active ? " is-active" : "") +
          '" data-seg-tab="' +
          s.id +
          '"><span class="bjs-segmen-tab__num">' +
          s.num +
          "</span><span>" +
          escapeHtml(s.label) +
          "</span></button>"
        );
      }).join("");

      panel.setAttribute("aria-labelledby", "tab-" + seg.id);
      panel.innerHTML =
        '<div class="bjs-segmen-media"><img src="' +
        seg.image +
        '" alt="' +
        escapeHtml(seg.imageAlt) +
        '" width="900" height="675" loading="lazy" decoding="async"></div>' +
        '<div class="bjs-segmen-body">' +
        '<p class="bjs-segmen-kicker tabular-nums">' +
        escapeHtml(seg.kicker) +
        "</p>" +
        '<h3 class="bjs-segmen-title">' +
        escapeHtml(seg.headline) +
        "</h3>" +
        '<dl class="bjs-segmen-specs">' +
        '<div class="bjs-segmen-spec"><dt>Cocok untuk</dt><dd>' +
        escapeHtml(seg.cocok) +
        "</dd></div>" +
        '<div class="bjs-segmen-spec"><dt>Lini SKU utama</dt><dd>' +
        escapeHtml(seg.sku) +
        "</dd></div>" +
        '<div class="bjs-segmen-spec"><dt>Skema pasokan / MOQ</dt><dd class="tabular-nums">' +
        escapeHtml(seg.skema) +
        "</dd></div>" +
        "</dl>" +
        '<div class="bjs-segmen-actions">' +
        renderSegmenActionHtml(seg, false) +
        "</div>" +
        "</div>";
    }

    function renderMobile() {
      mobileWrap.innerHTML = SEGMEN_DATA.map(function (s) {
        const open = s.id === mobileOpenId;
        return (
          '<article class="bjs-segmen-acc' +
          (open ? " is-open" : "") +
          '">' +
          '<button type="button" class="bjs-segmen-acc__trigger" aria-expanded="' +
          (open ? "true" : "false") +
          '" data-seg-acc="' +
          s.id +
          '"><span class="bjs-segmen-acc__label"><span class="bjs-segmen-tab__num">' +
          s.num +
          "</span><span>" +
          escapeHtml(s.label) +
          "</span></span>" +
          CHEVRON_SVG +
          "</button>" +
          '<div class="bjs-segmen-acc__content">' +
          '<img class="bjs-segmen-acc__photo" src="' +
          s.image +
          '" alt="' +
          escapeHtml(s.imageAlt) +
          '" width="900" height="675" loading="lazy" decoding="async">' +
          '<div class="bjs-segmen-acc__body">' +
          '<p class="bjs-segmen-kicker tabular-nums">' +
          escapeHtml(s.kicker) +
          "</p>" +
          '<h3 class="bjs-segmen-title">' +
          escapeHtml(s.headline) +
          "</h3>" +
          '<dl class="bjs-segmen-specs">' +
          '<div class="bjs-segmen-spec"><dt>Cocok untuk</dt><dd>' +
          escapeHtml(s.cocok) +
          "</dd></div>" +
          '<div class="bjs-segmen-spec"><dt>Lini SKU utama</dt><dd>' +
          escapeHtml(s.sku) +
          "</dd></div>" +
          '<div class="bjs-segmen-spec"><dt>Skema pasokan / MOQ</dt><dd class="tabular-nums">' +
          escapeHtml(s.skema) +
          "</dd></div>" +
          "</dl>" +
          '<div class="bjs-segmen-actions">' +
          renderSegmenActionHtml(s, true) +
          "</div>" +
          "</div></div></article>"
        );
      }).join("");
    }

    tabList.addEventListener("click", function (ev) {
      const btn = ev.target.closest("[data-seg-tab]");
      if (!btn) return;
      activeId = btn.getAttribute("data-seg-tab");
      mobileOpenId = activeId;
      renderDesktop();
      renderMobile();
    });

    tabList.addEventListener("keydown", function (ev) {
      if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
      ev.preventDefault();
      const idx = SEGMEN_DATA.findIndex(function (s) {
        return s.id === activeId;
      });
      const dir = ev.key === "ArrowRight" ? 1 : -1;
      const next = SEGMEN_DATA[(idx + dir + SEGMEN_DATA.length) % SEGMEN_DATA.length];
      activeId = next.id;
      mobileOpenId = activeId;
      renderDesktop();
      renderMobile();
      const nextTab = document.getElementById("tab-" + activeId);
      if (nextTab) nextTab.focus();
    });

    panel.addEventListener("click", function (ev) {
      const btn = ev.target.closest("[data-seg-action]");
      if (!btn) return;
      handleAction(btn.getAttribute("data-seg-action"), btn.getAttribute("data-seg-target"));
    });

    mobileWrap.addEventListener("click", function (ev) {
      const accBtn = ev.target.closest("[data-seg-acc]");
      if (accBtn) {
        const id = accBtn.getAttribute("data-seg-acc");
        mobileOpenId = mobileOpenId === id ? null : id;
        if (mobileOpenId) activeId = mobileOpenId;
        renderMobile();
        renderDesktop();
        return;
      }
      const actionBtn = ev.target.closest("[data-seg-action]");
      if (actionBtn) {
        handleAction(actionBtn.getAttribute("data-seg-action"), actionBtn.getAttribute("data-seg-target"));
      }
    });

    renderDesktop();
    renderMobile();
  }

  /* ------------------------------------------------------------------------
     5. #katalog (11 SKU Grid + Horizontal Ransum + Accessible Detail Modal)
     ------------------------------------------------------------------------ */
  function initKatalog(onPrefillRfq) {
    const filterGroup = document.getElementById("katalog-filters");
    const gridEl = document.getElementById("katalog-grid");
    const ransumEl = document.getElementById("katalog-ransum");
    const modalBackdrop = document.getElementById("produk-modal");
    const modalBody = document.getElementById("produk-modal-content");
    const modalClose = document.getElementById("produk-modal-close");

    if (!filterGroup || !gridEl || !ransumEl || !modalBackdrop || !modalBody) {
      return function () {};
    }

    let currentCat = "semua";
    let lastTrigger = null;

    function openModal(productId, triggerEl) {
      const p = PRODUK_DATA.find(function (item) {
        return item.id === productId;
      });
      if (!p) return;
      lastTrigger = triggerEl || null;

      modalBody.innerHTML =
        '<div class="bjs-modal__media"><img src="' +
        p.gambar +
        '" alt="' +
        escapeHtml(p.alt) +
        '"></div>' +
        '<div class="bjs-modal__body">' +
        '<div class="bjs-sku-card__head bjs-modal__head">' +
        '<span class="bjs-badge bjs-badge--' +
        p.kategori +
        '">' +
        escapeHtml(p.kategoriLabel) +
        "</span>" +
        '<span class="bjs-sku-weight">' +
        escapeHtml(p.gramasi) +
        "</span>" +
        "</div>" +
        '<h3 id="modal-produk-title" class="bjs-segmen-title">' +
        escapeHtml(p.nama) +
        "</h3>" +
        '<p class="bjs-modal__desc">' +
        escapeHtml(p.deskripsi) +
        "</p>" +
        '<div class="bjs-modal__specs">' +
        '<div class="bjs-modal__spec-row"><span>Kemasan</span><span>' +
        escapeHtml(p.kemasan) +
        "</span></div>" +
        '<div class="bjs-modal__spec-row"><span>Proses Pengolahan</span><span>' +
        escapeHtml(p.proses) +
        "</span></div>" +
        '<div class="bjs-modal__spec-row"><span>Daya Simpan</span><span>' +
        escapeHtml(p.simpan) +
        " (suhu ruang)</span></div>" +
        '<div class="bjs-modal__spec-row"><span>MOQ Pembelian</span><span>' +
        escapeHtml(p.moq) +
        "</span></div>" +
        "</div>" +
        '<div class="bjs-modal__saji"><h4>Cara Saji &amp; Penyimpanan</h4><ol>' +
        p.saji
          .map(function (step) {
            return "<li>" + escapeHtml(step) + "</li>";
          })
          .join("") +
        "</ol></div>" +
        '<div class="bjs-modal__actions">' +
        '<a href="' +
        waUrlForProduct(p) +
        '" target="_blank" rel="noopener" class="bjs-btn bjs-btn--wa-solid">' +
        WA_SVG +
        "<span>Tanya Penawaran WA</span></a>" +
        '<button type="button" class="bjs-btn bjs-btn--blue-outline" data-modal-rfq="' +
        p.id +
        '"><span>Minta via Form RFQ</span></button>' +
        "</div>" +
        "</div>";

      modalBackdrop.classList.add("is-open");
      modalBackdrop.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-locked");
      if (modalClose) modalClose.focus();
    }

    function closeModal() {
      modalBackdrop.classList.remove("is-open");
      modalBackdrop.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-locked");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    function renderKatalog() {
      Array.from(filterGroup.querySelectorAll("[data-cat]")).forEach(function (btn) {
        const active = btn.getAttribute("data-cat") === currentCat;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (currentCat === "ransum") {
        const r = PRODUK_DATA.find(function (p) {
          return p.kategori === "ransum";
        });
        gridEl.hidden = true;
        ransumEl.hidden = false;
        ransumEl.innerHTML =
          '<article class="bjs-ransum-feature">' +
          '<div class="bjs-ransum-feature__media"><img src="' +
          r.gambar +
          '" alt="' +
          escapeHtml(r.alt) +
          '" loading="lazy" decoding="async"></div>' +
          '<div class="bjs-ransum-feature__body">' +
          '<div class="bjs-sku-card__head">' +
          '<span class="bjs-badge bjs-badge--ransum">' +
          escapeHtml(r.kategoriLabel) +
          "</span>" +
          '<span class="bjs-sku-weight">' +
          escapeHtml(r.gramasi) +
          "</span>" +
          "</div>" +
          '<h3 class="bjs-segmen-title">' +
          escapeHtml(r.nama) +
          "</h3>" +
          '<p class="bjs-modal__desc">' +
          escapeHtml(r.deskripsi) +
          "</p>" +
          '<p class="bjs-ransum-feature__subhead">Isi Paket Ransum</p>' +
          '<ul class="bjs-ransum-feature__list">' +
          r.isiPaket
            .map(function (isi) {
              return "<li>" + escapeHtml(isi) + "</li>";
            })
            .join("") +
          "</ul>" +
          '<div class="bjs-ransum-feature__specs">' +
          '<div><span class="bjs-ransum-feature__spec-label">Daya Simpan</span><span class="bjs-ransum-feature__spec-val">18 Bulan</span></div>' +
          '<div><span class="bjs-ransum-feature__spec-label">MOQ Pasokan</span><span class="bjs-ransum-feature__spec-val">25 Set</span></div>' +
          '<div><span class="bjs-ransum-feature__spec-label">Penyimpanan</span><span class="bjs-ransum-feature__spec-val">Suhu Ruang</span></div>' +
          "</div>" +
          '<div class="bjs-ransum-feature__actions">' +
          '<a href="' +
          waUrlForProduct(r) +
          '" target="_blank" rel="noopener" class="bjs-btn bjs-btn--wa-solid">' +
          WA_SVG +
          "<span>Tanya WA Ransum</span></a>" +
          '<button type="button" class="bjs-btn bjs-btn--blue-outline" data-open-detail="' +
          r.id +
          '"><span>Lihat Detail &amp; Cara Saji</span></button>' +
          "</div>" +
          "</div></article>";
        return;
      }

      ransumEl.hidden = true;
      ransumEl.innerHTML = "";
      gridEl.hidden = false;

      const items =
        currentCat === "semua"
          ? PRODUK_DATA
          : PRODUK_DATA.filter(function (p) {
              return p.kategori === currentCat;
            });

      gridEl.innerHTML = items
        .map(function (p) {
          return (
            '<article class="bjs-sku-card">' +
            '<div class="bjs-sku-card__media"><img src="' +
            p.gambar +
            '" alt="' +
            escapeHtml(p.alt) +
            '" loading="lazy" decoding="async"></div>' +
            '<div class="bjs-sku-card__body">' +
            '<div class="bjs-sku-card__head">' +
            '<span class="bjs-badge bjs-badge--' +
            p.kategori +
            '">' +
            escapeHtml(p.kategoriLabel) +
            "</span>" +
            '<span class="bjs-sku-weight">' +
            escapeHtml(p.gramasi) +
            "</span>" +
            "</div>" +
            '<h3 class="bjs-sku-title">' +
            escapeHtml(p.nama) +
            "</h3>" +
            '<p class="bjs-sku-desc">' +
            escapeHtml(p.deskripsi) +
            "</p>" +
            '<p class="bjs-sku-meta">Simpan: ' +
            escapeHtml(p.simpan) +
            " &middot; MOQ: " +
            escapeHtml(p.moq) +
            "</p>" +
            '<div class="bjs-sku-actions">' +
            '<a href="' +
            waUrlForProduct(p) +
            '" target="_blank" rel="noopener" class="bjs-btn bjs-btn--wa-outline bjs-btn--sm">' +
            WA_SVG +
            "<span>Tanya WA</span></a>" +
            '<button type="button" class="bjs-btn bjs-btn--blue-outline bjs-btn--sm" data-open-detail="' +
            p.id +
            '"><span>Detail</span></button>' +
            "</div>" +
            "</div></article>"
          );
        })
        .join("");
    }

    filterGroup.addEventListener("click", function (ev) {
      const btn = ev.target.closest("[data-cat]");
      if (!btn) return;
      currentCat = btn.getAttribute("data-cat");
      renderKatalog();
    });

    function onDetailClick(ev) {
      const btn = ev.target.closest("[data-open-detail]");
      if (!btn) return;
      openModal(btn.getAttribute("data-open-detail"), btn);
    }
    gridEl.addEventListener("click", onDetailClick);
    ransumEl.addEventListener("click", onDetailClick);

    if (modalClose) modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", function (ev) {
      if (ev.target === modalBackdrop) {
        closeModal();
        return;
      }
      const rfqBtn = ev.target.closest("[data-modal-rfq]");
      if (rfqBtn) {
        const p = PRODUK_DATA.find(function (item) {
          return item.id === rfqBtn.getAttribute("data-modal-rfq");
        });
        closeModal();
        if (p) {
          onPrefillRfq(p.rfqKategori, "Tertarik penawaran SKU " + p.nama + " (" + p.gramasi + ").", true);
        }
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
        closeModal();
      }
    });

    renderKatalog();

    return function setCategory(cat, shouldScroll) {
      currentCat = cat || "semua";
      renderKatalog();
      if (shouldScroll) scrollToSection("#katalog");
    };
  }

  /* ------------------------------------------------------------------------
     6. #penawaran Quick RFQ Form -> WhatsApp Launcher
     ------------------------------------------------------------------------ */
  function initRfqForm() {
    const form = document.getElementById("rfq-form");
    const namaInput = document.getElementById("rfq-nama");
    const katSelect = document.getElementById("rfq-kategori");
    const qtyInput = document.getElementById("rfq-jumlah");
    const noteInput = document.getElementById("rfq-catatan");
    const errEl = document.getElementById("rfq-error");
    const statusEl = document.getElementById("rfq-status");
    const statusLink = document.getElementById("rfq-status-link");

    if (!form || !namaInput) return function () {};

    namaInput.addEventListener("input", function () {
      if (errEl && !errEl.hidden) {
        errEl.hidden = true;
        namaInput.classList.remove("is-error");
        namaInput.setAttribute("aria-invalid", "false");
      }
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const nama = namaInput.value.trim();
      if (!nama) {
        if (errEl) {
          errEl.textContent = "Mohon isi nama atau nama perusahaan Anda terlebih dahulu.";
          errEl.hidden = false;
        }
        namaInput.classList.add("is-error");
        namaInput.setAttribute("aria-invalid", "true");
        if (statusEl) statusEl.hidden = true;
        namaInput.focus();
        return;
      }

      if (errEl) errEl.hidden = true;
      namaInput.classList.remove("is-error");
      namaInput.setAttribute("aria-invalid", "false");

      const kategori = katSelect ? katSelect.value : "Campuran";
      const estimasi = qtyInput && qtyInput.value.trim() ? qtyInput.value.trim() : "Belum ditentukan";
      const catatan = noteInput && noteInput.value.trim() ? noteInput.value.trim() : "-";

      const pesan = [
        "Halo PT Bhineka Jaya Sentosa, saya ingin meminta penawaran harga grosir & informasi produk:",
        "- Nama / Perusahaan: " + nama,
        "- Kategori Diminati: " + kategori,
        "- Estimasi Jumlah: " + estimasi,
        "- Catatan: " + catatan
      ].join("\n");

      const url = buildWaUrl(pesan);
      if (statusLink) statusLink.href = url;
      if (statusEl) statusEl.hidden = false;
      window.open(url, "_blank", "noopener");
    });

    return function prefillRfq(kategori, catatan, shouldScroll) {
      if (katSelect && kategori) katSelect.value = kategori;
      if (noteInput && catatan) noteInput.value = catatan;
      if (shouldScroll) {
        scrollToSection("#penawaran");
        setTimeout(function () {
          namaInput.focus({ preventScroll: true });
        }, 420);
      }
    };
  }

  /* ------------------------------------------------------------------------
     7. Footer Category & Price List Triggers
     ------------------------------------------------------------------------ */
  function initFooterTriggers(setCategory, prefillRfq) {
    document.addEventListener("click", function (ev) {
      const catLink = ev.target.closest("[data-filter-katalog]");
      if (catLink) {
        ev.preventDefault();
        setCategory(catLink.getAttribute("data-filter-katalog"), true);
        return;
      }
      const rfqLink = ev.target.closest("[data-go-rfq]");
      if (rfqLink) {
        ev.preventDefault();
        prefillRfq("Campuran", "Permintaan daftar harga grosir & katalog lengkap BJS.", true);
      }
    });
  }

  /* Bootstrap */
  document.addEventListener("DOMContentLoaded", function () {
    initDrawer();
    initHeroObserver();
    initHeroParallax();
    const prefillRfq = initRfqForm();
    const setCategory = initKatalog(prefillRfq);
    initSegmen(setCategory, prefillRfq);
    initFooterTriggers(setCategory, prefillRfq);
  });
})();
