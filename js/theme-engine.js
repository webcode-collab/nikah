(function (global) {
  function makeCoupleArtSvg(bgTop, bgBot, suitColor, dressColor, flowerColor) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bgTop}"/>
          <stop offset="100%" stop-color="${bgBot}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#g)"/>
      <circle cx="200" cy="185" r="135" fill="${flowerColor}" opacity="0.18"/>
      <circle cx="70" cy="90" r="65" fill="${flowerColor}" opacity="0.22"/>
      <circle cx="335" cy="110" r="75" fill="${flowerColor}" opacity="0.22"/>
      <!-- Mempelai Pria -->
      <path d="M95 500 C95 365, 130 330, 165 330 C200 330, 225 365, 225 500 Z" fill="${suitColor}"/>
      <polygon points="165,335 152,395 165,410 178,395" fill="#ffffff" opacity="0.9"/>
      <circle cx="165" cy="272" r="36" fill="#e8be9e"/>
      <path d="M129 266 C129 232, 201 232, 201 266 C195 250, 140 250, 129 266 Z" fill="#1e1b18"/>
      <!-- Mempelai Wanita -->
      <path d="M185 500 C185 370, 215 335, 248 335 C282 335, 315 370, 315 500 Z" fill="${dressColor}"/>
      <path d="M210 278 C210 236, 286 236, 286 278 C286 322, 272 355, 248 355 C224 355, 210 322, 210 278 Z" fill="${flowerColor}"/>
      <circle cx="248" cy="280" r="33" fill="#f1cbb0"/>
      <!-- Buket Bunga -->
      <circle cx="205" cy="395" r="24" fill="${flowerColor}"/>
      <circle cx="192" cy="388" r="12" fill="#ffffff" opacity="0.85"/>
      <circle cx="218" cy="390" r="12" fill="#ffffff" opacity="0.85"/>
      <circle cx="205" cy="404" r="12" fill="#ffffff" opacity="0.85"/>
      <!-- Hiasan Kelopak -->
      <circle cx="110" cy="180" r="5" fill="#ffffff" opacity="0.6"/>
      <circle cx="295" cy="195" r="4" fill="#ffffff" opacity="0.6"/>
      <circle cx="200" cy="95" r="6" fill="#ffffff" opacity="0.5"/>
    </svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  const CATEGORY_PHOTOS = {
    "Floral & Watercolor": makeCoupleArtSvg("#7A1C33", "#2D141B", "#1E293B", "#FFF1F2", "#FDA4AF"),
    "Royal & Luxury": makeCoupleArtSvg("#1E293B", "#090D16", "#0F172A", "#FEF3C7", "#D4AF37"),
    "Adat & Nusantara": makeCoupleArtSvg("#6B3A1E", "#241208", "#3B1D0E", "#FDE68A", "#C59B5F"),
    "Botanical & Rustic": makeCoupleArtSvg("#3E5646", "#18241C", "#29382E", "#ECFDF5", "#86EFAC"),
    "Editorial & Minimal": makeCoupleArtSvg("#334155", "#0F172A", "#111827", "#F8FAFC", "#CBD5E1"),
    "Modern & Glass": makeCoupleArtSvg("#1E3A8A", "#0F172A", "#172554", "#E0F2FE", "#7DD3FC")
  };
