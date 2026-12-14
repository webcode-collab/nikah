/**
 * KAWHEN.MY.ID - Unified Theme Engine
 * Terintegrasi 100% dengan Theme Manager (14 Canvas, Ornamen Bebas, Layer Z, Breeze/Float) & Builder
 */

const ADMIN_WHATSAPP = "6281234567890";

// Cadangan aset bawaan khusus jika tema belum dikonfigurasi di Theme Manager
const LEGACY_TEMA01_ASSETS = {
  bg_light: "assets/tema-01/BAHAN-TEMA-1-1-2.webp",
  bg_dark: "assets/tema-01/TEMA-01-NEW-live-atas-1-2.jpg",
  bismillah: "assets/tema-01/bismillah-4-1-2-1.svg",
  hero_tl: "assets/tema-01/TEMA-01-BUNGA-02-CO-e1721803686726-1-2.webp",
  hero_tr: "assets/tema-01/TEMA-01-BUNGA-03-CO-e1721803728780-1-2.webp",
  oval_flower_back: "assets/tema-01/TEMA-01-BUNGA-04-e1721804205400-1-2.webp",
  oval_flower_front: "assets/tema-01/bunga-akhir-tema-01-new-1-1-2.webp",
  couple_tr: "assets/tema-01/TEMA-01-BUNGA-02-e1721804129842-1-2.webp",
  couple_bl: "assets/tema-01/TEMA-01-BUNGA-03-e1721804270463-1-2.webp",
  event_bl: "assets/tema-01/TEMA-01-BUNGA-01-bawah-e1721804781634-1-2.webp",
  event_br: "assets/tema-01/TEMA-01-BUNGA-02bawah-e1721804937768-1-2.webp",
  story_r: "assets/tema-01/TEMA-01-BUNGA-04-e1721804205400-1-2.webp",
  story_l: "assets/tema-01/TEMA-01-BUNGA-05-e172180439713-1-2.webp",
  footer_l: "assets/tema-01/TEMA-01-BUNGA-01-bawah-e1721804781634-1-2.webp",
  footer_r: "assets/tema-01/TEMA-01-BUNGA-02bawah-e1721804937768-1-2.webp"
};

const LEGACY_ORNAMENT_IDS = [
  "cover-tl", "cover-tr", "cover-flower-back", "cover-flower-front",
  "hero-tl", "hero-tr", "hero-flower-back", "hero-flower-front",
  "couple-ornamen-tr", "couple-ornamen-bl",
  "event-flower-bl", "event-flower-br",
  "gallery-tl", "gallery-tr",
  "story-ornamen-r", "story-ornamen-l",
  "closing-flower-back", "closing-flower-front",
  "footer-ornamen-l", "footer-ornamen-r"
];

const DEFAULT_DATA = {
  tema_id: "tema-01",
  mempelai: {
    panggilan_pria: "Habib",
    panggilan_wanita: "Adiba",
    nama_pria: "Habib Yulianto",
    ortu_pria: "Putra Kedua dari Bapak M. Dawam & (Almh) Ibu Dewi Sudarwati",
    ig_pria: "https://instagram.com",
    foto_pria: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
    nama_wanita: "Adiba Putri Syakila",
    ortu_wanita: "Putri Pertama dari Bapak Anas Rifai & Ibu Kholifah",
    ig_wanita: "https://instagram.com",
    foto_wanita: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80",
    foto_cover: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    foto_closing: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80"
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
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&q=80",
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&q=80",
    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&q=80"
  ],
  love_story: {
    foto: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&q=80",
    cerita: [
      { judul: "Awal Cerita", isi: "Berawal dari pertemuan sederhana, kami saling mengenal dan mulai berbagi banyak cerita. Tanpa disadari, kebersamaan itu tumbuh menjadi rasa nyaman yang semakin kuat dari hari ke hari." },
      { judul: "Lamaran", isi: "Dengan niat yang tulus dan restu keluarga, kami memutuskan untuk melangkah ke tahap yang lebih serius. Momen lamaran menjadi awal dari perjalanan baru yang penuh harapan dan doa baik." },
      { judul: "Pernikahan", isi: "Kini kami sampai pada hari yang kami nantikan, hari di mana dua hati dipersatukan dalam ikatan suci pernikahan. Semoga langkah ini menjadi awal kehidupan baru yang penuh cinta, kebahagiaan, dan keberkahan." }
    ]
  },
  musik_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
};

let currentWishes = [
  { nama: "Jahra", waktu: "05-01-2025 12:29", status: "Hadir", pesan: "Semoga atas menikah nya lancar" },
  { nama: "Devi", waktu: "26-12-2024 19:13", status: "Hadir", pesan: "Selamat" },
  { nama: "Hioha", waktu: "14-12-2024 10:13", status: "Hadir", pesan: "Halo terimakaish" },
  { nama: "Risma", waktu: "19-11-2024 17:04", status: "Hadir", pesan: "selamat ya" },
  { nama: "Haloo", waktu: "02-11-2024 12:04", status: "Hadir", pesan: "Congrats brads" }
];
let currentPage = 1;
const PER_PAGE = 5;

document.addEventListener("DOMContentLoaded", async () => {
  if (typeof AOS !== "undefined") {
    AOS.init({ duration: 800, once: true, offset: 50 });
  }

  const params = new URLSearchParams(window.location.search);
  const clientSlug = params.get("u") || params.get("client") || "";
  const urlTemaId = params.get("tema") || "";
  const guestTo = params.get("to");

  const noticeBox = document.getElementById("rsvp-notice-box");
  if (guestTo) {
    const cleanGuest = decodeURIComponent(guestTo.replace(/\+/g, " "));
    const guestNameEl = document.getElementById("guest-name");
    const rsvpNameEl = document.getElementById("rsvp-name");
    if (guestNameEl) guestNameEl.textContent = cleanGuest;
    if (rsvpNameEl) rsvpNameEl.value = cleanGuest;
    if (noticeBox) noticeBox.classList.add("hidden");
  }

  // 1. Muat data klien jika ada (?u=slug-klien)
  let clientLoaded = null;
  if (clientSlug) {
    try {
      const cRes = await fetch(`clients/${clientSlug}.json?v=${Date.now()}`);
      if (cRes.ok) {
        clientLoaded = await cRes.json();
      }
    } catch (e) {}
  }

  // Tentukan tema aktif (prioritas: parameter ?tema= -> tema pilihan klien -> tema-01)
  const activeTemaId = urlTemaId || (clientLoaded && (clientLoaded.tema_id || clientLoaded.theme)) || "tema-01";

  // 2. Muat konfigurasi desain dari Theme Manager (data/<activeTemaId>.json)
  let themeConfig = null;
  try {
    const tRes = await fetch(`data/${activeTemaId}.json?v=${Date.now()}`);
    if (tRes.ok) {
      themeConfig = await tRes.json();
    }
  } catch (e) {}

  // Gabungkan data default + data klien
  let data = structuredClone(DEFAULT_DATA);
  data.tema_id = activeTemaId;
  if (clientLoaded) {
    delete clientLoaded.assets;
    data = deepMerge(data, clientLoaded);
  }

  // Tombol WA Pesan Tema Ini (muncul jika dibuka sebagai demo katalog tanpa ?to=)
  const orderBtn = document.getElementById("floating-order-btn");
  if (!guestTo && orderBtn) {
    const msg = encodeURIComponent(`Halo Admin kawhen.my.id, saya tertarik memesan undangan kode tema: *${activeTemaId}*`);
    orderBtn.href = `https://wa.me/${ADMIN_WHATSAPP}?text=${msg}`;
    orderBtn.classList.remove("hidden");
  }

  // Render konten mempelai & acara
  renderInvitation(data);

  // Terapkan desain visual tema dari Theme Manager (14 canvas, ornamen bebas, background per canvas)
  applyThemeManagerDesign(themeConfig, activeTemaId);

  // Jalankan countdown, musik (MP3 / YouTube), auto-scroll, dan RSVP
  const finalMusicUrl = (clientLoaded && (clientLoaded.music_url || clientLoaded.musik_url))
    || (themeConfig && themeConfig.music_url)
    || data.musik_url;

  startCountdown(data.acara.tanggal_iso);
  setupAudioCoverAndAutoScroll(finalMusicUrl);
  setupRSVP(clientSlug || activeTemaId);
});

/**
 * Menerapkan desain dari Theme Manager (data/<tema>.json) ke 14 canvas di undangan.html
 * Jika tema belum pernah disimpan di Theme Manager, fallback ke aset klasik tema-01.
 */
function applyThemeManagerDesign(themeConfig, activeTemaId) {
  const hasThemeManagerItems = themeConfig && themeConfig.canvas_items &&
    Object.values(themeConfig.canvas_items).some(arr => Array.isArray(arr) && arr.length > 0);
  const hasThemeManagerBgs = themeConfig && themeConfig.canvas_backgrounds &&
    Object.keys(themeConfig.canvas_backgrounds).length > 0;

  const isCustomThemeConfigured = Boolean(hasThemeManagerItems || hasThemeManagerBgs);

  if (!isCustomThemeConfigured) {
    // Gunakan layout klasik bawaan tema-01 jika belum ada konfigurasi dari Theme Manager
    applyLegacyOrnaments(LEGACY_TEMA01_ASSETS);
    return;
  }

  // Sembunyikan seluruh elemen ornamen statis lama agar tidak menumpuk di atas ornamen baru
  LEGACY_ORNAMENT_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.src = "";
      el.classList.add("hidden");
      el.style.display = "none";
    }
  });

  // Terapkan font kustom jika tersedia
  if (themeConfig.fonts) {
    const root = document.documentElement.style;
    if (themeConfig.fonts.script) root.setProperty("--font-script", themeConfig.fonts.script);
    if (themeConfig.fonts.serif) root.setProperty("--font-serif", themeConfig.fonts.serif);
    if (themeConfig.fonts.body) root.setProperty("--font-body", themeConfig.fonts.body);
  }

  // Render ke-14 section sesuai koordinat X%, Y%, widthPx, zIndex, dan animasi dari Theme Manager
  document.querySelectorAll("[data-canvas-id]").forEach(sec => {
    const cid = sec.dataset.canvasId;
    const defaultDark = sec.dataset.defaultDark === "true";
    const customBg = themeConfig.canvas_backgrounds && themeConfig.canvas_backgrounds[cid];
    const isDark = customBg ? customBg.mode === "dark" : defaultDark;
    const bgImg = customBg && customBg.image
      ? customBg.image
      : (isDark ? themeConfig.backgrounds?.bg_dark : themeConfig.backgrounds?.bg_light);

    if (bgImg) {
      sec.style.backgroundImage = isDark
        ? `linear-gradient(rgba(20,42,79,0.86), rgba(20,42,79,0.9)), url('${bgImg}')`
        : `url('${bgImg}')`;
      sec.style.backgroundSize = isDark ? "cover" : "100% auto";
      sec.style.backgroundRepeat = isDark ? "no-repeat" : "repeat-y";
      sec.style.backgroundPosition = isDark ? "center" : "top center";
      sec.style.color = isDark ? "#ffffff" : "#142a4f";
    } else {
      sec.style.backgroundImage = "none";
      sec.style.backgroundColor = isDark ? "#142a4f" : "#faf7f2";
      sec.style.color = isDark ? "#ffffff" : "#142a4f";
    }

    // Hapus node lama lalu render ulang ornamen bebas milik canvas ini
    sec.querySelectorAll(".tm-placed-node").forEach(el => el.remove());
    const items = (themeConfig.canvas_items && themeConfig.canvas_items[cid]) || [];
    items.forEach((it, idx) => {
      const node = document.createElement("div");
      const x = typeof it.x === "number" ? it.x : 50;
      const y = typeof it.y === "number" ? it.y : 50;
      const w = it.widthPx || 96;
      const z = typeof it.zIndex === "number" ? it.zIndex : 20 + idx;

      node.className = `tm-placed-node ${it.enterAnim || "enter-none"} ${it.loopAnim || "loop-none"}`;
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

function applyLegacyOrnaments(a) {
  document.querySelectorAll(".bg-paper").forEach(el => {
    el.style.backgroundImage = `url('${a.bg_light}')`;
  });
  document.querySelectorAll(".bg-navy-section").forEach(el => {
    el.style.backgroundImage = `linear-gradient(rgba(20,42,79,0.88), rgba(20,42,79,0.92)), url('${a.bg_dark}')`;
  });

  LEGACY_ORNAMENT_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("hidden");
  });

  setImg("cover-tl", a.hero_tl);
  setImg("cover-tr", a.hero_tr, a.hero_tl, true);
  setImg("cover-flower-back", a.oval_flower_back, a.oval_flower_front);
  setImg("cover-flower-front", a.oval_flower_front);

  setImg("hero-tl", a.hero_tl);
  setImg("hero-tr", a.hero_tr, a.hero_tl, true);
  setImg("hero-flower-back", a.oval_flower_back, a.oval_flower_front);
  setImg("hero-flower-front", a.oval_flower_front);

  const bismillahEl = document.getElementById("img-bismillah");
  if (bismillahEl) bismillahEl.classList.remove("hidden");
  setImg("img-bismillah", a.bismillah);

  setImg("couple-ornamen-tr", a.couple_tr);
  setImg("couple-ornamen-bl", a.couple_bl);

  setImg("event-flower-bl", a.event_bl);
  setImg("event-flower-br", a.event_br, a.event_bl, true);

  setImg("gallery-tl", a.hero_tl);
  setImg("gallery-tr", a.hero_tr, a.hero_tl, true);

  setImg("story-ornamen-r", a.story_r);
  setImg("story-ornamen-l", a.story_l);

  setImg("closing-flower-back", a.oval_flower_back, a.oval_flower_front);
  setImg("closing-flower-front", a.oval_flower_front);
  setImg("footer-ornamen-l", a.footer_l);
  setImg("footer-ornamen-r", a.footer_r, a.footer_l, true);
}

function renderInvitation(data) {
  const m = data.mempelai;
  const pairTitle = `${m.panggilan_pria} & ${m.panggilan_wanita}`;
  document.title = `The Wedding of ${pairTitle} | kawhen.my.id`;
  document.getElementById("cover-names").textContent = pairTitle;
  document.getElementById("hero-names").textContent = pairTitle;
  document.getElementById("closing-names").textContent = pairTitle;

  setImg("cover-photo", m.foto_cover, DEFAULT_DATA.mempelai.foto_cover);
  setImg("hero-photo", m.foto_cover, DEFAULT_DATA.mempelai.foto_cover);
  setImg("closing-photo", m.foto_closing || m.foto_cover, DEFAULT_DATA.mempelai.foto_closing);

  setImg("groom-photo", m.foto_pria, DEFAULT_DATA.mempelai.foto_pria);
  document.getElementById("groom-fullname").textContent = m.nama_pria;
  document.getElementById("groom-parents").textContent = m.ortu_pria;
  document.getElementById("groom-ig").href = m.ig_pria || "#";

  setImg("bride-photo", m.foto_wanita, DEFAULT_DATA.mempelai.foto_wanita);
  document.getElementById("bride-fullname").textContent = m.nama_wanita;
  document.getElementById("bride-parents").textContent = m.ortu_wanita;
  document.getElementById("bride-ig").href = m.ig_wanita || "#";

  const ac = data.acara;
  document.getElementById("hero-date-text").textContent = ac.tanggal_teks;
  document.getElementById("akad-date").textContent = ac.tanggal_teks;
  document.getElementById("akad-time").textContent = ac.akad_jam;
  document.getElementById("akad-venue").textContent = ac.akad_tempat;
  document.getElementById("akad-address").textContent = ac.akad_alamat;
  document.getElementById("akad-maps").href = ac.akad_maps;

  document.getElementById("resepsi-date").textContent = ac.tanggal_teks;
  document.getElementById("resepsi-time").textContent = ac.resepsi_jam;
  document.getElementById("resepsi-venue").textContent = ac.resepsi_tempat;
  document.getElementById("resepsi-address").textContent = ac.resepsi_alamat;
  document.getElementById("resepsi-maps").href = ac.resepsi_maps;

  const calTitle = encodeURIComponent(`Pernikahan ${pairTitle}`);
  const calLoc = encodeURIComponent(`${ac.akad_tempat}, ${ac.akad_alamat}`);
  document.getElementById("btn-save-date").href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calTitle}&location=${calLoc}`;

  const liveSec = document.getElementById("sec-livestream") || document.getElementById("live-box");
  if (data.live_streaming && data.live_streaming.aktif) {
    document.getElementById("live-date").textContent = data.live_streaming.tanggal || ac.tanggal_teks;
    document.getElementById("live-time").textContent = data.live_streaming.jam || ac.akad_jam;
    document.getElementById("live-label").textContent = data.live_streaming.label;
    document.getElementById("btn-live-link").href = data.live_streaming.url;
  } else if (liveSec) {
    liveSec.classList.add("hidden");
  }

  const giftContainer = document.getElementById("gift-accounts");
  giftContainer.innerHTML = (data.amplop || []).map(item => `
    <div class="bg-white text-slate-800 rounded-xl p-3.5 shadow flex items-center justify-between">
      <div>
        <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-[#142a4f]">${item.bank}</span>
        <p class="font-bold text-xs mt-1">${item.norek}</p>
        <p class="text-[11px] text-slate-500">a.n ${item.atas_nama}</p>
      </div>
      <button onclick="copyText('${item.norek}', this)" class="px-3 py-1.5 rounded-lg bg-[#142a4f] text-white text-[11px] font-semibold">
        Salin
      </button>
    </div>
  `).join("");

  document.getElementById("btn-toggle-gift").addEventListener("click", () => {
    giftContainer.classList.toggle("hidden");
  });

  const gal = (data.galeri && data.galeri.length > 0) ? data.galeri : DEFAULT_DATA.galeri;
  const galGrid = document.getElementById("gallery-grid");
  const topImg = `<img src="${gal[0]}" onerror="this.src='${DEFAULT_DATA.galeri[0]}'" onclick="openLightbox(this.src)" class="w-full h-52 object-cover rounded-xl shadow cursor-pointer" />`;
  const subImgs = gal.slice(1).map((src, idx) => `<img src="${src}" onerror="this.src='${DEFAULT_DATA.galeri[(idx + 1) % DEFAULT_DATA.galeri.length]}'" onclick="openLightbox(this.src)" class="w-full h-44 object-cover rounded-xl shadow cursor-pointer" />`).join("");
  galGrid.innerHTML = `${topImg}<div class="grid grid-cols-2 gap-3">${subImgs}</div>`;

  if (data.love_story) {
    setImg("story-photo", data.love_story.foto, DEFAULT_DATA.love_story.foto);
    document.getElementById("story-list").innerHTML = (data.love_story.cerita || []).map(st => `
      <div>
        <h3 class="font-bold text-xs text-[#142a4f] mb-1.5">${st.judul}</h3>
        <p class="text-[11px] text-slate-600 leading-relaxed">${st.isi}</p>
      </div>
    `).join("");
  }
}

function startCountdown(targetIso) {
  const target = new Date(targetIso).getTime();
  const update = () => {
    const diff = Math.max(0, target - Date.now());
    document.getElementById("cd-days").textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
    document.getElementById("cd-minutes").textContent = String(Math.floor((diff / 1000 / 60) % 60)).padStart(2, "0");
    document.getElementById("cd-seconds").textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  };
  update();
  setInterval(update, 1000);
}

function extractYouTubeId(url) {
  if (!url) return "";
  const m = String(url).match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return m ? m[1] : "";
}

// ==========================================
// AUDIO (MP3 + YOUTUBE), COVER & AUTO-SCROLL ENGINE
// ==========================================
function setupAudioCoverAndAutoScroll(musicUrl) {
  const audio = document.getElementById("bg-music");
  const ytWrap = document.getElementById("yt-music-player");
  const musicBtn = document.getElementById("floating-music-btn");
  const musicIcon = document.getElementById("music-icon");
  const scrollBtn = document.getElementById("floating-scroll-btn");
  const scrollIcon = document.getElementById("scroll-icon");
  const coverOverlay = document.getElementById("cover-overlay");
  const openBtn = document.getElementById("btn-open-invitation");

  const ytId = extractYouTubeId(musicUrl);
  let ytPlaying = false;

  if (ytId && ytWrap) {
    ytWrap.innerHTML = `<iframe id="yt-bg-iframe" src="https://www.youtube.com/embed/${ytId}?enablejsapi=1&autoplay=0&loop=1&playlist=${ytId}" allow="autoplay; encrypted-media"></iframe>`;
  } else if (musicUrl && audio) {
    audio.src = musicUrl;
  }

  const sendYtCmd = (func) => {
    const frame = document.getElementById("yt-bg-iframe");
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
    }
  };

  let scrolling = false;
  let scrollTimer = null;
  let currentY = 0;

  const startAutoScroll = () => {
    if (scrolling) return;
    scrolling = true;
    currentY = window.pageYOffset || document.documentElement.scrollTop || 0;
    scrollIcon.className = "fa-solid fa-pause text-xs text-rose-600";

    scrollTimer = setInterval(() => {
      if (!scrolling) return;
      const maxScroll = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      ) - window.innerHeight;

      if (currentY >= maxScroll - 2) {
        stopAutoScroll();
        return;
      }

      currentY += 1.2;
      window.scrollTo(0, Math.floor(currentY));
    }, 16);
  };

  const stopAutoScroll = () => {
    scrolling = false;
    if (scrollTimer) {
      clearInterval(scrollTimer);
      scrollTimer = null;
    }
    scrollIcon.className = "fa-solid fa-angles-down text-xs";
  };

  openBtn.addEventListener("click", () => {
    coverOverlay.classList.add("opacity-0", "pointer-events-none");
    setTimeout(() => coverOverlay.remove(), 700);
    if (ytId) {
      sendYtCmd("playVideo");
      ytPlaying = true;
    } else if (audio) {
      audio.play().catch(() => {});
    }
    musicIcon.classList.add("disc-spin");
    setTimeout(startAutoScroll, 800);
  });

  scrollBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (scrolling) stopAutoScroll();
    else startAutoScroll();
  });

  window.addEventListener("wheel", () => { if (scrolling) stopAutoScroll(); }, { passive: true });
  window.addEventListener("touchmove", () => { if (scrolling) stopAutoScroll(); }, { passive: true });

  musicBtn.addEventListener("click", () => {
    if (ytId) {
      ytPlaying = !ytPlaying;
      sendYtCmd(ytPlaying ? "playVideo" : "pauseVideo");
      if (ytPlaying) musicIcon.classList.add("disc-spin");
      else musicIcon.classList.remove("disc-spin");
    } else if (audio) {
      if (audio.paused) {
        audio.play();
        musicIcon.classList.add("disc-spin");
      } else {
        audio.pause();
        musicIcon.classList.remove("disc-spin");
      }
    }
  });
}

function setupRSVP(storageKey) {
  const localKey = `kawhen_wishes_${storageKey}`;
  const saved = localStorage.getItem(localKey);
  if (saved) currentWishes = JSON.parse(saved);

  renderWishes();

  document.getElementById("rsvp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("rsvp-name").value.trim();
    const pesan = document.getElementById("rsvp-message").value.trim();
    const status = document.querySelector('input[name="attendance"]:checked').value;
    if (!nama || !pesan) return;

    const now = new Date();
    const waktu = `${String(now.getDate()).padStart(2, "0")}-${String(now.getMonth() + 1).padStart(2, "0")}-${now.getFullYear()} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    currentWishes.unshift({ nama, waktu, status, pesan });
    localStorage.setItem(localKey, JSON.stringify(currentWishes));

    document.getElementById("rsvp-message").value = "";
    currentPage = 1;
    renderWishes();
  });
}

function renderWishes() {
  const container = document.getElementById("wishes-container");
  const pagination = document.getElementById("wishes-pagination");
  const totalPages = Math.max(1, Math.ceil(currentWishes.length / PER_PAGE));
  const slice = currentWishes.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  container.innerHTML = slice.map(w => `
    <div class="flex items-start gap-3 text-left">
      <div class="w-8 h-8 rounded-full bg-white text-[#142a4f] flex items-center justify-center shrink-0 mt-0.5">
        <i class="fa-solid fa-user text-xs"></i>
      </div>
      <div class="min-w-0 flex-1">
        <p class="text-xs font-bold text-white leading-tight">${escapeHtml(w.nama)}</p>
        <p class="text-[9px] text-slate-300 mb-1">${w.waktu || "Baru saja"}</p>
        <p class="text-[11px] text-slate-100 leading-snug">${escapeHtml(w.pesan)}</p>
      </div>
    </div>
  `).join("");

  pagination.innerHTML = `
    <button onclick="changeWishPage(-1)" ${currentPage <= 1 ? "disabled" : ""} class="disabled:opacity-40"><i class="fa-solid fa-arrow-left"></i></button>
    <span>${currentPage} / ${totalPages}</span>
    <button onclick="changeWishPage(1)" ${currentPage >= totalPages ? "disabled" : ""} class="disabled:opacity-40"><i class="fa-solid fa-arrow-right"></i></button>
  `;
}

window.changeWishPage = (delta) => {
  const totalPages = Math.max(1, Math.ceil(currentWishes.length / PER_PAGE));
  currentPage = Math.min(totalPages, Math.max(1, currentPage + delta));
  renderWishes();
};

window.copyText = (text, btn) => {
  navigator.clipboard.writeText(text);
  btn.textContent = "Tersalin";
  setTimeout(() => (btn.textContent = "Salin"), 2000);
};

window.openLightbox = (src) => {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-modal").classList.remove("hidden");
};

function setImg(id, src, fallbackSrc = "", flipX = false, flipY = false) {
  const el = document.getElementById(id);
  if (!el) return;

  el.onerror = () => {
    if (fallbackSrc && el.src !== fallbackSrc) {
      el.onerror = null;
      el.src = fallbackSrc;
      const transforms = [];
      if (flipX) transforms.push("scaleX(-1)");
      if (flipY) transforms.push("scaleY(-1)");
      if (transforms.length > 0) el.style.transform = transforms.join(" ");
    } else {
      el.style.display = "none";
    }
  };

  if (src) {
    el.src = src;
  } else if (fallbackSrc) {
    el.src = fallbackSrc;
  }
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function deepMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (source[key] instanceof Object && key in target && !Array.isArray(source[key])) {
      Object.assign(source[key], deepMerge(target[key], source[key]));
    }
  }
  Object.assign(target || {}, source);
  return target;
}
