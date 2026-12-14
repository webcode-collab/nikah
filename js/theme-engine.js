/**
 * KAWHEN.MY.ID - Integrated Theme & Invitation Engine
 * Sinkron 100% dengan undangan.html, theme-manager.html, dan builder.html
 * Animasi individual per-objek (ornamen, teks, foto, kotak countdown, kartu, & tombol)
 * dipicu tepat saat objek masuk ke tengah layar.
 */
(function () {
  const ADMIN_WA = "6282151809816";

  const LEGACY_ORNAMENT_IDS = [
    "cover-tl", "cover-tr", "cover-flower-back", "cover-flower-front",
    "hero-tl", "hero-tr", "hero-flower-back", "hero-flower-front",
    "couple-ornamen-tr", "couple-ornamen-bl", "img-bismillah",
    "event-flower-bl", "event-flower-br",
    "gallery-tl", "gallery-tr",
    "story-ornamen-r", "story-ornamen-l",
    "footer-ornamen-l", "footer-ornamen-r"
  ];

  const LEGACY_TEMA01_ASSETS = {
    "cover-tl": "assets/tema-01/corner-tl.png",
    "cover-tr": "assets/tema-01/corner-tr.png",
    "cover-flower-back": "assets/tema-01/flower-oval.png",
    "cover-flower-front": "assets/tema-01/flower-oval.png",
    "hero-tl": "assets/tema-01/corner-tl.png",
    "hero-tr": "assets/tema-01/corner-tr.png",
    "hero-flower-back": "assets/tema-01/flower-oval.png",
    "hero-flower-front": "assets/tema-01/flower-oval.png",
    "couple-ornamen-tr": "assets/tema-01/corner-tr.png",
    "couple-ornamen-bl": "assets/tema-01/corner-tl.png",
    "event-flower-bl": "assets/tema-01/corner-tl.png",
    "event-flower-br": "assets/tema-01/corner-tr.png",
    "gallery-tl": "assets/tema-01/corner-tl.png",
    "gallery-tr": "assets/tema-01/corner-tr.png",
    "story-ornamen-r": "assets/tema-01/corner-tr.png",
    "story-ornamen-l": "assets/tema-01/corner-tl.png",
    "footer-ornamen-l": "assets/tema-01/corner-tl.png",
    "footer-ornamen-r": "assets/tema-01/corner-tr.png"
  };

  const DEFAULT_CLIENT = {
    slug: "habib-adiba",
    tema_id: "tema-01",
    music_url: "",
    fonts: {
      script: "'Great Vibes', cursive",
      serif: "'Cormorant Garamond', serif",
      body: "'Plus Jakarta Sans', sans-serif"
    },
    mempelai: {
      panggilan_pria: "Habib",
      panggilan_wanita: "Adiba",
      nama_pria: "Habib Yulianto",
      ortu_pria: "Putra Kedua dari Bapak M. Dawam & (Almh) Ibu Dewi Sudarwati",
      ig_pria: "https://instagram.com",
      foto_pria: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      nama_wanita: "Adiba Putri Syakila",
      ortu_wanita: "Putri Pertama dari Bapak Anas Rifai & Ibu Kholifah",
      ig_wanita: "https://instagram.com",
      foto_wanita: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
      foto_cover: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80",
      foto_closing: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80"
    },
    acara: {
      tanggal_iso: "2026-12-28T08:00:00+07:00",
      tanggal_teks: "Senin, 28 Desember 2026",
      akad_jam: "Pukul : 08.00 WIB",
      akad_tempat: "KEDIAMAN MEMPELAI WANITA",
      akad_alamat: "Ds Pagu, Wates, Kediri, Jawa Timur",
      akad_maps: "https://maps.google.com",
      resepsi_jam: "Pukul : 10.00 WIB - Selesai",
      resepsi_tempat: "KEDIAMAN MEMPELAI WANITA",
      resepsi_alamat: "Ds Pagu, Wates, Kediri, Jawa Timur",
      resepsi_maps: "https://maps.google.com"
    },
    live_streaming: {
      aktif: true,
      tanggal: "Senin, 28 Desember 2026",
      jam: "Pukul : 08.00 WIB",
      label: "@Habib",
      url: "https://instagram.com"
    },
    amplop: [
      { bank: "BCA", norek: "1234567890", atas_nama: "Habib Yulianto" },
      { bank: "BRI", norek: "0987654321", atas_nama: "Adiba Putri Syakila" }
    ],
    galeri: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80"
    ],
    love_story: [
      {
        judul: "Pertemuan Pertama",
        tanggal: "2023",
        cerita: "Pertemuan sederhana yang menjadi awal perjalanan panjang dan penuh makna bagi kami berdua."
      },
      {
        judul: "Lamaran",
        tanggal: "2026",
        cerita: "Dengan niat tulus dan restu kedua orang tua, kami melangkah menuju ikatan suci pernikahan."
      }
    ]
  };

  const $ = (id) => document.getElementById(id);

  function setText(id, val) {
    const el = $(id);
    if (el && val !== undefined && val !== null) el.textContent = val;
  }

  function setHref(id, val) {
    const el = $(id);
    if (el && val) el.href = val;
  }

  function setImg(id, val) {
    const el = $(id);
    if (el && val) el.src = val;
  }

  function injectPerObjectKeyframes() {
    if (document.getElementById("kawhen-per-object-anim-css")) return;
    const style = document.createElement("style");
    style.id = "kawhen-per-object-anim-css";
    style.textContent = `
      @keyframes objFadeUp {
        0% { opacity: 0; transform: translateY(26px) scale(0.97); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes objFadeDown {
        0% { opacity: 0; transform: translateY(-22px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes objZoomIn {
        0% { opacity: 0; transform: scale(0.84); }
        100% { opacity: 1; transform: scale(1); }
      }
      @keyframes objSlideLeft {
        0% { opacity: 0; transform: translateX(-28px); }
        100% { opacity: 1; transform: translateX(0); }
      }
      @keyframes objSlideRight {
        0% { opacity: 0; transform: translateX(28px); }
        100% { opacity: 1; transform: translateX(0); }
      }
      .obj-anim-pending {
        opacity: 0 !important;
      }
      .obj-anim-fade-up {
        animation: objFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--obj-delay, 0ms) both;
      }
      .obj-anim-fade-down {
        animation: objFadeDown 0.85s cubic-bezier(0.22, 1, 0.36, 1) var(--obj-delay, 0ms) both;
      }
      .obj-anim-zoom-in {
        animation: objZoomIn 0.95s cubic-bezier(0.22, 1, 0.36, 1) var(--obj-delay, 0ms) both;
      }
      .obj-anim-slide-left {
        animation: objSlideLeft 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--obj-delay, 0ms) both;
      }
      .obj-anim-slide-right {
        animation: objSlideRight 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--obj-delay, 0ms) both;
      }
    `;
    document.head.appendChild(style);
  }

  function applyLegacyOrnaments(map) {
    Object.entries(map).forEach(([id, src]) => {
      const el = $(id);
      if (!el || !src) return;
      el.src = src;
      el.classList.remove("hidden");
      el.style.display = "block";
    });
  }

  function applyThemeManagerDesign(themeConfig, activeTemaId) {
    const hasThemeJson = Boolean(
      themeConfig && (themeConfig.tema_id || themeConfig.canvas_items || themeConfig.backgrounds)
    );

    if (!hasThemeJson) {
      if (activeTemaId === "tema-01") {
        applyLegacyOrnaments(LEGACY_TEMA01_ASSETS);
      }
      return;
    }

    LEGACY_ORNAMENT_IDS.forEach((id) => {
      const el = $(id);
      if (el) {
        el.src = "";
        el.classList.add("hidden");
        el.style.display = "none";
      }
    });

    if (themeConfig.fonts) {
      const root = document.documentElement.style;
      if (themeConfig.fonts.script) root.setProperty("--font-script", themeConfig.fonts.script);
      if (themeConfig.fonts.serif) root.setProperty("--font-serif", themeConfig.fonts.serif);
      if (themeConfig.fonts.body) root.setProperty("--font-body", themeConfig.fonts.body);
    }

    document.querySelectorAll("[data-canvas-id]").forEach((sec) => {
      const cid = sec.dataset.canvasId;
      const defaultDark = sec.dataset.defaultDark === "true";
      const customBg = themeConfig.canvas_backgrounds && themeConfig.canvas_backgrounds[cid];
      const isDark = customBg ? customBg.mode === "dark" : defaultDark;
      const bgImg =
        customBg && customBg.image
          ? customBg.image
          : isDark
          ? themeConfig.backgrounds?.bg_dark
          : themeConfig.backgrounds?.bg_light;

      if (bgImg) {
        sec.style.backgroundImage = isDark
          ? `linear-gradient(rgba(20,42,79,0.86), rgba(20,42,79,0.9)), url('${bgImg}')`
          : `url('${bgImg}')`;
        sec.style.backgroundSize = "cover";
        sec.style.backgroundRepeat = "no-repeat";
        sec.style.backgroundPosition = "center";
        sec.style.color = isDark ? "#ffffff" : "#142a4f";
      } else {
        sec.style.backgroundImage = "none";
        sec.style.backgroundColor = isDark ? "#142a4f" : "#faf7f2";
        sec.style.color = isDark ? "#ffffff" : "#142a4f";
      }

      sec.querySelectorAll(".tm-placed-node").forEach((el) => el.remove());
      const items = (themeConfig.canvas_items && themeConfig.canvas_items[cid]) || [];
      items.forEach((it, idx) => {
        const node = document.createElement("div");
        const x = typeof it.x === "number" ? it.x : 50;
        const y = typeof it.y === "number" ? it.y : 50;
        const w = it.widthPx || 96;
        const z = typeof it.zIndex === "number" ? it.zIndex : 20 + idx;

        node.className = `tm-placed-node ${it.enterAnim || "enter-fade-up"} ${it.loopAnim || "loop-none"}`;
        node.dataset.ornamentOrder = String(idx);
        node.style.left = `${x}%`;
        node.style.top = `${y}%`;
        node.style.width = `${w}px`;
        node.style.zIndex = String(z);
        node.style.setProperty("--item-zoom", String(it.zoom || 1));

        const img = document.createElement("img");
        img.src = it.src;
        img.alt = "";
        img.style.width = `${w}px`;
        img.className = "blend-flower h-auto object-contain";

        node.appendChild(img);
        sec.appendChild(node);
      });
    });
  }

  /**
   * Menyiapkan animasi individual untuk SETIAP objek (teks, judul, foto, kartu, tombol,
   * kotak countdown, galeri, maupun setiap ornamen) sebelum undangan dibuka.
   */
  function prepareIndividualObjectAnimations() {
    injectPerObjectKeyframes();

    // Matikan animasi blok besar AOS agar tidak memunculkan satu section sekaligus
    document.querySelectorAll("[data-aos]").forEach((el) => {
      el.removeAttribute("data-aos");
      el.classList.remove("aos-init", "aos-animate");
    });

    const enterClasses = [
      "enter-fade-up",
      "enter-zoom-in",
      "enter-slide-left",
      "enter-slide-right"
    ];

    // 1. Setiap ornamen bebas di dalam main invitation-wrapper menunggu masuk tengah layar
    document.querySelectorAll("main .tm-placed-node").forEach((node) => {
      const foundEnter = enterClasses.find((cls) => node.classList.contains(cls)) || "enter-fade-up";
      node.dataset.pendingOrnamentEnter = foundEnter;
      node.classList.remove(...enterClasses);
      node.style.opacity = "0";
    });

    // 2. Setiap elemen teks, gambar, kartu, kotak countdown, form, dan tombol diberi tipe animasi sendiri
    document.querySelectorAll("main [data-canvas-id]").forEach((sec) => {
      let stepIndex = 0;

      const assignAnim = (el, animType, customDelayMs = null) => {
        if (!el || el.dataset.objAnimType || el.classList.contains("hidden")) return;
        const delay = customDelayMs !== null ? customDelayMs : stepIndex * 110;
        el.dataset.objAnimType = animType;
        el.dataset.objAnimDelay = String(delay);
        el.classList.add("obj-anim-pending");
        stepIndex += 1;
      };

      // Foto profil / oval / arch -> Zoom In lembut
      sec.querySelectorAll(".oval-portrait, .couple-portrait, .story-arch-portrait").forEach((el) => {
        assignAnim(el, "obj-anim-zoom-in");
      });

      // Judul script (nama mempelai, judul section) -> Fade Up
      sec.querySelectorAll("h1, h2, h3, h4").forEach((el) => {
        assignAnim(el, "obj-anim-fade-up");
      });

      // Paragraf & kutipan -> Fade Up halus
      sec.querySelectorAll("p").forEach((el) => {
        if (el.closest(".grid.grid-cols-4")) return; // kotak countdown ditangani terpisah
        assignAnim(el, "obj-anim-fade-up");
      });

      // 4 Kotak Countdown -> Muncul bergantian satu per satu (Hari, Jam, Menit, Detik)
      sec.querySelectorAll(".grid.grid-cols-4 > div").forEach((box, i) => {
        assignAnim(box, "obj-anim-zoom-in", i * 130);
      });

      // Kartu Akad, Kartu Resepsi, Kartu Love Story, Item Galeri, Item Ucapan -> Zoom / Fade Up per item
      sec.querySelectorAll("#gallery-grid > div, #story-list > div, #wishes-container > div").forEach((card, i) => {
        assignAnim(card, i % 2 === 0 ? "obj-anim-slide-left" : "obj-anim-slide-right", i * 120);
      });

      // Form input & tombol -> Fade Up berurutan
      sec.querySelectorAll("a, button, input:not([type='radio']):not([type='hidden']), textarea, label.cursor-pointer").forEach((ctrl) => {
        if (ctrl.closest("#gift-accounts")) return;
        assignAnim(ctrl, "obj-anim-fade-up");
      });
    });
  }

  /**
   * Memicu animasi setiap objek tepat ketika objek tersebut masuk ke area tengah layar.
   */
  function startIndividualObjectObserver() {
    const targets = Array.from(
      document.querySelectorAll("main .tm-placed-node[data-pending-ornament-enter], main [data-obj-anim-type]")
    );
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;

          // Kasus A: Ornamen dari Theme Manager
          if (el.dataset.pendingOrnamentEnter) {
            const cls = el.dataset.pendingOrnamentEnter;
            const order = Number(el.dataset.ornamentOrder || 0);
            el.style.opacity = "";
            el.style.animationDuration = "1.05s";
            el.style.animationDelay = `${Math.min(order * 130, 520)}ms`;
            el.classList.add(cls);
            delete el.dataset.pendingOrnamentEnter;
          }

          // Kasus B: Objek teks, foto, kartu, tombol, kotak countdown
          if (el.dataset.objAnimType) {
            const animClass = el.dataset.objAnimType;
            const delay = Number(el.dataset.objAnimDelay || 0);
            el.style.setProperty("--obj-delay", `${Math.min(delay, 650)}ms`);
            el.classList.remove("obj-anim-pending");
            el.classList.add(animClass);
            delete el.dataset.objAnimType;
          }

          observer.unobserve(el);
        });
      },
      {
        // Memicu saat objek benar-benar melewati area tengah layar
        rootMargin: "-18% 0px -18% 0px",
        threshold: 0.08
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function applyClientContent(client, guestName, isDemoMode) {
    if (client.fonts) {
      const root = document.documentElement.style;
      if (client.fonts.script) root.setProperty("--font-script", client.fonts.script);
      if (client.fonts.serif) root.setProperty("--font-serif", client.fonts.serif);
      if (client.fonts.body) root.setProperty("--font-body", client.fonts.body);
    }

    const m = client.mempelai || DEFAULT_CLIENT.mempelai;
    const pairTitle = `${m.panggilan_pria || "Habib"} & ${m.panggilan_wanita || "Adiba"}`;
    document.title = `The Wedding of ${pairTitle} | kawhen.my.id`;

    setText("cover-names", pairTitle);
    setText("hero-names", pairTitle);
    setText("closing-names", pairTitle);
    setText("guest-name", guestName || "Tamu Undangan");

    if (guestName && $("rsvp-name")) {
      $("rsvp-name").value = guestName;
    }

    setImg("cover-photo", m.foto_cover);
    setImg("hero-photo", m.foto_cover);
    setImg("closing-photo", m.foto_closing || m.foto_cover);

    setImg("groom-photo", m.foto_pria);
    setText("groom-fullname", m.nama_pria);
    setText("groom-parents", m.ortu_pria);
    setHref("groom-ig", m.ig_pria);

    setImg("bride-photo", m.foto_wanita);
    setText("bride-fullname", m.nama_wanita);
    setText("bride-parents", m.ortu_wanita);
    setHref("bride-ig", m.ig_wanita);

    const a = client.acara || DEFAULT_CLIENT.acara;
    setText("hero-date-text", a.tanggal_teks);
    setText("akad-date", a.tanggal_teks);
    setText("akad-time", a.akad_jam);
    setText("akad-venue", a.akad_tempat);
    setText("akad-address", a.akad_alamat);
    setHref("akad-maps", a.akad_maps);

    setText("resepsi-date", a.tanggal_teks);
    setText("resepsi-time", a.resepsi_jam);
    setText("resepsi-venue", a.resepsi_tempat);
    setText("resepsi-address", a.resepsi_alamat);
    setHref("resepsi-maps", a.resepsi_maps);

    const calTitle = encodeURIComponent(`The Wedding of ${pairTitle}`);
    const calLoc = encodeURIComponent(`${a.akad_tempat || ""} - ${a.akad_alamat || ""}`);
    setHref(
      "btn-save-date",
      `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calTitle}&location=${calLoc}`
    );

    const live = client.live_streaming || DEFAULT_CLIENT.live_streaming;
    const secLive = $("sec-livestream");
    if (secLive) {
      if (live && live.aktif === false) {
        secLive.classList.add("hidden");
      } else {
        secLive.classList.remove("hidden");
        setText("live-date", live.tanggal || a.tanggal_teks);
        setText("live-time", live.jam || a.akad_jam);
        setText("live-label", live.label || `@${m.panggilan_pria}`);
        setHref("btn-live-link", live.url || m.ig_pria);
      }
    }

    const giftList = Array.isArray(client.amplop) ? client.amplop : DEFAULT_CLIENT.amplop;
    const giftContainer = $("gift-accounts");
    if (giftContainer) {
      giftContainer.innerHTML = giftList
        .map(
          (g) => `
        <div class="bg-white text-[#142a4f] rounded-xl p-3.5 shadow flex items-center justify-between gap-2">
          <div>
            <p class="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">${g.bank || "Bank"}</p>
            <p class="text-sm font-bold font-mono mt-0.5">${g.norek || "-"}</p>
            <p class="text-[11px] text-slate-600">a.n. ${g.atas_nama || "-"}</p>
          </div>
          <button type="button" data-copy="${g.norek || ""}" class="btn-copy-rek px-3 py-1.5 rounded-lg bg-[#142a4f] text-white text-[11px] font-bold shrink-0">
            Salin
          </button>
        </div>
      `
        )
        .join("");

      giftContainer.querySelectorAll(".btn-copy-rek").forEach((btn) => {
        btn.addEventListener("click", () => {
          navigator.clipboard?.writeText(btn.dataset.copy || "");
          btn.textContent = "Tersalin";
          setTimeout(() => (btn.textContent = "Salin"), 1500);
        });
      });
    }

    const photos = Array.isArray(client.galeri) && client.galeri.length ? client.galeri : DEFAULT_CLIENT.galeri;
    const grid = $("gallery-grid");
    if (grid) {
      grid.innerHTML = photos
        .map(
          (url) => `
        <div class="overflow-hidden rounded-2xl shadow-md border-2 border-white cursor-pointer" onclick="openLightbox('${url}')">
          <img src="${url}" alt="Galeri" class="w-full h-56 object-cover hover:scale-105 transition duration-500" loading="lazy" />
        </div>
      `
        )
        .join("");
    }

    const stories = Array.isArray(client.love_story) && client.love_story.length ? client.love_story : DEFAULT_CLIENT.love_story;
    const storyList = $("story-list");
    if (storyList) {
      storyList.innerHTML = stories
        .map(
          (s) => `
        <div class="border-b border-slate-100 last:border-none pb-4 last:pb-0">
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#142a4f]/10 text-[#142a4f] text-[10px] font-bold mb-1">${s.tanggal || ""}</span>
          <h4 class="font-serif-elegant text-lg font-bold">${s.judul || ""}</h4>
          <p class="text-[11px] text-slate-600 leading-relaxed mt-1">${s.cerita || ""}</p>
        </div>
      `
        )
        .join("");
    }

    const orderBtn = $("floating-order-btn");
    if (orderBtn) {
      if (isDemoMode) {
        const temaCode = client.tema_id || "tema-01";
        const msg = encodeURIComponent(`Halo Admin kawhen.my.id, saya ingin memesan undangan dengan kode tema: *${temaCode}*`);
        orderBtn.href = `https://wa.me/${ADMIN_WA}?text=${msg}`;
        orderBtn.classList.remove("hidden");
      } else {
        orderBtn.classList.add("hidden");
      }
    }

    setHref("footer-wa", `https://wa.me/${ADMIN_WA}`);
  }

  function startCountdown(isoString) {
    const target = new Date(isoString || "2026-12-28T08:00:00+07:00").getTime();
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      setText("cd-days", String(days).padStart(2, "0"));
      setText("cd-hours", String(hours).padStart(2, "0"));
      setText("cd-minutes", String(mins).padStart(2, "0"));
      setText("cd-seconds", String(secs).padStart(2, "0"));
    };
    tick();
    setInterval(tick, 1000);
  }

  let ytPlayer = null;
  let isMusicPlaying = false;
  let musicType = "none";

  function extractYouTubeId(url) {
    if (!url) return "";
    const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }

  function updateMusicIcon(playing) {
    isMusicPlaying = playing;
    const icon = $("music-icon");
    if (!icon) return;
    if (playing) {
      icon.classList.add("disc-spin");
    } else {
      icon.classList.remove("disc-spin");
    }
  }

  function setupMusic(musicUrl) {
    const audioEl = $("bg-music");
    const ytId = extractYouTubeId(musicUrl);

    if (ytId) {
      musicType = "youtube";
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);

      window.onYouTubeIframeAPIReady = function () {
        ytPlayer = new YT.Player("yt-music-player", {
          height: "1",
          width: "1",
          videoId: ytId,
          playerVars: { autoplay: 0, loop: 1, playlist: ytId },
          events: {
            onStateChange: (e) => {
              if (e.data === YT.PlayerState.PLAYING) updateMusicIcon(true);
              if (e.data === YT.PlayerState.PAUSED) updateMusicIcon(false);
            }
          }
        });
      };
    } else if (musicUrl && audioEl) {
      musicType = "audio";
      audioEl.src = musicUrl;
    }

    const togglePlay = () => {
      if (musicType === "youtube" && ytPlayer && ytPlayer.playVideo) {
        if (isMusicPlaying) ytPlayer.pauseVideo();
        else ytPlayer.playVideo();
      } else if (musicType === "audio" && audioEl) {
        if (audioEl.paused) {
          audioEl.play().then(() => updateMusicIcon(true)).catch(() => {});
        } else {
          audioEl.pause();
          updateMusicIcon(false);
        }
      }
    };

    $("floating-music-btn")?.addEventListener("click", togglePlay);

    return () => {
      if (musicType === "youtube" && ytPlayer && ytPlayer.playVideo) {
        ytPlayer.playVideo();
        updateMusicIcon(true);
      } else if (musicType === "audio" && audioEl) {
        audioEl.play().then(() => updateMusicIcon(true)).catch(() => {});
      }
    };
  }

  function setupWishes(slug) {
    const storageKey = `kawhen_wishes_${slug}`;
    const form = $("rsvp-form");
    const container = $("wishes-container");

    const loadList = () => {
      try {
        return JSON.parse(localStorage.getItem(storageKey) || "[]");
      } catch (e) {
        return [];
      }
    };

    const renderList = () => {
      const items = loadList();
      if (!container) return;
      if (items.length === 0) {
        container.innerHTML = `<p class="text-center text-[11px] opacity-80">Jadilah yang pertama memberikan ucapan &amp; doa restu.</p>`;
        return;
      }
      container.innerHTML = items
        .map(
          (w) => `
        <div class="bg-white text-slate-800 rounded-xl p-3.5 shadow">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="font-bold text-xs text-[#142a4f]">${w.name}</span>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold ${
              w.attendance === "Hadir" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
            }">${w.attendance}</span>
          </div>
          <p class="text-[11px] text-slate-600 leading-relaxed">${w.message}</p>
        </div>
      `
        )
        .join("");
    };

    renderList();

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("rsvp-name")?.value.trim();
      const message = $("rsvp-message")?.value.trim();
      const attendance = document.querySelector('input[name="attendance"]:checked')?.value || "Hadir";
      if (!name || !message) return;

      const list = loadList();
      list.unshift({ name, message, attendance, created_at: new Date().toISOString() });
      localStorage.setItem(storageKey, JSON.stringify(list));

      if ($("rsvp-message")) $("rsvp-message").value = "";
      renderList();
    });
  }

  window.openLightbox = function (url) {
    const modal = $("lightbox-modal");
    const img = $("lightbox-img");
    if (modal && img) {
      img.src = url;
      modal.classList.remove("hidden");
    }
  };

  document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const clientSlug = params.get("u") || "";
    const queryTema = params.get("tema") || "";
    const guestName = params.get("to") || "";

    let clientData = JSON.parse(JSON.stringify(DEFAULT_CLIENT));
    let isDemoMode = !clientSlug;

    if (clientSlug) {
      try {
        const res = await fetch(`clients/${encodeURIComponent(clientSlug)}.json?v=${Date.now()}`);
        if (res.ok) {
          const loadedClient = await res.json();
          clientData = { ...clientData, ...loadedClient };
        }
      } catch (e) {}
    }

    const activeTemaId = queryTema || clientData.tema_id || "tema-01";
    clientData.tema_id = activeTemaId;

    let themeConfig = null;
    try {
      const tRes = await fetch(`data/${encodeURIComponent(activeTemaId)}.json?v=${Date.now()}`);
      if (tRes.ok) {
        themeConfig = await tRes.json();
      }
    } catch (e) {}

    applyThemeManagerDesign(themeConfig, activeTemaId);
    applyClientContent(clientData, guestName, isDemoMode);
    prepareIndividualObjectAnimations();
    startCountdown(clientData.acara?.tanggal_iso);
    setupWishes(clientSlug || activeTemaId);

    const playMusicOnOpen = setupMusic(clientData.music_url || clientData.musik_url || "");

    $("btn-open-invitation")?.addEventListener("click", () => {
      const overlay = $("cover-overlay");
      if (overlay) {
        overlay.classList.add("opacity-0", "pointer-events-none");
        setTimeout(() => overlay.classList.add("hidden"), 700);
      }
      playMusicOnOpen();
      startIndividualObjectObserver();
    });

    $("btn-toggle-gift")?.addEventListener("click", () => {
      $("gift-accounts")?.classList.toggle("hidden");
    });

    let autoScrolling = false;
    let scrollTimer = null;
    $("floating-scroll-btn")?.addEventListener("click", () => {
      const icon = $("scroll-icon");
      if (autoScrolling) {
        autoScrolling = false;
        clearInterval(scrollTimer);
        if (icon) icon.className = "fa-solid fa-angles-down text-xs";
        return;
      }
      autoScrolling = true;
      if (icon) icon.className = "fa-solid fa-pause text-xs";
      scrollTimer = setInterval(() => {
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
          autoScrolling = false;
          clearInterval(scrollTimer);
          if (icon) icon.className = "fa-solid fa-angles-down text-xs";
          return;
        }
        window.scrollBy(0, 1);
      }, 16);
    });
  });
})();
