/**
 * KAWHEN.MY.ID - Theme Engine (Aset Bunga Rangkaian Penuh & Auto-Scroll)
 */

const ADMIN_WHATSAPP = "6281234567890";

// Kunci mapping aset sesuai file asli di folder assets/tema-01/
const FIXED_ASSETS = {
  bg_light: "assets/tema-01/BAHAN-TEMA-1-1-2.webp",
  bg_dark: "assets/tema-01/TEMA-01-NEW-live-atas-1-2.jpg",
  bismillah: "assets/tema-01/bismillah-4-1-2-1.svg",
  // Rangkaian daun & bunga menjuntai penuh di sudut kiri atas & kanan atas
  hero_tl: "assets/tema-01/TEMA-01-BUNGA-02-CO-e1721803686726-1-2.webp",
  hero_tr: "assets/tema-01/TEMA-01-BUNGA-03-CO-e1721803728780-1-2.webp",
  // Ranting daun di belakang kiri bingkai oval & buket bunga di depan kanan bawah bingkai oval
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

const DEFAULT_DATA = {
  tema_id: "tema-01",
  assets: FIXED_ASSETS,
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
  AOS.init({ duration: 800, once: true, offset: 50 });

  const params = new URLSearchParams(window.location.search);
  const clientSlug = params.get("u");
  const temaId = params.get("tema") || "tema-01";
  const guestTo = params.get("to");

  const noticeBox = document.getElementById("rsvp-notice-box");
  if (guestTo) {
    const cleanGuest = decodeURIComponent(guestTo.replace(/\+/g, " "));
    document.getElementById("guest-name").textContent = cleanGuest;
    document.getElementById("rsvp-name").value = cleanGuest;
    if (noticeBox) noticeBox.classList.add("hidden");
  }

  let data = structuredClone(DEFAULT_DATA);
  try {
    const path = clientSlug ? `clients/${clientSlug}.json` : `data/${temaId}.json`;
    const res = await fetch(`${path}?v=${Date.now()}`);
    if (res.ok) {
      const loaded = await res.json();
      // Jangan timpa FIXED_ASSETS dengan path lama dari JSON
      delete loaded.assets;
      data = deepMerge(data, loaded);
    }
  } catch (e) {}

  data.assets = FIXED_ASSETS;

  const orderBtn = document.getElementById("floating-order-btn");
  if (!guestTo && orderBtn) {
    const activeTema = data.tema_id || temaId;
    const msg = encodeURIComponent(`Halo Admin kawhen.my.id, saya tertarik memesan undangan kode tema: *${activeTema}*`);
    orderBtn.href = `https://wa.me/${ADMIN_WHATSAPP}?text=${msg}`;
    orderBtn.classList.remove("hidden");
  }

  renderInvitation(data);
  startCountdown(data.acara.tanggal_iso);
  setupAudioCoverAndAutoScroll(data.musik_url);
  setupRSVP(clientSlug || temaId);
});

function renderInvitation(data) {
  const a = data.assets;

  document.querySelectorAll(".bg-paper").forEach(el => {
    el.style.backgroundImage = `url('${a.bg_light}')`;
  });
  document.querySelectorAll(".bg-navy-section").forEach(el => {
    el.style.backgroundImage = `linear-gradient(rgba(20,42,79,0.88), rgba(20,42,79,0.92)), url('${a.bg_dark}')`;
  });

  // Ornamen bunga sudut atas & bingkai oval
  setImg("cover-tl", a.hero_tl);
  setImg("cover-tr", a.hero_tr, a.hero_tl, true);
  setImg("cover-flower-back", a.oval_flower_back, a.oval_flower_front);
  setImg("cover-flower-front", a.oval_flower_front);

  setImg("hero-tl", a.hero_tl);
  setImg("hero-tr", a.hero_tr, a.hero_tl, true);
  setImg("hero-flower-back", a.oval_flower_back, a.oval_flower_front);
  setImg("hero-flower-front", a.oval_flower_front);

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

  // Mempelai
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

  // Acara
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

  // Live Streaming
  if (data.live_streaming && data.live_streaming.aktif) {
    document.getElementById("live-date").textContent = data.live_streaming.tanggal || ac.tanggal_teks;
    document.getElementById("live-time").textContent = data.live_streaming.jam || ac.akad_jam;
    document.getElementById("live-label").textContent = data.live_streaming.label;
    document.getElementById("btn-live-link").href = data.live_streaming.url;
  } else {
    document.getElementById("live-box").classList.add("hidden");
  }

  // Amplop Digital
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

  // Galeri Foto
  const gal = (data.galeri && data.galeri.length > 0) ? data.galeri : DEFAULT_DATA.galeri;
  const galGrid = document.getElementById("gallery-grid");
  const topImg = `<img src="${gal[0]}" onerror="this.src='${DEFAULT_DATA.galeri[0]}'" onclick="openLightbox(this.src)" class="w-full h-52 object-cover rounded-xl shadow cursor-pointer" />`;
  const subImgs = gal.slice(1).map((src, idx) => `<img src="${src}" onerror="this.src='${DEFAULT_DATA.galeri[(idx + 1) % DEFAULT_DATA.galeri.length]}'" onclick="openLightbox(this.src)" class="w-full h-44 object-cover rounded-xl shadow cursor-pointer" />`).join("");
  galGrid.innerHTML = `${topImg}<div class="grid grid-cols-2 gap-3">${subImgs}</div>`;

  // Love Story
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

// ==========================================
// AUDIO, COVER & AUTO-SCROLL ENGINE (ANTI-MACET)
// ==========================================
function setupAudioCoverAndAutoScroll(musicUrl) {
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("floating-music-btn");
  const musicIcon = document.getElementById("music-icon");
  const scrollBtn = document.getElementById("floating-scroll-btn");
  const scrollIcon = document.getElementById("scroll-icon");
  const coverOverlay = document.getElementById("cover-overlay");
  const openBtn = document.getElementById("btn-open-invitation");

  if (musicUrl) audio.src = musicUrl;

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

      currentY += 1.2; // Kecepatan gulir halus 60fps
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
    audio.play().catch(() => {});
    setTimeout(startAutoScroll, 800);
  });

  scrollBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (scrolling) stopAutoScroll();
    else startAutoScroll();
  });

  // Berhenti otomatis jika tamu menggulir manual dengan roda mouse / sentuhan jari
  window.addEventListener("wheel", () => { if (scrolling) stopAutoScroll(); }, { passive: true });
  window.addEventListener("touchmove", () => { if (scrolling) stopAutoScroll(); }, { passive: true });

  musicBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      musicIcon.classList.add("disc-spin");
    } else {
      audio.pause();
      musicIcon.classList.remove("disc-spin");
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
