/**
 * KAWHEN.MY.ID — UNIFIED THEME & PROCEDURAL PAINTING ENGINE v6.0
 * Menyatukan:
 * 1. 100 Tema Unik (design-001 s.d. design-100) dengan 100 Rangka & 100 Transisi Berbeda
 * 2. Mesin Lukis Ornamen Berlapis (Multi-Layer Alive Botanical & Nusantara Motifs)
 * 3. Fallback Otomatis ke Aset PNG/BG Hasil Ekspor Studio Lukis (assets/png & assets/bg)
 * 4. Dukungan Custom Parameter Pelanggan (?custom=... atau JSON custom_theme)
 */
(function (global) {
  "use strict";

  const ASSET_CONFIG = {
    bgFolder: "assets/bg",
    pngFolder: "assets/png"
  };

  /* =========================================================================
     1. 20 PAKEM BUDAYA, ALAM & MODERN (SINKRON DENGAN STUDIO LUKIS)
     ========================================================================= */
  const PAKEM_LIBRARY = [
    {
      id: "melayu",
      label: "Melayu (Sambas & Riau)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-pucuk",
      bg: "#3B0A14",
      surface: "#FFFDF7",
      primary: "#7F1D1D",
      accent: "#D4AF37",
      text: "#2A0A10",
      stage: "#d4b499",
      petals: ["#FDE68A", "#F59E0B", "#FFFBEB", "#D97706"],
      leaves: ["#14532D", "#166534", "#991B1B"],
      fonts: { script: "Alex Brush", heading: "Cinzel Decorative", body: "Plus Jakarta Sans" },
      actor: "bird"
    },
    {
      id: "jawa",
      label: "Jawa Keraton (Sogan & Batik)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-kawung",
      bg: "#26150B",
      surface: "#FBF6EE",
      primary: "#5C3018",
      accent: "#C59B5F",
      text: "#2B170C",
      stage: "#c8b39e",
      petals: ["#FFFDF7", "#F3E5AB", "#E5C98B", "#FFFFFF"],
      leaves: ["#4B6338", "#65804E", "#7C5832"],
      fonts: { script: "Great Vibes", heading: "Playfair Display", body: "Lora" },
      actor: "bird"
    },
    {
      id: "dayak",
      label: "Dayak (Kalimantan)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-engkang",
      bg: "#1A120E",
      surface: "#FCF8F2",
      primary: "#991B1B",
      accent: "#EAB308",
      text: "#1F140E",
      stage: "#cbb59d",
      petals: ["#DC2626", "#FACC15", "#FFFBEB", "#B91C1C"],
      leaves: ["#1E293B", "#15803D", "#CA8A04"],
      fonts: { script: "Cinzel Decorative", heading: "Cinzel", body: "Plus Jakarta Sans" },
      actor: "bird"
    },
    {
      id: "minang",
      label: "Minangkabau (Songket Pandai Sikek)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-pucuk",
      bg: "#380808",
      surface: "#FFFDF6",
      primary: "#991B1B",
      accent: "#F59E0B",
      text: "#290707",
      stage: "#cfa5a5",
      petals: ["#FDE047", "#F59E0B", "#FEF3C7", "#DC2626"],
      leaves: ["#1F2937", "#78350F", "#B45309"],
      fonts: { script: "Alex Brush", heading: "Playfair Display", body: "Lora" },
      actor: "bird"
    },
    {
      id: "bali",
      label: "Bali (Prada & Patra Punggel)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-patra",
      bg: "#231709",
      surface: "#FFFDF8",
      primary: "#78350F",
      accent: "#EAB308",
      text: "#241608",
      stage: "#d6c3a5",
      petals: ["#FEF9C3", "#FDE047", "#FFFFFF", "#F59E0B"],
      leaves: ["#365314", "#4D7C0F", "#854D0E"],
      fonts: { script: "Cinzel Decorative", heading: "Cormorant Garamond", body: "Lora" },
      actor: "bird"
    },
    {
      id: "sunda",
      label: "Sunda (Mega Mendung & Hijau Zamrud)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-mega",
      bg: "#102E22",
      surface: "#F6FBF8",
      primary: "#1E563E",
      accent: "#C9A24B",
      text: "#0F261B",
      stage: "#a8c4b6",
      petals: ["#FFFFFF", "#FEF3C7", "#D1FAE5", "#E5C98B"],
      leaves: ["#166534", "#228B22", "#4D7C0F"],
      fonts: { script: "Great Vibes", heading: "Libre Baskerville", body: "Lora" },
      actor: "butterfly"
    },
    {
      id: "bugis",
      label: "Bugis-Makassar (Sutera Sengkang)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-pucuk",
      bg: "#2D0B1E",
      surface: "#FFF9FC",
      primary: "#831843",
      accent: "#F59E0B",
      text: "#290A1B",
      stage: "#cfa6bc",
      petals: ["#FBCFE8", "#FDE047", "#FFF1F2", "#F472B6"],
      leaves: ["#065F46", "#047857", "#B45309"],
      fonts: { script: "Alex Brush", heading: "Cinzel", body: "Plus Jakarta Sans" },
      actor: "bird"
    },
    {
      id: "toraja",
      label: "Toraja (Pa'ssura Ne' Limbongan)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-toraja",
      bg: "#1C1411",
      surface: "#FAF6F2",
      primary: "#7F1D1D",
      accent: "#D97706",
      text: "#1C1411",
      stage: "#c7b8ae",
      petals: ["#DC2626", "#F59E0B", "#FFFBEB", "#991B1B"],
      leaves: ["#292524", "#57534E", "#B45309"],
      fonts: { script: "Cinzel", heading: "Cinzel Decorative", body: "Plus Jakarta Sans" },
      actor: "bird"
    },
    {
      id: "batak",
      label: "Batak (Gorga & Ulos Ragidup)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-gorga",
      bg: "#1F0909",
      surface: "#FCF8F7",
      primary: "#881337",
      accent: "#EAB308",
      text: "#210A0A",
      stage: "#c9a6a6",
      petals: ["#E11D48", "#FACC15", "#FFF1F2", "#9F1239"],
      leaves: ["#1E293B", "#475569", "#CA8A04"],
      fonts: { script: "Cinzel Decorative", heading: "Playfair Display", body: "Plus Jakarta Sans" },
      actor: "bird"
    },
    {
      id: "betawi",
      label: "Betawi (Gigi Balang & Ondel Floral)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-pucuk",
      bg: "#3B1708",
      surface: "#FFFDF5",
      primary: "#B45309",
      accent: "#15803D",
      text: "#2B1106",
      stage: "#d9bfa3",
      petals: ["#FACC15", "#FB923C", "#FEF08A", "#F97316"],
      leaves: ["#15803D", "#16A34A", "#854D0E"],
      fonts: { script: "Great Vibes", heading: "Playfair Display", body: "Plus Jakarta Sans" },
      actor: "butterfly"
    },
    {
      id: "aceh",
      label: "Aceh (Pinto Aceh & Awan Meucanek)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-patra",
      bg: "#092118",
      surface: "#F7FBF9",
      primary: "#065F46",
      accent: "#D4AF37",
      text: "#092118",
      stage: "#9ebfb3",
      petals: ["#FDE68A", "#D4AF37", "#ECFDF5", "#F59E0B"],
      leaves: ["#064E3B", "#047857", "#92400E"],
      fonts: { script: "Alex Brush", heading: "Cinzel", body: "Lora" },
      actor: "bird"
    },
    {
      id: "papua",
      label: "Papua (Asmat & Cenderawasih)",
      cat: "Adat & Nusantara",
      motifType: "nusantara-engkang",
      bg: "#24160C",
      surface: "#FDF9F3",
      primary: "#9A3412",
      accent: "#F59E0B",
      text: "#24160C",
      stage: "#d1b79f",
      petals: ["#F59E0B", "#EA580C", "#FEF3C7", "#B45309"],
      leaves: ["#365314", "#4D7C0F", "#78350F"],
      fonts: { script: "Cinzel Decorative", heading: "Cormorant Garamond", body: "Plus Jakarta Sans" },
      actor: "bird"
    },
    {
      id: "watercolor-navy",
      label: "Navy Blue Watercolor Floral",
      cat: "Floral & Watercolor",
      motifType: "floral-cluster",
      bg: "#152C4E",
      surface: "#F7F5F0",
      primary: "#1E3A6E",
      accent: "#6C92C4",
      text: "#182842",
      stage: "#adc2d4",
      petals: ["#2B5288", "#5B84B8", "#9EC0E6", "#183259"],
      leaves: ["#4B6E8C", "#6E91AD", "#2D4B66"],
      fonts: { script: "Great Vibes", heading: "Cormorant Garamond", body: "Plus Jakarta Sans" },
      actor: "butterfly"
    },
    {
      id: "rose-blush",
      label: "Watercolor Rose Blush",
      cat: "Floral & Watercolor",
      motifType: "floral-cluster",
      bg: "#5A1829",
      surface: "#FFFDFD",
      primary: "#881E38",
      accent: "#D98A96",
      text: "#2D141B",
      stage: "#c9a6ad",
      petals: ["#F7C6CF", "#E89AA8", "#FADDE2", "#D47A8B"],
      leaves: ["#7A9B83", "#5F8068", "#96B59E"],
      fonts: { script: "Great Vibes", heading: "Cormorant Garamond", body: "Plus Jakarta Sans" },
      actor: "butterfly"
    },
    {
      id: "eucalyptus-sage",
      label: "Eucalyptus & White Peony",
      cat: "Botanical & Rustic",
      motifType: "floral-arch",
      bg: "#18291E",
      surface: "#F7FAF7",
      primary: "#2B4C3B",
      accent: "#C9A961",
      text: "#1E2A22",
      stage: "#b3c2ba",
      petals: ["#FFFFFF", "#F4F7F4", "#E6EDE7", "#DCE6DD"],
      leaves: ["#698B74", "#86A690", "#51705B"],
      fonts: { script: "Sacramento", heading: "Libre Baskerville", body: "Nunito Sans" },
      actor: "butterfly"
    },
    {
      id: "terracotta-boho",
      label: "Terracotta Pampas & Sunset",
      cat: "Botanical & Rustic",
      motifType: "floral-cluster",
      bg: "#6E2C1B",
      surface: "#FFF9F5",
      primary: "#A8442A",
      accent: "#E08E79",
      text: "#38160E",
      stage: "#d1afa4",
      petals: ["#F5D0C5", "#E08E79", "#FFF1EB", "#C96A50"],
      leaves: ["#8C6D53", "#A88B70", "#6E523B"],
      fonts: { script: "Sacramento", heading: "Playfair Display", body: "Nunito Sans" },
      actor: "butterfly"
    },
    {
      id: "royal-midnight",
      label: "Royal Midnight & Gold Leaf",
      cat: "Royal & Luxury",
      motifType: "luxury-frame",
      bg: "#0E1726",
      surface: "#131F33",
      primary: "#D4AF37",
      accent: "#F3E5AB",
      text: "#F8FAFC",
      stage: "#9aa8be",
      petals: ["#D4AF37", "#F3E5AB", "#B48E24", "#FFFBEB"],
      leaves: ["#334155", "#475569", "#927018"],
      fonts: { script: "Cinzel Decorative", heading: "Cinzel", body: "Montserrat" },
      actor: "none"
    },
    {
      id: "emerald-velvet",
      label: "Emerald Velvet & Champagne",
      cat: "Royal & Luxury",
      motifType: "luxury-frame",
      bg: "#08291E",
      surface: "#0E382A",
      primary: "#D4AF37",
      accent: "#A3D9C5",
      text: "#F4FBF8",
      stage: "#9ebfb3",
      petals: ["#D4AF37", "#A3D9C5", "#FDE68A", "#6EE7B7"],
      leaves: ["#065F46", "#047857", "#B48E24"],
      fonts: { script: "Cinzel", heading: "Cormorant Garamond", body: "Plus Jakarta Sans" },
      actor: "none"
    },
    {
      id: "editorial-swiss",
      label: "Editorial Ivory & Monochrome",
      cat: "Editorial & Minimal",
      motifType: "minimal-hairline",
      bg: "#18181B",
      surface: "#FFFFFF",
      primary: "#18181B",
      accent: "#A1A1AA",
      text: "#18181B",
      stage: "#c4c4c4",
      petals: ["#E4E4E7", "#D4D4D8", "#F4F4F5", "#A1A1AA"],
      leaves: ["#52525B", "#71717A", "#3F3F46"],
      fonts: { script: "Bodoni Moda", heading: "Bodoni Moda", body: "Inter" },
      actor: "none"
    },
    {
      id: "modern-glass",
      label: "Modern Frosted Aurora Glass",
      cat: "Modern & Glass",
      motifType: "minimal-hairline",
      bg: "#123C42",
      surface: "#F4FAFB",
      primary: "#1E6670",
      accent: "#6DB8C2",
      text: "#0E2D32",
      stage: "#9ec2c7",
      petals: ["#A5F3FC", "#67E8F9", "#ECFEFF", "#22D3EE"],
      leaves: ["#155E75", "#0E7490", "#164E63"],
      fonts: { script: "Italiana", heading: "Space Grotesk", body: "Plus Jakarta Sans" },
      actor: "none"
    }
  ];

  /* =========================================================================
     2. 100 KARAKTER RANGKA (SKELETON) & 100 KOREOGRAFI TRANSISI UNIK
     ========================================================================= */
  const COVER_ARCHETYPES = [
    "arch-dome", "oval-halo", "double-ukir", "editorial-split", "leaf-asymmetric",
    "glass-card", "octagon-crest", "polaroid-tilt", "ring-constellation", "envelope-wax"
  ];

  const STAGE_STRUCTURES = [
    "wave-classic", "arch-sanctuary", "editorial-grid", "split-duo-portrait",
    "poster-cinema", "floating-cards", "ribbon-timeline", "monogram-crest",
    "botanical-wrap", "gallery-showcase"
  ];

  const WAVE_PROFILES = [
    "wave-smooth", "wave-double", "wave-arch", "wave-tilt", "wave-scallop"
  ];

  const FRAME_SHAPES = [
    "oval-portrait", "arch-dome", "circle-halo", "double-heritage", "sharp-editorial",
    "organic-petal", "octagon-cut", "pill-capsule", "offset-shadow", "shield-crest"
  ];

  const GALLERY_LAYOUTS = [
    "featured-top-grid", "masonry-stagger", "editorial-strip", "carousel-spotlight", "polaroid-collage"
  ];

  const SECTION_FLOWS = [
    ["hero", "quote", "couple", "countdown", "events", "livestream", "gift", "gallery", "story", "turut", "rsvp"],
    ["hero", "couple", "quote", "events", "countdown", "gallery", "livestream", "story", "gift", "turut", "rsvp"],
    ["hero", "countdown", "couple", "events", "livestream", "quote", "story", "gallery", "gift", "rsvp"],
    ["hero", "quote", "story", "couple", "gallery", "countdown", "events", "livestream", "gift", "turut", "rsvp"],
    ["hero", "couple", "gallery", "countdown", "events", "quote", "livestream", "gift", "story", "rsvp"]
  ];

  /* 10 Tipe Keluar Cover x 10 Koreografi Masuk Elemen = 100 Profil Transisi Unik */
  const COVER_EXITS = [
    "iris-bloom", "theater-curtain", "book-flip", "slide-left", "split-horizon",
    "shrink-blur", "rotate-zoom", "slide-up", "zoom-blur", "curtain-drop"
  ];

  const CHOREOGRAPHY_PROFILES = [
    { id: "bloom-cascade",    seq: ["in-zoom-in", "in-up", "in-blur", "in-zoom-out"],                   ease: "cubic-bezier(0.22, 1, 0.36, 1)",   dur: "0.95s" },
    { id: "silk-glide",       seq: ["in-left", "in-right", "in-up", "in-down"],                         ease: "cubic-bezier(0.16, 1, 0.3, 1)",    dur: "1.05s" },
    { id: "royal-unfold",     seq: ["in-flip-x", "in-zoom-in", "in-flip-y", "in-up"],                   ease: "cubic-bezier(0.25, 1, 0.5, 1)",    dur: "1.0s"  },
    { id: "petal-drift",      seq: ["in-rotate-left", "in-rotate-right", "in-blur", "in-up"],           ease: "cubic-bezier(0.22, 1, 0.36, 1)",   dur: "1.1s"  },
    { id: "editorial-snap",   seq: ["in-up", "in-skew", "in-left", "in-right"],                         ease: "cubic-bezier(0.19, 1, 0.22, 1)",   dur: "0.82s" },
    { id: "cinema-focus",     seq: ["in-zoom-out", "in-blur", "in-zoom-in", "in-down"],                 ease: "cubic-bezier(0.33, 1, 0.68, 1)",   dur: "1.08s" },
    { id: "pendulum-sway",    seq: ["in-rotate-right", "in-left", "in-rotate-left", "in-right"],        ease: "cubic-bezier(0.34, 1.36, 0.64, 1)",dur: "0.98s" },
    { id: "curtain-rise",     seq: ["in-down", "in-up", "in-zoom-in", "in-flip-x"],                     ease: "cubic-bezier(0.22, 1, 0.36, 1)",   dur: "0.92s" },
    { id: "origami-fold",     seq: ["in-flip-y", "in-skew", "in-flip-x", "in-zoom-in"],                 ease: "cubic-bezier(0.2, 0.9, 0.3, 1)",   dur: "1.02s" },
    { id: "ethereal-mist",    seq: ["in-blur", "in-zoom-in", "in-rotate-left", "in-up"],                ease: "cubic-bezier(0.16, 1, 0.3, 1)",    dur: "1.15s" }
  ];

  const PARTICLE_MODES = ["petals", "sparkles", "bokeh", "diamonds", "none"];

  /* Precompute 100 Komposisi Unik sehingga (Rangka, Transisi) tidak pernah kembar */
  const THEME_BLUEPRINTS_100 = (() => {
    const list = [];
    for (let i = 0; i < 100; i++) {
      // Gunakan permutasi koprima agar pasangan (skeletonIdx, transitionIdx) unik 100% untuk i = 0..99
      const skeletonIdx = (i * 7 + Math.floor(i / 10)) % 100;
      const transitionIdx = (i * 13 + Math.floor(i / 10) * 3) % 100;

      const coverIdx = skeletonIdx % 10;
      const stageIdx = Math.floor(skeletonIdx / 10);
      const exitIdx = transitionIdx % 10;
      const choreoIdx = Math.floor(transitionIdx / 10);

      const pakem = PAKEM_LIBRARY[i % PAKEM_LIBRARY.length];
      const cov = COVER_ARCHETYPES[coverIdx];
      const stg = STAGE_STRUCTURES[stageIdx];
      const wave = WAVE_PROFILES[(i + stageIdx) % WAVE_PROFILES.length];
      const frame = FRAME_SHAPES[(i * 3 + coverIdx) % FRAME_SHAPES.length];
      const gal = GALLERY_LAYOUTS[(i + coverIdx) % GALLERY_LAYOUTS.length];
      const flow = SECTION_FLOWS[i % SECTION_FLOWS.length];
      const exit = COVER_EXITS[exitIdx];
      const choreo = CHOREOGRAPHY_PROFILES[choreoIdx];
      const particle = PARTICLE_MODES[i % PARTICLE_MODES.length];

      list.push({
        index: i + 1,
        skeletonCode: `SKL-${String(skeletonIdx + 1).padStart(3, "0")}`,
        transitionCode: `TRN-${String(transitionIdx + 1).padStart(3, "0")}`,
        pakem,
        coverType: cov,
        stageStructure: stg,
        waveProfile: wave,
        frameShape: frame,
        galleryLayout: gal,
        sectionsOrder: flow,
        coverExit: exit,
        choreography: choreo,
        particle
      });
    }
    return list;
  })();

  /* =========================================================================
     3. MESIN LUKIS ORNAMEN BERLAPIS & WAVE DIVIDER (ALIVE WATERCOLOR ENGINE)
     ========================================================================= */
  const _paintCache = {};

  function createSeededRand(seed) {
    let s = (Math.abs(seed) || 1) % 2147483647;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  /**
   * Melukis ornamen PNG transparan berlapis:
   * layerRole: 'back-leaves' | 'mid-blooms' | 'front-accents' | 'top-garland'
   */
  function paintLivingOrnamentURI(pakemId, layerRole = "mid-blooms", seedOffset = 1) {
    const cacheKey = `${pakemId}_${layerRole}_${seedOffset}`;
    if (_paintCache[cacheKey]) return _paintCache[cacheKey];

    const pakem = PAKEM_LIBRARY.find((p) => p.id === pakemId) || PAKEM_LIBRARY[0];
    const isGarland = layerRole === "top-garland";
    const W = isGarland ? 640 : 460;
    const H = isGarland ? 260 : 460;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const rand = createSeededRand(pakem.id.length * 7919 + seedOffset * 131 + layerRole.length * 53);

    function drawSoftWash(x, y, r, colorHex) {
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, colorHex + "44");
      g.addColorStop(0.65, colorHex + "1E");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawBotanicalStem(sx, sy, angle, len, count) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(angle);
      ctx.strokeStyle = pakem.leaves[1] + "B8";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.5, -14, len, 6);
      ctx.stroke();

      for (let i = 1; i <= count; i++) {
        const t = i / (count + 0.4);
        const lx = len * t;
        const ly = Math.sin(t * Math.PI) * -6;
        const side = i % 2 === 0 ? 1 : -1;
        const lLen = (1 - t * 0.32) * 34 + 14;
        const lWid = lLen * 0.55;

        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(side * (0.48 + rand() * 0.28));

        const col = pakem.leaves[i % pakem.leaves.length];
        const grad = ctx.createLinearGradient(0, 0, lLen, 0);
        grad.addColorStop(0, col + "E6");
        grad.addColorStop(0.7, col + "AA");
        grad.addColorStop(1, col + "55");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(lLen * 0.32, -lWid, lLen * 0.84, -lWid * 0.72, lLen, 0);
        ctx.bezierCurveTo(lLen * 0.84, lWid * 0.72, lLen * 0.32, lWid, 0, 0);
        ctx.fill();

        // Tulang daun halus
        ctx.strokeStyle = "rgba(255,255,255,0.34)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(2, 0);
        ctx.lineTo(lLen * 0.8, 0);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    function drawNusantaraUkiran(cx, cy, radius, points) {
      ctx.save();
      ctx.translate(cx, cy);
      for (let k = 0; k < points; k++) {
        const a = (k / points) * Math.PI * 2;
        ctx.save();
        ctx.rotate(a);
        const grad = ctx.createLinearGradient(0, 0, 0, -radius);
        grad.addColorStop(0, pakem.accent + "EE");
        grad.addColorStop(0.6, pakem.primary + "CC");
        grad.addColorStop(1, pakem.accent + "77");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-radius * 0.36, -radius * 0.42, -radius * 0.22, -radius * 0.88, 0, -radius);
        ctx.bezierCurveTo(radius * 0.22, -radius * 0.88, radius * 0.36, -radius * 0.42, 0, 0);
        ctx.fill();
        ctx.strokeStyle = "#FFFBEB88";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = pakem.accent;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawLayeredBloom(cx, cy, radius) {
      ctx.save();
      ctx.translate(cx, cy);
      for (let layer = 3; layer >= 0; layer--) {
        const r = radius * (0.34 + layer * 0.22);
        const count = 5 + layer * 2;
        const col = pakem.petals[layer % pakem.petals.length];
        for (let p = 0; p < count; p++) {
          const ang = (p / count) * Math.PI * 2 + layer * 0.42 + rand() * 0.18;
          ctx.save();
          ctx.rotate(ang);
          const pGrad = ctx.createRadialGradient(0, r * 0.25, 1, 0, r * 0.55, r);
          pGrad.addColorStop(0, pakem.primary + "99");
          pGrad.addColorStop(0.5, col + "D9");
          pGrad.addColorStop(0.9, col + "99");
          pGrad.addColorStop(1, col + "22");
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-r * 0.68, r * 0.26, -r * 0.76, r * 0.96, 0, r);
          ctx.bezierCurveTo(r * 0.76, r * 0.96, r * 0.68, r * 0.26, 0, 0);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.fillStyle = pakem.accent + "EE";
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const isNusantara = pakem.motifType.startsWith("nusantara");

    if (layerRole === "back-leaves") {
      drawSoftWash(95, 95, 110, pakem.petals[0]);
      drawBotanicalStem(18, 22, 0.08, 340, 9);
      drawBotanicalStem(22, 18, 1.46, 340, 9);
      drawBotanicalStem(30, 30, 0.54, 240, 7);
      drawBotanicalStem(30, 30, 1.02, 240, 7);
    } else if (layerRole === "mid-blooms") {
      if (isNusantara) {
        drawNusantaraUkiran(74, 74, 68, 8);
        drawNusantaraUkiran(152, 46, 44, 6);
        drawNusantaraUkiran(46, 152, 44, 6);
      } else {
        drawLayeredBloom(72, 72, 62);
        drawLayeredBloom(144, 48, 44);
        drawLayeredBloom(48, 144, 44);
      }
    } else if (layerRole === "front-accents") {
      if (isNusantara) {
        drawNusantaraUkiran(112, 108, 36, 8);
      } else {
        drawLayeredBloom(115, 112, 36);
        drawLayeredBloom(196, 38, 26);
        drawLayeredBloom(38, 196, 26);
      }
      // Percikan emas / mutiara halus
      ctx.fillStyle = pakem.accent + "CC";
      for (let d = 0; d < 14; d++) {
        ctx.beginPath();
        ctx.arc(28 + rand() * 190, 28 + rand() * 190, 1.4 + rand() * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (layerRole === "top-garland") {
      drawSoftWash(W * 0.5, 55, 130, pakem.petals[0]);
      drawBotanicalStem(W * 0.5, 22, 0.14, 250, 8);
      drawBotanicalStem(W * 0.5, 22, Math.PI - 0.14, 250, 8);
      if (isNusantara) {
        drawNusantaraUkiran(W * 0.5, 48, 48, 8);
        drawNusantaraUkiran(W * 0.5 - 74, 40, 32, 6);
        drawNusantaraUkiran(W * 0.5 + 74, 40, 32, 6);
      } else {
        drawLayeredBloom(W * 0.5, 48, 48);
        drawLayeredBloom(W * 0.5 - 64, 42, 34);
        drawLayeredBloom(W * 0.5 + 64, 42, 34);
      }
    }

    _paintCache[cacheKey] = canvas.toDataURL("image/png");
    return _paintCache[cacheKey];
  }

  /**
   * Menghasilkan SVG pembatas gelombang (Wave Divider) yang menyambungkan warna antar section
   */
  function getWaveDividerSvg(waveProfile, fillColor, flip = false) {
    const transform = flip ? 'style="transform:scaleY(-1);"' : "";
    const paths = {
      "wave-smooth": "M0,32 C320,96 640,0 960,48 C1150,76 1320,54 1440,32 L1440,96 L0,96 Z",
      "wave-double": "M0,48 Q360,96 720,48 T1440,48 L1440,96 L0,96 Z",
      "wave-arch": "M0,84 Q720,0 1440,84 L1440,96 L0,96 Z",
      "wave-tilt": "M0,18 L1440,78 L1440,96 L0,96 Z",
      "wave-scallop": "M0,48 C180,88 360,8 540,48 C720,88 900,8 1080,48 C1260,88 1350,24 1440,48 L1440,96 L0,96 Z"
    };
    const d = paths[waveProfile] || paths["wave-smooth"];
    return `
      <div class="wave-divider-wrap" ${transform} aria-hidden="true">
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none">
          <path fill="${fillColor}" fill-opacity="0.32" d="${paths["wave-double"]}"></path>
          <path fill="${fillColor}" d="${d}"></path>
        </svg>
      </div>
    `;
  }

  /* =========================================================================
     4. RESOLVER TEMA (1 - 100 + OVERRIDE CUSTOM PELANGGAN)
     ========================================================================= */
  function parseThemeNumber(idStr) {
    const m = String(idStr || "1").match(/(\d+)/);
    const raw = parseInt(m ? m[1] : "1", 10) || 1;
    // Petakan ke 1..100 secara deterministik
    return ((raw - 1) % 100 + 100) % 100 + 1;
  }

  function encodeCustomConfig(obj) {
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
    if (!str) return null;
    try {
      let b64 = String(str).replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  function getThemeById(idStr, customOverride = null) {
    const num = parseThemeNumber(idStr);
    const bp = THEME_BLUEPRINTS_100[num - 1];
    const numStr = String(num).padStart(3, "0");

    // Jika pelanggan memilih pakem/warna/rangka/transisi kustom, terapkan di atas blueprint
    const selectedPakem = (customOverride && customOverride.pakem_id)
      ? (PAKEM_LIBRARY.find((p) => p.id === customOverride.pakem_id) || bp.pakem)
      : bp.pakem;

    const colors = {
      bg: (customOverride && customOverride.bg) || selectedPakem.bg,
      surface: (customOverride && customOverride.surface) || selectedPakem.surface,
      primary: (customOverride && customOverride.primary) || selectedPakem.primary,
      accent: (customOverride && customOverride.accent) || selectedPakem.accent,
      text: (customOverride && customOverride.text) || selectedPakem.text,
      stage: selectedPakem.stage
    };

    const coverType = (customOverride && customOverride.cover_type) || bp.coverType;
    const stageStructure = (customOverride && customOverride.stage_structure) || bp.stageStructure;
    const coverExit = (customOverride && customOverride.cover_exit) || bp.coverExit;
    const choreo = (customOverride && customOverride.choreography_id)
      ? (CHOREOGRAPHY_PROFILES.find((c) => c.id === customOverride.choreography_id) || bp.choreography)
      : bp.choreography;
    const frameShape = (customOverride && customOverride.frame_shape) || bp.frameShape;
    const particle = (customOverride && customOverride.particle) || bp.particle;
    const paintSeed = (customOverride && Number(customOverride.paint_seed)) || num;

    return {
      num,
      id: `design-${numStr}`,
      name: `${selectedPakem.label} #${numStr}`,
      category: selectedPakem.cat,
      pakem: selectedPakem,
      paintSeed,
      skeletonCode: bp.skeletonCode,
      transitionCode: bp.transitionCode,
      coverType,
      stageStructure,
      waveProfile: bp.waveProfile,
      frameShape,
      galleryLayout: bp.galleryLayout,
      sectionsOrder: bp.sectionsOrder,
      coverExit,
      choreography: choreo,
      particle,
      colors,
      fonts: selectedPakem.fonts,
      dnaSummary: `Rangka ${bp.skeletonCode} (${coverType} + ${stageStructure}) • Transisi ${bp.transitionCode} (${coverExit} + ${choreo.id})`,
      externalAssets: {
        bgPng: `${ASSET_CONFIG.bgFolder}/${selectedPakem.id}.png`,
        bgJpg: `${ASSET_CONFIG.bgFolder}/${selectedPakem.id}.jpg`,
        cornerPng: `${ASSET_CONFIG.pngFolder}/${selectedPakem.id}-corner.png`,
        topPng: `${ASSET_CONFIG.pngFolder}/${selectedPakem.id}-top.png`
      }
    };
  }

  global.ThemeEngine = {
    ASSET_CONFIG,
    PAKEM_LIBRARY,
    COVER_ARCHETYPES,
    STAGE_STRUCTURES,
    FRAME_SHAPES,
    COVER_EXITS,
    CHOREOGRAPHY_PROFILES,
    THEME_BLUEPRINTS_100,
    getThemeById,
    parseThemeNumber,
    paintLivingOrnamentURI,
    getWaveDividerSvg,
    encodeCustomConfig,
    decodeCustomConfig
  };
})(window);
