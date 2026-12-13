/**
 * KAWHEN.MY.ID - Universal Wedding Theme Engine
 * Mendukung mode preview katalog (?tema=...) dan mode undangan klien (?u=...&to=...)
 */

const ADMIN_WHATSAPP = "6281234567890"; // Ganti dengan nomor WhatsApp admin Anda
const APPS_SCRIPT_URL = ""; // Opsional: Isi URL Google Apps Script Web App untuk simpan ucapan permanen

// Data Default / Fallback lengkap dengan mapping aset folder TEMA VINTAGE
const DEFAULT_DATA = {
  tema_id: "tema-01",
  colors: {
    primary: "#13294b",
    secondary: "#1e3a66",
    accent: "#d4af37",
    bg_light: "#fdfbf7"
  },
  assets: {
    bg_light: "assets/tema-01/BAHAN-TEMA-1-1-2.webp",
    bg_dark: "assets/tema-01/TEMA-01-NEW-live-atas-1-2.jpg",
    bismillah: "assets/tema-01/bismillah-4-1-2-1.svg",
    hero_tl: "assets/tema-01/TEMA-01-BUNGA-01-e1721804047720-1-2.webp",
    hero_tr: "assets/tema-01/TEMA-01-BUNGA-01-co-2-e1721803892640-1-2.webp",
    frame_flower: "assets/tema-01/TEMA-01-BUNGA-01-co-1-2.png",
    couple_ornamen: "assets/tema-01/TEMA-01-BUNGA-02-e1721804129842-1-2.webp",
    event_ornamen: "assets/tema-01/TEMA-01-BUNGA-03-e1721804270463-1-2.webp",
    gallery_ornamen: "assets/tema-01/TEMA-01-BUNGA-04-e1721804205400-1-2.webp",
    closing_flower: "assets/tema-01/bunga-akhir-tema-01-new-1-1-2.webp",
    footer_l: "assets/tema-01/TEMA-01-BUNGA-01-bawah-e1721804781634-1-2.webp",
    footer_r: "assets/tema-01/TEMA-01-BUNGA-02bawah-e1721804937768-1-2.webp"
  },
  mempelai: {
    panggilan_pria: "Habib",
    panggilan_wanita: "Adiba",
    nama_pria: "Habib Yulianto",
    ortu_pria: "Putra Kedua dari Bapak M. Dawam & (Almh) Ibu Dewi Sudarwati",
    ig_pria: "https://instagram.com",
    foto_pria: "assets/dummy/foto-1.jpeg",
    nama_wanita: "Adiba Putri Syakila",
    ortu_wanita: "Putri Pertama dari Bapak Anas Rifai & Ibu Kholifah",
    ig_wanita: "https://instagram.com",
    foto_wanita: "assets/dummy/foto-2.jpeg",
    foto_cover: "assets/dummy/foto-6.jpeg",
    foto_closing: "assets/dummy/foto-7.jpeg"
  },
  acara: {
    tanggal_iso: "2026-12-28T08:00:00+07:00",
    tanggal_teks: "Senin, 28 Desember 2026",
    akad_jam: "Pukul 08.00 WIB - Selesai",
    akad_tempat: "Kediaman Mempelai Wanita",
    akad_alamat: "Ds. Pagu, Kec. Wates, Kab. Kediri, Jawa Timur",
    akad_maps: "https://maps.google.com",
    resepsi_jam: "Pukul 10.00 WIB - Selesai",
    resepsi_tempat: "Kediaman Mempelai Wanita",
    resepsi_alamat: "Ds. Pagu, Kec. Wates, Kab. Kediri, Jawa Timur",
    resepsi_maps: "https://maps.google.com"
  },
  live_streaming: {
    aktif: true,
    label: "@Habib",
    url: "https://instagram.com"
  },
  amplop: [
    { bank: "BCA", norek: "1234567890", atas_nama: "Habib Yulianto" },
    { bank: "BRI", norek: "0987654321", atas_nama: "Adiba Putri Syakila" }
  ],
  galeri: [
    "assets/dummy/foto-3.jpeg",
    "assets/dummy/foto-4.jpeg",
    "assets/dummy/foto-5.jpeg",
    "assets/dummy/foto-6.jpeg",
    "assets/dummy/foto-7.jpeg"
  ],
  love_story: {
    foto: "assets/dummy/foto-5.jpeg",
    cerita: [
      { judul: "Awal Cerita", isi: "Pertemuan sederhana pada tahun 2022 menjadi awal mula perkenalan kami yang penuh cerita dan doa." },
      { judul: "Lamaran", isi: "Dengan restu kedua orang tua, kami melangkah ke jenjang yang lebih serius dalam acara khitbah pada pertengahan 2026." },
      { judul: "Pernikahan", isi: "InsyaAllah pada 28 Desember 2026 kami mengikat janji suci untuk membangun keluarga sakinah, mawaddah, warahmah." }
    ]
  },
  musik_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
};

let currentWishes = [
  { nama: "Rizky & Keluarga", status: "Hadir", pesan: "Barakallahu lakuma wa baraka 'alaikuma! Semoga menjadi keluarga sakinah mawaddah warahmah." },
  { nama: "Siti Aminah", status: "Hadir", pesan: "Selamat menempuh hidup baru Habib & Adiba, lancar sampai hari H!" },
  { nama: "Budi Santoso", status: "Tidak Hadir", pesan: "Maaf belum bisa hadir langsung karena tugas luar kota. Doa terbaik menyertai kalian berdua." },
  { nama: "Nadia Putri", status: "Hadir", pesan: "MasyaAllah ikut bahagia! Sampai ketemu di acara nanti ya." },
  { nama: "Ahmad Fauzi", status: "Hadir", pesan: "Selamat berbahagia bro Habib dan istri, langgeng dunia akhirat." }
];
let currentPage = 1;
const ITEMS_PER_PAGE = 4;

document.addEventListener("DOMContentLoaded", async () => {
  AOS.init({ duration: 850, once: true, offset: 60 });

  const params = new URLSearchParams(window.location.search);
  const clientSlug = params.get("u");
  const temaId = params.get("tema") || "tema-01";
  const guestTo = params.get("to");

  // 1. Set Nama Tamu Undangan
  if (guestTo) {
    const cleanGuest = decodeURIComponent(guestTo.replace(/\+/g, " "));
    document.getElementById("guest-name").textContent = cleanGuest;
    document.getElementById("rsvp-name").value = cleanGuest;
  }

  // 2. Muat Data (Prioritas: clients/<slug>.json -> data/<tema>.json -> DEFAULT_DATA)
  let data = structuredClone(DEFAULT_DATA);
  try {
    if (clientSlug) {
      const res = await fetch(`clients/${clientSlug}.json?v=${Date.now()}`);
      if (res.ok) {
        const clientJson = await res.json();
        data = deepMerge(data, clientJson);
      }
    } else if (temaId) {
      const res = await fetch(`data/${temaId}.json?v=${Date.now()}`);
      if (res.ok) {
        const temaJson = await res.json();
        data = deepMerge(data, temaJson);
      }
    }
  } catch (err) {
    console.warn("Menggunakan data default tema:", err);
  }

  // 3. Mode Katalog vs Mode Klien (Tombol Pesan Tema Ini)
  const orderBtn = document.getElementById("floating-order-btn");
  if (!clientSlug) {
    const activeTema = data.tema_id || temaId;
    const waText = encodeURIComponent(`Halo Admin kawhen.my.id, saya tertarik memesan undangan digital dengan kode tema: *${activeTema}*`);
    orderBtn.href = `https://wa.me/${ADMIN_WHATSAPP}?text=${waText}`;
    orderBtn.classList.remove("hidden");
  }

  // 4. Render Semua Elemen & Aset
  renderInvitation(data);
  startCountdown(data.acara.tanggal_iso);
  setupAudioAndCover(data.musik_url);
  setupRSVP(clientSlug || temaId);
});

function renderInvitation(data) {
  // Warna Tema
  if (data.colors) {
    document.documentElement.style.setProperty("--primary", data.colors.primary);
    document.documentElement.style.setProperty("--secondary", data.colors.secondary);
    document.documentElement.style.setProperty("--bg-light", data.colors.bg_light);
  }

  // Background Tekstur
  const a = data.assets;
  document.querySelectorAll(".bg-paper").forEach(el => {
    el.style.backgroundImage = `url('${a.bg_light}')`;
  });
  document.querySelectorAll(".bg-navy-theme").forEach(el => {
    el.style.backgroundImage = `linear-gradient(rgba(19,41,75,0.88), rgba(19,41,75,0.92)), url('${a.bg_dark}')`;
  });

  // Ornamen & Kaligrafi
  setImg("cover-tl", a.hero_tl);
  setImg("cover-tr", a.hero_tr);
  setImg("cover-frame-flower", a.frame_flower);
  setImg("hero-tl", a.hero_tl);
  setImg("hero-tr", a.hero_tr);
  setImg("hero-frame-flower", a.frame_flower);
  setImg("img-bismillah", a.bismillah);
  setImg("couple-ornamen", a.couple_ornamen);
  setImg("event-ornamen", a.event_ornamen);
  setImg("gallery-ornamen", a.gallery_ornamen);
  setImg("closing-frame-flower", a.closing_flower);
  setImg("footer-ornamen-l", a.footer_l);
  setImg("footer-ornamen-r", a.footer_r);

  // Mempelai
  const m = data.mempelai;
  const pairTitle = `${m.panggilan_pria} & ${m.panggilan_wanita}`;
  document.title = `The Wedding of ${pairTitle} | kawhen.my.id`;
  document.getElementById("cover-names").textContent = pairTitle;
  document.getElementById("hero-names").textContent = pairTitle;
  document.getElementById("closing-names").textContent = pairTitle;

  setImg("cover-photo", m.foto_cover);
  setImg("hero-photo", m.foto_cover);
  setImg("closing-photo", m.foto_closing);

  setImg("groom-photo", m.foto_pria);
  document.getElementById("groom-fullname").textContent = m.nama_pria;
  document.getElementById("groom-parents").textContent = m.ortu_pria;
  document.getElementById("groom-ig").href = m.ig_pria || "#";

  setImg("bride-photo", m.foto_wanita);
  document.getElementById("bride-fullname").textContent = m.nama_wanita;
  document.getElementById("bride-parents").textContent = m.ortu_wanita;
  document.getElementById("bride-ig").href = m.ig_wanita || "#";

  // Acara & Google Calendar Link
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
    document.getElementById("live-label").textContent = data.live_streaming.label;
    document.getElementById("btn-live-link").href = data.live_streaming.url;
  } else {
    document.getElementById("live-box").classList.add("hidden");
  }

  // Amplop Digital
  const giftContainer = document.getElementById("gift-accounts");
  giftContainer.innerHTML = (data.amplop || []).map(item => `
    <div class="bg-white text-slate-800 rounded-2xl p-4 shadow flex items-center justify-between">
      <div>
        <span class="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-[#13294b]">${item.bank}</span>
        <p class="font-bold text-sm mt-1 tracking-wide">${item.norek}</p>
        <p class="text-xs text-slate-500">a.n ${item.atas_nama}</p>
      </div>
      <button onclick="copyText('${item.norek}', this)" class="px-3 py-2 rounded-xl bg-[#13294b] text-white text-xs font-semibold hover:opacity-90">
        <i class="fa-regular fa-copy"></i> Salin
      </button>
    </div>
  `).join("");

  document.getElementById("btn-toggle-gift").addEventListener("click", () => {
    giftContainer.classList.toggle("hidden");
  });

  // Galeri Foto (1 lebar atas + grid 2 kolom bawah)
  const gal = data.galeri || [];
  const galGrid = document.getElementById("gallery-grid");
  if (gal.length > 0) {
    const firstPhoto = `
      <img src="${gal[0]}" onclick="openLightbox('${gal[0]}')" class="w-full h-56 object-cover rounded-2xl shadow-md cursor-pointer hover:opacity-95 transition" />
    `;
    const restPhotos = gal.slice(1).map(src => `
      <img src="${src}" onclick="openLightbox('${src}')" class="w-full h-44 object-cover rounded-2xl shadow-md cursor-pointer hover:opacity-95 transition" />
    `).join("");
    galGrid.innerHTML = `${firstPhoto}<div class="grid grid-cols-2 gap-3">${restPhotos}</div>`;
  }

  // Love Story
  if (data.love_story) {
    setImg("story-photo", data.love_story.foto);
    document.getElementById("story-list").innerHTML = (data.love_story.cerita || []).map(st => `
      <div class="border-l-2 border-[#13294b] pl-3.5">
        <h4 class="font-bold text-sm text-[#13294b]">${st.judul}</h4>
        <p class="text-xs text-slate-600 leading-relaxed mt-1">${st.isi}</p>
      </div>
    `).join("");
  }
}

function startCountdown(targetIso) {
  const target = new Date(targetIso).getTime();
  const update = () => {
    const now = Date.now();
    const diff = Math.max(0, target - now);
    document.getElementById("cd-days").textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
    document.getElementById("cd-minutes").textContent = String(Math.floor((diff / 1000 / 60) % 60)).padStart(2, "0");
    document.getElementById("cd-seconds").textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  };
  update();
  setInterval(update, 1000);
}

function setupAudioAndCover(musicUrl) {
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("floating-music-btn");
  const musicIcon = document.getElementById("music-icon");
  const coverOverlay = document.getElementById("cover-overlay");
  const openBtn = document.getElementById("btn-open-invitation");

  if (musicUrl) audio.src = musicUrl;

  openBtn.addEventListener("click", () => {
    coverOverlay.classList.add("opacity-0", "pointer-events-none");
    setTimeout(() => coverOverlay.remove(), 700);
    audio.play().catch(() => {});
  });

  musicBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      musicIcon.classList.add("fa-spin");
    } else {
      audio.pause();
      musicIcon.classList.remove("fa-spin");
    }
  });
}

function setupRSVP(storageKey) {
  const localKey = `kawhen_wishes_${storageKey}`;
  const saved = localStorage.getItem(localKey);
  if (saved) currentWishes = JSON.parse(saved);

  renderWishes();

  document.getElementById("rsvp-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const nama = document.getElementById("rsvp-name").value.trim();
    const pesan = document.getElementById("rsvp-message").value.trim();
    const status = document.querySelector('input[name="attendance"]:checked').value;

    if (!nama || !pesan) return;

    const newWish = { nama, status, pesan };
    currentWishes.unshift(newWish);
    localStorage.setItem(localKey, JSON.stringify(currentWishes));

    if (APPS_SCRIPT_URL) {
      fetch(APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({ slug: storageKey, ...newWish })
      }).catch(() => {});
    }

    document.getElementById("rsvp-message").value = "";
    currentPage = 1;
    renderWishes();
  });
}

function renderWishes() {
  const container = document.getElementById("wishes-container");
  const pagination = document.getElementById("wishes-pagination");
  const totalPages = Math.max(1, Math.ceil(currentWishes.length / ITEMS_PER_PAGE));
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const slice = currentWishes.slice(start, start + ITEMS_PER_PAGE);

  container.innerHTML = slice.map(w => `
    <div class="bg-white text-slate-800 rounded-2xl p-4 shadow">
      <div class="flex items-center justify-between mb-1">
        <h4 class="font-bold text-xs text-[#13294b]">${escapeHtml(w.nama)}</h4>
        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${w.status === 'Hadir' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
          ${w.status}
        </span>
      </div>
      <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(w.pesan)}</p>
    </div>
  `).join("");

  pagination.innerHTML = `
    <button onclick="changeWishPage(-1)" ${currentPage <= 1 ? 'disabled' : ''} class="px-3 py-1 rounded-lg bg-white/15 disabled:opacity-40">Prev</button>
    <span class="font-semibold">${currentPage} / ${totalPages}</span>
    <button onclick="changeWishPage(1)" ${currentPage >= totalPages ? 'disabled' : ''} class="px-3 py-1 rounded-lg bg-white/15 disabled:opacity-40">Next</button>
  `;
}

window.changeWishPage = (delta) => {
  const totalPages = Math.max(1, Math.ceil(currentWishes.length / ITEMS_PER_PAGE));
  currentPage = Math.min(totalPages, Math.max(1, currentPage + delta));
  renderWishes();
};

window.copyText = (text, btn) => {
  navigator.clipboard.writeText(text);
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Tersalin';
  setTimeout(() => (btn.innerHTML = original), 2000);
};

window.openLightbox = (src) => {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-modal").classList.remove("hidden");
};

function setImg(id, src) {
  const el = document.getElementById(id);
  if (el && src) el.src = src;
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
