(function (global) {
  const CATEGORY_PHOTOS = {
    "Floral & Watercolor": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
    "Royal & Luxury": "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
    "Adat & Nusantara": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80",
    "Botanical & Rustic": "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80",
    "Editorial & Minimal": "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=600&q=80",
    "Modern & Glass": "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80"
  };

  const PALETTES = [
    { name: "Burgundy Rose", cat: "Floral & Watercolor", bg: "#5A1829", surface: "#FFFDFD", primary: "#7A1C33", accent: "#B76E79", text: "#2D141B" },
    { name: "Royal Midnight Gold", cat: "Royal & Luxury", bg: "#0E1726", surface: "#131F33", primary: "#D4AF37", accent: "#F3E5AB", text: "#F8FAFC" },
    { name: "Javanese Sogan", cat: "Adat & Nusantara", bg: "#2A180D", surface: "#FBF6EE", primary: "#6B3A1E", accent: "#C59B5F", text: "#2C1810" },
    { name: "Sage Botanical", cat: "Botanical & Rustic", bg: "#2E4034", surface: "#F7FAF7", primary: "#3E5646", accent: "#88A692", text: "#1E2A22" },
    { name: "Monochrome Editorial", cat: "Editorial & Minimal", bg: "#111111", surface: "#FFFFFF", primary: "#1A1A1A", accent: "#737373", text: "#171717" },
    { name: "Emerald Velvet", cat: "Royal & Luxury", bg: "#08291E", surface: "#0E382A", primary: "#D4AF37", accent: "#A3D9C5", text: "#F4FBF8" },
    { name: "Dusty Blue Mist", cat: "Floral & Watercolor", bg: "#274156", surface: "#F5F9FC", primary: "#3B6282", accent: "#8DB4D2", text: "#1B2E3C" },
    { name: "Terracotta Sunset", cat: "Botanical & Rustic", bg: "#6E2C1B", surface: "#FFF9F5", primary: "#A8442A", accent: "#E08E79", text: "#38160E" },
    { name: "Champagne Ivory", cat: "Editorial & Minimal", bg: "#4A4238", surface: "#FCFBF7", primary: "#8C7853", accent: "#C9B99A", text: "#2C2720" },
    { name: "Lavender Dream", cat: "Floral & Watercolor", bg: "#3E2C54", surface: "#FAF7FC", primary: "#634685", accent: "#B49FCC", text: "#261A33" },
    { name: "Maroon Keraton", cat: "Adat & Nusantara", bg: "#380B12", surface: "#FFFBF5", primary: "#7D1524", accent: "#D4AF37", text: "#2B0B10" },
    { name: "Olive Tuscan", cat: "Botanical & Rustic", bg: "#3B4227", surface: "#F9FAF2", primary: "#5D693D", accent: "#A4B07E", text: "#232817" },
    { name: "Blush Peach", cat: "Floral & Watercolor", bg: "#6B3832", surface: "#FFF9F8", primary: "#B5655B", accent: "#E8B4AD", text: "#3B1E1B" },
    { name: "Teal Ocean Glass", cat: "Modern & Glass", bg: "#123C42", surface: "#F4FAFB", primary: "#1E6670", accent: "#6DB8C2", text: "#0E2D32" },
    { name: "Obsidian Rose Gold", cat: "Modern & Glass", bg: "#141214", surface: "#1E1A1D", primary: "#E09F95", accent: "#F2C6BE", text: "#FAF5F5" },
    { name: "Minang Crimson", cat: "Adat & Nusantara", bg: "#450A0A", surface: "#FFFDF7", primary: "#991B1B", accent: "#EAB308", text: "#290808" },
    { name: "Sapphire Silver", cat: "Royal & Luxury", bg: "#102142", surface: "#F6F8FC", primary: "#1E3F7D", accent: "#8FA8D6", text: "#0D1A33" },
    { name: "Violet Aurora", cat: "Modern & Glass", bg: "#1E1035", surface: "#130A24", primary: "#C084FC", accent: "#F0ABFC", text: "#FAF5FF" },
    { name: "Sundanese Emerald", cat: "Adat & Nusantara", bg: "#163828", surface: "#F7FBF8", primary: "#256346", accent: "#C9A24B", text: "#0F261B" },
    { name: "Bronze Luxury", cat: "Royal & Luxury", bg: "#2B1E16", surface: "#FAF6F2", primary: "#7A5238", accent: "#C99E7D", text: "#1F150F" }
  ];

  const FONTS = [
    { label: "Great Vibes & Playfair", title: "Great Vibes", body: "Playfair Display" },
    { label: "Cinzel & Jakarta Sans", title: "Cinzel", body: "Plus Jakarta Sans" },
    { label: "Alex Brush & Lora", title: "Alex Brush", body: "Lora" },
    { label: "Cormorant & Crimson", title: "Cormorant Garamond", body: "Crimson Text" },
    { label: "Sacramento & Montserrat", title: "Sacramento", body: "Montserrat" },
    { label: "Pinyon & EB Garamond", title: "Pinyon Script", body: "EB Garamond" },
    { label: "Italiana & DM Sans", title: "Italiana", body: "DM Sans" },
    { label: "Bodoni & Source Serif", title: "Bodoni Moda", body: "Source Serif 4" }
  ];

  const COVER_STYLES = [
    { id: "oval-monogram", label: "Oval Watercolor Monogram", exit: "slide-up" },
    { id: "royal-arch", label: "Gerbang Kubah Emas", exit: "zoom-blur" },
    { id: "double-ukir", label: "Bingkai Ukir Ganda 3D", exit: "book-flip" },
    { id: "editorial-split", label: "Majalah Editorial Split", exit: "slide-left" },
    { id: "leaf-asymmetric", label: "Bingkai Daun Asimetris", exit: "curtain-drop" },
    { id: "glass-floating", label: "Kartu Kaca Melayang", exit: "shrink-blur" },
    { id: "octagon-crest", label: "Bingkai Segi Delapan", exit: "rotate-zoom" },
    { id: "polaroid-tilt", label: "Polaroid Romantis Miring", exit: "slide-up" },
    { id: "ring-halo", label: "Lingkaran Cincin Cahaya", exit: "zoom-blur" },
    { id: "envelope-seal", label: "Segel Amplop Klasik", exit: "book-flip" }
  ];

  const FRAME_SHAPES = [
    { id: "circle-halo", label: "Lingkaran Halo" },
    { id: "arch-dome", label: "Kubah Melengkung" },
    { id: "double-heritage", label: "Ukir Ganda Klasik" },
    { id: "sharp-editorial", label: "Kotak Tajam Editorial" },
    { id: "organic-petal", label: "Kelopak Asimetris" },
    { id: "octagon-cut", label: "Potongan Segi Delapan" },
    { id: "pill-capsule", label: "Kapsul Tinggi" },
    { id: "offset-shadow", label: "Bayangan Berlapis" },
    { id: "shield-crest", label: "Perisai Bangsawan" },
    { id: "soft-squircle", label: "Squircle Modern" }
  ];

  const ORNAMENTS = [
    { id: "floral-vine", label: "Sulur Bunga" },
    { id: "batik-kawung", label: "Ornamen Batik" },
    { id: "art-deco", label: "Garis Art Deco" },
    { id: "islamic-star", label: "Bintang Geometris" },
    { id: "botanical-twig", label: "Ranting Daun" },
    { id: "royal-crest", label: "Mahkota Klasik" },
    { id: "minimal-line", label: "Garis Tipografi" },
    { id: "constellation", label: "Bintang Konstelasi" }
  ];

  const PARTICLES = ["petals", "sparkles", "bokeh", "leaves", "hearts", "diamonds"];

  const SECTION_FLOWS = [
    ["hero", "quote", "couple", "story", "countdown", "events", "turut", "gallery", "video", "gift", "rsvp"],
    ["hero", "countdown", "couple", "events", "quote", "gallery", "story", "turut", "video", "gift", "rsvp"],
    ["hero", "couple", "gallery", "story", "events", "countdown", "quote", "turut", "gift", "rsvp"],
    ["hero", "quote", "story", "couple", "gallery", "events", "countdown", "video", "gift", "rsvp"],
    ["hero", "events", "countdown", "couple", "quote", "turut", "gallery", "story", "gift", "rsvp"],
    ["hero", "couple", "quote", "countdown", "events", "gallery", "video", "story", "gift", "rsvp"]
  ];

  const TOTAL_THEMES = 5000;

  function hashNum(n, seed) {
    let x = (n * 2654435761 + seed * 1013904223) >>> 0;
    x ^= x >>> 16;
    x = Math.imul(x, 2246822507) >>> 0;
    x ^= x >>> 13;
    return x >>> 0;
  }

  function getThemeByIndex(index) {
    const safeNum = Math.max(1, Math.min(TOTAL_THEMES, parseInt(index, 10) || 1));
    const pal = PALETTES[hashNum(safeNum, 1) % PALETTES.length];
    const fnt = FONTS[hashNum(safeNum, 2) % FONTS.length];
    const cov = COVER_STYLES[hashNum(safeNum, 3) % COVER_STYLES.length];
    const frm = FRAME_SHAPES[hashNum(safeNum, 4) % FRAME_SHAPES.length];
    const orn = ORNAMENTS[hashNum(safeNum, 5) % ORNAMENTS.length];
    const prt = PARTICLES[hashNum(safeNum, 6) % PARTICLES.length];
    const flw = SECTION_FLOWS[hashNum(safeNum, 7) % SECTION_FLOWS.length];
    const coupleGrid = (hashNum(safeNum, 8) % 3 === 0) ? "side-by-side" : "stacked";
    const galleryMode = ["featured-top", "masonry", "grid-2", "editorial-strip"][hashNum(safeNum, 9) % 4];
    const numStr = String(safeNum).padStart(4, "0");

    return {
      id: `design-${numStr}`,
      number: safeNum,
      name: `${pal.name} #${numStr}`,
      category: pal.cat,
      coverPhoto: CATEGORY_PHOTOS[pal.cat] || CATEGORY_PHOTOS["Floral & Watercolor"],
      cover: cov,
      frame: frm,
      ornament: orn,
      particle: prt,
      coupleGrid: coupleGrid,
      galleryMode: galleryMode,
      sectionsOrder: flw,
      dnaSummary: `${cov.label} • Frame ${frm.label} • ${orn.label}`,
      colors: { bg: pal.bg, surface: pal.surface, primary: pal.primary, accent: pal.accent, text: pal.text },
      fonts: { title: fnt.title, body: fnt.body }
    };
  }

  function getThemeById(idStr) {
    if (!idStr) return getThemeByIndex(1);
    const match = String(idStr).match(/(\d+)/);
    return getThemeByIndex(match ? parseInt(match[1], 10) : 1);
  }

  function renderOrnamentSvg(ornId, primary, accent) {
    switch (ornId) {
      case "batik-kawung":
        return `<svg width="160" height="26" viewBox="0 0 160 26"><circle cx="80" cy="13" r="8" fill="none" stroke="${primary}" stroke-width="1.5"/><circle cx="72" cy="13" r="4" fill="${accent}" opacity="0.6"/><circle cx="88" cy="13" r="4" fill="${accent}" opacity="0.6"/><line x1="10" y1="13" x2="62" y2="13" stroke="${accent}"/><line x1="98" y1="13" x2="150" y2="13" stroke="${accent}"/></svg>`;
      case "art-deco":
        return `<svg width="180" height="24" viewBox="0 0 180 24"><polygon points="90,2 100,12 90,22 80,12" fill="none" stroke="${primary}" stroke-width="1.5"/><line x1="10" y1="10" x2="74" y2="10" stroke="${accent}"/><line x1="25" y1="14" x2="74" y2="14" stroke="${primary}"/><line x1="106" y1="10" x2="170" y2="10" stroke="${accent}"/><line x1="106" y1="14" x2="155" y2="14" stroke="${primary}"/></svg>`;
      case "islamic-star":
        return `<svg width="160" height="26" viewBox="0 0 160 26"><rect x="73" y="6" width="14" height="14" fill="none" stroke="${primary}" stroke-width="1.5"/><rect x="73" y="6" width="14" height="14" transform="rotate(45 80 13)" fill="none" stroke="${accent}" stroke-width="1.5"/><line x1="15" y1="13" x2="65" y2="13" stroke="${accent}"/><line x1="95" y1="13" x2="145" y2="13" stroke="${accent}"/></svg>`;
      case "botanical-twig":
        return `<svg width="160" height="24" viewBox="0 0 160 24"><path d="M20 12 Q80 12 140 12" stroke="${primary}" fill="none"/><ellipse cx="65" cy="8" rx="7" ry="3" transform="rotate(-25 65 8)" fill="${accent}"/><ellipse cx="95" cy="16" rx="7" ry="3" transform="rotate(-25 95 16)" fill="${accent}"/><circle cx="80" cy="12" r="3.5" fill="${primary}"/></svg>`;
      default:
        return `<svg width="160" height="24" viewBox="0 0 160 24"><path d="M15 12 C45 2, 65 22, 80 12 C95 2, 115 22, 145 12" stroke="${accent}" fill="none" stroke-width="1.5"/><circle cx="80" cy="12" r="4" fill="${primary}"/></svg>`;
    }
  }

  global.ThemeEngine = {
    TOTAL_THEMES,
    PALETTES,
    COVER_STYLES,
    FRAME_SHAPES,
    getThemeByIndex,
    getThemeById,
    renderOrnamentSvg
  };
})(window);
