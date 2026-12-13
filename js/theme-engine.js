/**
 * ThemeEngine v3.1 — 100 Desain Undangan Unik
 * - 100 Kombinasi Nyata: 14 Pakem Lukisan (Termasuk Etnis Tionghoa Peranakan & Nusantara) + 10 Kerangka Cover + 5 Struktur Panggung + 5 Bingkai Foto + 5 Efek Buka Cover + 4 Koreografi Animasi
 * - Menyuntikkan CSS dinamis nyata ke DOM sehingga kerangka & animasi benar-benar berubah drastis antar desain
 */
(function (global) {
  "use strict";

  const PAKEM_LIBRARY = [
    {
      id: "jawa-keraton",
      label: "Jawa Keraton Gunungan & Parang",
      cat: "Adat & Nusantara",
      bg: "#261409",
      surface: "#FFFDF7",
      stage: "#F5EAD6",
      text: "#2A180C",
      primary: "#7C4A1E",
      accent: "#D4AF37",
      fonts: { heading: "Cinzel Decorative", script: "Great Vibes", body: "Plus Jakarta Sans" }
    },
    {
      id: "melayu-sambas",
      label: "Melayu Sambas Tenun Pucuk Rebung",
      cat: "Adat & Nusantara",
      bg: "#0B291E",
      surface: "#FAFDFB",
      stage: "#E3F2EB",
      text: "#102A20",
      primary: "#0F5132",
      accent: "#EAB308",
      fonts: { heading: "Cinzel", script: "Alex Brush", body: "Plus Jakarta Sans" }
    },
    {
      id: "tionghoa-peranakan",
      label: "Tionghoa Peranakan Sangjit & Shuangxi (囍)",
      cat: "Adat & Nusantara",
      bg: "#3B060A",
      surface: "#FFFDF7",
      stage: "#FCE7E4",
      text: "#2B090C",
      primary: "#B91C1C",
      accent: "#D97706",
      fonts: { heading: "Cinzel Decorative", script: "Great Vibes", body: "Plus Jakarta Sans" }
    },
    {
      id: "minang-gadang",
      label: "Minang Marawa & Ukiran Rumah Gadang",
      cat: "Adat & Nusantara",
      bg: "#3B0A0A",
      surface: "#FFFDF9",
      stage: "#FBECE6",
      text: "#2B0909",
      primary: "#991B1B",
      accent: "#F59E0B",
      fonts: { heading: "Cinzel Decorative", script: "Great Vibes", body: "Plus Jakarta Sans" }
    },
    {
      id: "bugis-makassar",
      label: "Bugis Makassar Lipa Sabbe & Pinisi",
      cat: "Adat & Nusantara",
      bg: "#2D0C24",
      surface: "#FFF9FC",
      stage: "#F7E4F0",
      text: "#2B0D22",
      primary: "#831843",
      accent: "#FBBF24",
      fonts: { heading: "Playfair Display", script: "Sacramento", body: "Plus Jakarta Sans" }
    },
    {
      id: "bali-pura",
      label: "Bali Ukir Patra & Candi Bentar",
      cat: "Adat & Nusantara",
      bg: "#291808",
      surface: "#FFFDF8",
      stage: "#F7EFE0",
      text: "#2B190A",
      primary: "#9A3412",
      accent: "#D97706",
      fonts: { heading: "Cinzel", script: "Great Vibes", body: "Plus Jakarta Sans" }
    },
    {
      id: "sunda-siger",
      label: "Sunda Siger Mega & Sekar",
      cat: "Adat & Nusantara",
      bg: "#122B24",
      surface: "#F8FCFA",
      stage: "#E4F1EC",
      text: "#122922",
      primary: "#115E59",
      accent: "#CA8A04",
      fonts: { heading: "Cormorant Garamond", script: "Alex Brush", body: "Plus Jakarta Sans" }
    },
    {
      id: "dayak-enggang",
      label: "Dayak Kalimantan Tameng & Enggang",
      cat: "Adat & Nusantara",
      bg: "#1C1410",
      surface: "#FDFBF7",
      stage: "#F2EAE0",
      text: "#241914",
      primary: "#7F1D1D",
      accent: "#D97706",
      fonts: { heading: "Cinzel", script: "Great Vibes", body: "Plus Jakarta Sans" }
    },
    {
      id: "blue-hydrangea",
      label: "Watercolor Blue Hydrangea & Peony",
      cat: "Floral & Watercolor",
      bg: "#0F2547",
      surface: "#F8FBFF",
      stage: "#E6F0FA",
      text: "#13294B",
      primary: "#1E40AF",
      accent: "#60A5FA",
      fonts: { heading: "Cormorant Garamond", script: "Great Vibes", body: "Plus Jakarta Sans" }
    },
    {
      id: "blush-rose",
      label: "Romantic Blush Rose & Cherry Blossom",
      cat: "Floral & Watercolor",
      bg: "#3B1222",
      surface: "#FFF9FB",
      stage: "#FCEBF1",
      text: "#381220",
      primary: "#BE185D",
      accent: "#F472B6",
      fonts: { heading: "Playfair Display", script: "Sacramento", body: "Plus Jakarta Sans" }
    },
    {
      id: "sage-eucalyptus",
      label: "Botanical Sage & Olive Eucalyptus",
      cat: "Botanical & Rustic",
      bg: "#132A1E",
      surface: "#F7FBF8",
      stage: "#E5F0E9",
      text: "#142B1F",
      primary: "#15803D",
      accent: "#84CC16",
      fonts: { heading: "Italiana", script: "Alex Brush", body: "Plus Jakarta Sans" }
    },
    {
      id: "terracotta-boho",
      label: "Rustic Terracotta & Pampas Boho",
      cat: "Botanical & Rustic",
      bg: "#381A10",
      surface: "#FFFBF8",
      stage: "#F7EBE3",
      text: "#36190F",
      primary: "#C2410C",
      accent: "#EA580C",
      fonts: { heading: "Libre Baskerville", script: "Great Vibes", body: "Plus Jakarta Sans" }
    },
    {
      id: "royal-emerald-gold",
      label: "Royal Emerald & Gatsby Gold",
      cat: "Royal & Luxury",
      bg: "#041E17",
      surface: "#092920",
      stage: "#0E3B2E",
      text: "#F8FAFC",
      primary: "#EAB308",
      accent: "#FDE047",
      fonts: { heading: "Cinzel Decorative", script: "Great Vibes", body: "Plus Jakarta Sans" }
    },
    {
      id: "midnight-velvet",
      label: "Midnight Sapphire & Champagne",
      cat: "Modern & Glass",
      bg: "#090D1F",
      surface: "#111836",
      stage: "#19234D",
      text: "#F8FAFC",
      primary: "#38BDF8",
      accent: "#FBBF24",
      fonts: { heading: "Bodoni Moda", script: "Alex Brush", body: "Plus Jakarta Sans" }
    }
  ];

  /* 10 Bentuk Kerangka Cover yang benar-benar beda geometri & struktur */
  const COVER_ARCHETYPES = [
    { id: "kubah-masjid", label: "Kubah Lengkungan Agung", radius: "220px 220px 24px 24px", borderStyle: "double", borderWidth: "5px", layout: "centered-crest" },
    { id: "gunungan-puncak", label: "Gunungan Runcing Keraton", radius: "24px", clipPath: "polygon(50% 0%, 100% 18%, 100% 100%, 0% 100%, 0% 18%)", borderStyle: "solid", borderWidth: "3px", layout: "centered-crest" },
    { id: "kapsul-medalion", label: "Kapsul Oval Mewah", radius: "999px", borderStyle: "solid", borderWidth: "4px", layout: "centered-crest" },
    { id: "split-editorial", label: "Split Majalah Editorial", radius: "18px", borderStyle: "solid", borderWidth: "2px", layout: "split-horizontal" },
    { id: "jendela-ganda", label: "Bingkai Ganda Berundak", radius: "48px 12px 48px 12px", borderStyle: "ridge", borderWidth: "6px", layout: "centered-crest" },
    { id: "oktagon-permata", label: "Oktagon Permata Potong", radius: "12px", clipPath: "polygon(12% 0%, 88% 0%, 100% 12%, 100% 88%, 88% 100%, 12% 100%, 0% 88%, 0% 12%)", borderStyle: "solid", borderWidth: "3px", layout: "centered-crest" },
    { id: "polaroid-klasik", label: "Kartu Polaroid Nostalgia", radius: "14px", borderStyle: "solid", borderWidth: "2px", layout: "polaroid-bottom" },
    { id: "gerbang-bali", label: "Gerbang Candi Simetris", radius: "80px 80px 8px 8px", borderStyle: "groove", borderWidth: "6px", layout: "centered-crest" },
    { id: "kaca-melayang", label: "Glassmorphism Transparan", radius: "32px", borderStyle: "solid", borderWidth: "1.5px", layout: "glass-floating" },
    { id: "minimal-garis", label: "Bingkai Garis Tipis Modern", radius: "4px", borderStyle: "solid", borderWidth: "1px", layout: "minimal-top" }
  ];

  /* 5 Bentuk Bingkai Foto Mempelai */
  const FRAME_SHAPES = [
    { id: "arch-dome", label: "Kubah Melengkung", radius: "140px 140px 16px 16px", clipPath: "none" },
    { id: "circle-halo", label: "Lingkaran Penuh", radius: "50%", clipPath: "none" },
    { id: "diamond-crest", label: "Belah Ketupat", radius: "18px", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" },
    { id: "leaf-petal", label: "Kelopak Daun Asimetris", radius: "70px 12px 70px 12px", clipPath: "none" },
    { id: "hexagon-royal", label: "Heksagon Kerajaan", radius: "12px", clipPath: "polygon(25% 4%, 75% 4%, 98% 50%, 75% 96%, 25% 96%, 2% 50%)" }
  ];

  /* 5 Struktur Panggung Halaman Dalam */
  const STAGE_STRUCTURES = [
    { id: "classic-scroll", label: "Gulir Panggung Klasik", cardRadius: "24px", memLayout: "side-by-side", headerAlign: "center" },
    { id: "magazine-grid", label: "Tata Letak Majalah Asimetris", cardRadius: "8px", memLayout: "stacked-wide", headerAlign: "left" },
    { id: "floating-island", label: "Kartu Pulau Melayang", cardRadius: "34px", memLayout: "side-by-side", headerAlign: "center" },
    { id: "royal-frame", label: "Bingkai Ganda Keraton", cardRadius: "16px", memLayout: "side-by-side", headerAlign: "center" },
    { id: "clean-nordic", label: "Minimalis Garis Tegas", cardRadius: "12px", memLayout: "stacked-wide", headerAlign: "center" }
  ];

  /* 5 Animasi Efek Buka Sampul */
  const COVER_EXITS = [
    { id: "curtain-up", label: "Tirai Mengangkat ke Atas", transform: "translateY(-105%)", scale: "1" },
    { id: "zoom-bloom", label: "Mekar Zoom Sinematik", transform: "scale(1.22)", scale: "1.22" },
    { id: "book-flip", label: "Lembaran Buku Terbuka", transform: "perspective(1200px) rotateY(-95deg)", scale: "1" },
    { id: "slide-left", label: "Geser Samping Halus", transform: "translateX(-105%)", scale: "1" },
    { id: "curtain-drop", label: "Tirai Turun Elegan", transform: "translateY(105%)", scale: "1" }
  ];

  /* 4 Koreografi Animasi Masuk & Ornamen Hidup */
  const CHOREOGRAPHY_PROFILES = [
    { id: "gentle-sway", label: "Ayunan Angin Lembut", animName: "ornSwayGentle", duration: "6s", revealY: "28px" },
    { id: "royal-pulse", label: "Kilau Emas Berdenyut", animName: "ornRoyalPulse", duration: "4.5s", revealY: "18px" },
    { id: "petal-float", label: "Kelopak Melayang Hidup", animName: "ornPetalFloat", duration: "5.2s", revealY: "36px" },
    { id: "pendulum-grace", label: "Bandul Anggun Berirama", animName: "ornPendulumGrace", duration: "7s", revealY: "22px" }
  ];

  /* Bangun 100 Blueprint Unik (100 Kombinasi Berbeda!) */
  const THEME_BLUEPRINTS_100 = Array.from({ length: 100 }, (_, i) => {
    const idx = i + 1;
    const pakem = PAKEM_LIBRARY[i % PAKEM_LIBRARY.length];
    const coverArch = COVER_ARCHETYPES[i % COVER_ARCHETYPES.length];
    const frameShape = FRAME_SHAPES[Math.floor(i / 2) % FRAME_SHAPES.length];
    const stageStruct = STAGE_STRUCTURES[Math.floor(i / 3) % STAGE_STRUCTURES.length];
    const coverExit = COVER_EXITS[Math.floor(i / 5) % COVER_EXITS.length];
    const choreography = CHOREOGRAPHY_PROFILES[Math.floor(i / 7) % CHOREOGRAPHY_PROFILES.length];

    return {
      index: idx,
      pakem,
      coverArch,
      coverType: coverArch.id,
      frameShape: frameShape.id,
      frameSpec: frameShape,
      stageStructure: stageStruct.id,
      stageSpec: stageStruct,
      coverExit: coverExit.id,
      exitSpec: coverExit,
      choreography
    };
  });

  function encodeCustomConfig(obj) {
    if (!obj || typeof obj !== "object") return "";
    try {
      const json = JSON.stringify(obj);
      const bytes = new TextEncoder().encode(json);
      let bin = "";
      bytes.forEach((b) => (bin += String.fromCharCode(b)));
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch (e) {
      return "";
    }
  }

  function decodeCustomConfig(str) {
    if (!str || typeof str !== "string") return null;
    try {
      let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  /* Pelukis Ornamen SVG Berlapis (Nusantara, Tionghoa Peranakan & Watercolor — 100 Variasi Sudut & Motif) */
  function paintLivingOrnamentURI(pakemId, layer = "mid-blooms", seed = 1) {
    const pakem = PAKEM_LIBRARY.find((p) => p.id === pakemId) || PAKEM_LIBRARY[0];
    const pCol = pakem.primary;
    const aCol = pakem.accent;
    const rotOffset = ((seed * 17) % 36) - 18;
    const scaleFactor = 0.92 + ((seed % 5) * 0.04);

    let motifSvg = "";
    if (pakem.id === "tionghoa-peranakan") {
      // Kipas Lipat Peranakan, Awan Keberuntungan Ruyi, Lampion & Medali Shuangxi (囍)
      motifSvg = `
        <path d="M12,12 L138,12 A126,126 0 0,1 12,138 Z" fill="${pCol}" fill-opacity="0.24" stroke="${aCol}" stroke-width="2.5"/>
        <path d="M12,12 L106,12 A94,94 0 0,1 12,106 Z" fill="none" stroke="${aCol}" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="12" y1="12" x2="122" y2="54" stroke="${aCol}" stroke-width="1.4" stroke-opacity="0.75"/>
        <line x1="12" y1="12" x2="94" y2="94" stroke="${aCol}" stroke-width="1.4" stroke-opacity="0.75"/>
        <line x1="12" y1="12" x2="54" y2="122" stroke="${aCol}" stroke-width="1.4" stroke-opacity="0.75"/>
        <circle cx="52" cy="52" r="22" fill="${pCol}" fill-opacity="0.88" stroke="${aCol}" stroke-width="2.5"/>
        <text x="52" y="60" text-anchor="middle" font-size="22" font-weight="bold" fill="#FDE047" font-family="serif">囍</text>
        <path d="M98,28 Q112,16 124,28 T148,26" fill="none" stroke="${aCol}" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="28" cy="112" rx="11" ry="15" fill="${pCol}" stroke="${aCol}" stroke-width="2"/>
        <line x1="28" y1="127" x2="28" y2="144" stroke="${aCol}" stroke-width="2"/>
      `;
    } else if (pakem.id === "jawa-keraton" || pakem.id === "sunda-siger") {
      // Gunungan & Ukiran Lung-lungan Emas
      motifSvg = `
        <path d="M10,180 C10,95 55,35 125,12 C110,75 88,132 10,180 Z" fill="${pCol}" fill-opacity="0.24" stroke="${aCol}" stroke-width="2.5"/>
        <path d="M18,165 C25,105 60,58 108,35 C92,88 70,130 18,165 Z" fill="none" stroke="${aCol}" stroke-width="1.8" stroke-dasharray="5 3"/>
        <circle cx="52" cy="68" r="14" fill="${aCol}" fill-opacity="0.35" stroke="${pCol}" stroke-width="2"/>
        <circle cx="84" cy="40" r="9" fill="${pCol}" fill-opacity="0.45"/>
        <path d="M25,120 Q55,105 70,130 T115,110" fill="none" stroke="${aCol}" stroke-width="2.2"/>
      `;
    } else if (pakem.id === "melayu-sambas" || pakem.id === "minang-gadang" || pakem.id === "bugis-makassar") {
      // Pucuk Rebung Segitiga Songket & Bunga Cengkeh
      motifSvg = `
        <polygon points="8,175 8,45 128,8" fill="${pCol}" fill-opacity="0.22" stroke="${aCol}" stroke-width="2.5"/>
        <polygon points="16,148 16,64 98,22" fill="none" stroke="${aCol}" stroke-width="1.8"/>
        <polygon points="36,36 46,16 56,36 46,56" fill="${aCol}" fill-opacity="0.75"/>
        <polygon points="72,24 80,10 88,24 80,38" fill="${pCol}" fill-opacity="0.75"/>
        <circle cx="34" cy="92" r="12" fill="${aCol}" fill-opacity="0.55" stroke="${pCol}" stroke-width="2"/>
      `;
    } else if (pakem.id === "bali-pura" || pakem.id === "dayak-enggang") {
      // Patra Ukir Candi & Perisai Tameng
      motifSvg = `
        <path d="M8,175 L8,24 L156,8 L120,48 L48,48 L48,132 Z" fill="${pCol}" fill-opacity="0.28" stroke="${aCol}" stroke-width="2.5"/>
        <path d="M22,140 C22,78 58,34 128,24" fill="none" stroke="${aCol}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="36" cy="36" r="16" fill="${aCol}" fill-opacity="0.45" stroke="${pCol}" stroke-width="2.5"/>
        <circle cx="36" cy="36" r="6" fill="${pCol}"/>
      `;
    } else {
      // Lukisan Bunga Cat Air (Watercolor Hydrangea / Rose / Botanical)
      const petalOpacity = layer === "back-leaves" ? "0.28" : "0.52";
      motifSvg = `
        <g opacity="${petalOpacity}">
          <ellipse cx="48" cy="48" rx="34" ry="18" transform="rotate(-35 48 48)" fill="${pCol}"/>
          <ellipse cx="48" cy="48" rx="34" ry="18" transform="rotate(35 48 48)" fill="${aCol}"/>
          <ellipse cx="48" cy="48" rx="30" ry="16" transform="rotate(90 48 48)" fill="${pCol}"/>
          <circle cx="48" cy="48" r="10" fill="#FDE047"/>
        </g>
        <g opacity="0.45">
          <ellipse cx="102" cy="28" rx="22" ry="12" transform="rotate(-20 102 28)" fill="${aCol}"/>
          <ellipse cx="102" cy="28" rx="22" ry="12" transform="rotate(55 102 28)" fill="${pCol}"/>
          <circle cx="102" cy="28" r="6" fill="#FEF08A"/>
        </g>
        <g opacity="0.42">
          <ellipse cx="28" cy="108" rx="24" ry="12" transform="rotate(25 28 108)" fill="${aCol}"/>
          <ellipse cx="28" cy="108" rx="24" ry="12" transform="rotate(-55 28 108)" fill="${pCol}"/>
          <circle cx="28" cy="108" r="6" fill="#FEF08A"/>
        </g>
        <path d="M12,155 Q42,95 135,14" fill="none" stroke="${pCol}" stroke-opacity="0.4" stroke-width="2" stroke-dasharray="4 4"/>
      `;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
      <g transform="translate(100 100) rotate(${rotOffset}) scale(${scaleFactor}) translate(-100 -100)">
        ${motifSvg}
      </g>
    </svg>`;

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function getThemeById(templateId, customOverride = null) {
    let idx = 1;
    if (typeof templateId === "number") {
      idx = templateId;
    } else if (typeof templateId === "string") {
      const m = templateId.match(/(\d+)/);
      if (m) idx = parseInt(m[1], 10);
    }
    if (!Number.isFinite(idx) || idx < 1) idx = 1;
    if (idx > 100) idx = ((idx - 1) % 100) + 1;

    const bp = THEME_BLUEPRINTS_100[idx - 1];
    let pakem = { ...bp.pakem };
    let coverArch = { ...bp.coverArch };
    let frameSpec = { ...bp.frameSpec };
    let stageSpec = { ...bp.stageSpec };
    let exitSpec = { ...bp.exitSpec };
    let choreography = { ...bp.choreography };

    let colors = {
      bg: pakem.bg,
      surface: pakem.surface,
      stage: pakem.stage,
      text: pakem.text,
      primary: pakem.primary,
      accent: pakem.accent
    };

    if (customOverride && typeof customOverride === "object") {
      if (customOverride.pakem_id) {
        const foundP = PAKEM_LIBRARY.find((x) => x.id === customOverride.pakem_id);
        if (foundP) {
          pakem = { ...foundP };
          colors = {
            bg: foundP.bg,
            surface: foundP.surface,
            stage: foundP.stage,
            text: foundP.text,
            primary: foundP.primary,
            accent: foundP.accent
          };
        }
      }
      if (customOverride.bg) colors.bg = customOverride.bg;
      if (customOverride.surface) colors.surface = customOverride.surface;
      if (customOverride.text) colors.text = customOverride.text;
      if (customOverride.primary) colors.primary = customOverride.primary;
      if (customOverride.accent) colors.accent = customOverride.accent;

      if (customOverride.cover_type) {
        const foundC = COVER_ARCHETYPES.find((x) => x.id === customOverride.cover_type);
        if (foundC) coverArch = { ...foundC };
      }
      if (customOverride.frame_shape) {
        const foundF = FRAME_SHAPES.find((x) => x.id === customOverride.frame_shape);
        if (foundF) frameSpec = { ...foundF };
      }
      if (customOverride.cover_exit) {
        const foundE = COVER_EXITS.find((x) => x.id === customOverride.cover_exit);
        if (foundE) exitSpec = { ...foundE };
      }
      if (customOverride.choreography_id) {
        const foundCh = CHOREOGRAPHY_PROFILES.find((x) => x.id === customOverride.choreography_id);
        if (foundCh) choreography = { ...foundCh };
      }
    }

    const padded = String(idx).padStart(3, "0");
    return {
      id: `design-${padded}`,
      index: idx,
      name: `Desain #${padded} — ${pakem.label}`,
      dnaSummary: `Kerangka: ${coverArch.label} • Bingkai: ${frameSpec.label} • Buka Cover: ${exitSpec.label} • Gerak: ${choreography.label}`,
      pakem,
      colors,
      fonts: pakem.fonts,
      coverType: coverArch.id,
      coverArch,
      frameShape: frameSpec.id,
      frameSpec,
      stageStructure: stageSpec.id,
      stageSpec,
      coverExit: exitSpec.id,
      exitSpec,
      choreography,
      ornaments: {
        back: paintLivingOrnamentURI(pakem.id, "back-leaves", idx),
        mid: paintLivingOrnamentURI(pakem.id, "mid-blooms", idx)
      }
    };
  }

  /* Menyuntikkan CSS Kerangka & Animasi Nyata ke Halaman Undangan */
  function injectThemeStyles(theme) {
    const styleId = "dynamic-theme-architecture";
    let styleEl = document.getElementById(styleId);
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }

    const c = theme.colors;
    const ca = theme.coverArch;
    const fs = theme.frameSpec;
    const ss = theme.stageSpec;
    const ex = theme.exitSpec;
    const ch = theme.choreography;

    const isGlass = ca.layout === "glass-floating";
    const isSplit = ca.layout === "split-horizontal";
    const isPolaroid = ca.layout === "polaroid-bottom";

    styleEl.textContent = `
      :root {
        --bg: ${c.bg};
        --surface: ${c.surface};
        --stage: ${c.stage};
        --text: ${c.text};
        --primary: ${c.primary};
        --accent: ${c.accent};
        --font-heading: '${theme.fonts.heading}', Georgia, serif;
        --font-script: '${theme.fonts.script}', cursive;
        --font-body: '${theme.fonts.body}', sans-serif;
      }

      @keyframes ornSwayGentle {
        0%, 100% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(4deg) scale(1.04); }
      }
      @keyframes ornRoyalPulse {
        0%, 100% { transform: scale(1); filter: drop-shadow(0 0 2px ${c.accent}); }
        50% { transform: scale(1.07); filter: drop-shadow(0 0 10px ${c.accent}); }
      }
      @keyframes ornPetalFloat {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-9px) rotate(-3deg); }
      }
      @keyframes ornPendulumGrace {
        0%, 100% { transform: rotate(-3deg); }
        50% { transform: rotate(3deg); }
      }

      /* Kerangka Fisik Cover Utama (Berubah Total Per Desain!) */
      .cover-card {
        background: ${isGlass ? "rgba(255,255,255,0.16)" : c.surface} !important;
        backdrop-filter: ${isGlass ? "blur(18px)" : "none"} !important;
        color: ${isGlass ? "#ffffff" : c.text} !important;
        border-radius: ${ca.radius} !important;
        clip-path: ${ca.clipPath || "none"} !important;
        border: ${ca.borderWidth} ${ca.borderStyle} ${c.accent} !important;
        padding: ${isPolaroid ? "22px 22px 44px" : "36px 26px"} !important;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.45), inset 0 0 0 2px rgba(255,255,255,0.25) !important;
        ${isSplit ? "display: grid !important; grid-template-columns: 1fr; text-align: left !important;" : ""}
      }

      /* Animasi Efek Buka Sampul */
      #cover-screen {
        transition: transform 0.95s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s ease !important;
      }
      #cover-screen.opened {
        transform: ${ex.transform} !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }

      /* Bentuk Bingkai Foto Mempelai & Sampul */
      .cover-photo,
      .person-photo {
        border-radius: ${fs.radius} !important;
        clip-path: ${fs.clipPath || "none"} !important;
        border: 4px solid ${c.accent} !important;
        box-shadow: 0 12px 28px rgba(0,0,0,0.22) !important;
      }

      /* Struktur Kartu Panggung Halaman Dalam */
      .section-card {
        background: ${c.surface} !important;
        color: ${c.text} !important;
        border-radius: ${ss.cardRadius} !important;
        border: ${ss.id === "royal-frame" ? `3px double ${c.accent}` : `1px solid ${c.accent}55`} !important;
        text-align: ${ss.headerAlign} !important;
      }

      .couple-grid {
        grid-template-columns: ${ss.memLayout === "stacked-wide" ? "1fr" : "repeat(auto-fit, minmax(240px, 1fr))"} !important;
      }

      /* Animasi Ornamen Lukisan Hidup */
      .living-ornament {
        animation: ${ch.animName} ${ch.duration} ease-in-out infinite !important;
      }

      /* Animasi Reveal Seksi */
      .reveal-block {
        opacity: 0;
        transform: translateY(${ch.revealY});
        transition: opacity 0.75s ease, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .reveal-block.is-visible {
        opacity: 1;
        transform: translateY(0);
      }
    `;
  }

  global.ThemeEngine = {
    PAKEM_LIBRARY,
    COVER_ARCHETYPES: COVER_ARCHETYPES.map((x) => x.id),
    COVER_ARCHETYPE_OBJECTS: COVER_ARCHETYPES,
    FRAME_SHAPES: FRAME_SHAPES.map((x) => x.id),
    FRAME_SHAPE_OBJECTS: FRAME_SHAPES,
    STAGE_STRUCTURES: STAGE_STRUCTURES.map((x) => x.id),
    COVER_EXITS: COVER_EXITS.map((x) => x.id),
    CHOREOGRAPHY_PROFILES,
    THEME_BLUEPRINTS_100,
    encodeCustomConfig,
    decodeCustomConfig,
    paintLivingOrnamentURI,
    getThemeById,
    injectThemeStyles
  };
})(window);
