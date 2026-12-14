/**
 * kawhen-theme-sync.js
 * Mesin Sinkronisasi Tema (390px Mobile Frame), Background per Canvas, & Ornamen Bebas
 */
(function () {
  const ANIMATION_STYLES = `
    @keyframes animSwayLeft {
      0%, 100% { transform: translate(-50%, -50%) rotate(0deg) scale(var(--item-zoom, 1)); }
      50% { transform: translate(-50%, -50%) rotate(3deg) scale(calc(var(--item-zoom, 1) * 1.02)); }
    }
    @keyframes animSwayRight {
      0%, 100% { transform: translate(-50%, -50%) rotate(0deg) scale(var(--item-zoom, 1)); }
      50% { transform: translate(-50%, -50%) rotate(-3deg) scale(calc(var(--item-zoom, 1) * 1.02)); }
    }
    @keyframes animBreezeLeft {
      0%, 100% { transform: translate(-50%, -50%) rotate(0deg) translate(0px, 0px) scale(var(--item-zoom, 1)); }
      50% { transform: translate(-50%, -50%) rotate(3.2deg) translate(2px, 3px) scale(calc(var(--item-zoom, 1) * 1.015)); }
    }
    @keyframes animBreezeRight {
      0%, 100% { transform: translate(-50%, -50%) rotate(0deg) translate(0px, 0px) scale(var(--item-zoom, 1)); }
      50% { transform: translate(-50%, -50%) rotate(-3.2deg) translate(-2px, 3px) scale(calc(var(--item-zoom, 1) * 1.015)); }
    }
    @keyframes animFloat {
      0%, 100% { transform: translate(-50%, -50%) translateY(0px) scale(var(--item-zoom, 1)); }
      50% { transform: translate(-50%, -50%) translateY(-6px) scale(calc(var(--item-zoom, 1) * 1.02)); }
    }
    @keyframes animPulseScale {
      0%, 100% { transform: translate(-50%, -50%) scale(var(--item-zoom, 1)); }
      50% { transform: translate(-50%, -50%) scale(calc(var(--item-zoom, 1) * 1.08)); }
    }
    @keyframes animSpinSlow {
      from { transform: translate(-50%, -50%) rotate(0deg) scale(var(--item-zoom, 1)); }
      to { transform: translate(-50%, -50%) rotate(360deg) scale(var(--item-zoom, 1)); }
    }
    @keyframes animEnterFadeUp {
      0% { opacity: 0; transform: translate(-50%, -35%) scale(0.9); }
      100% { opacity: 1; transform: translate(-50%, -50%) scale(var(--item-zoom, 1)); }
    }
    @keyframes animEnterZoomIn {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(0.55); }
      100% { opacity: 1; transform: translate(-50%, -50%) scale(var(--item-zoom, 1)); }
    }
    @keyframes animEnterSlideLeft {
      0% { opacity: 0; transform: translate(-75%, -50%) scale(0.95); }
      100% { opacity: 1; transform: translate(-50%, -50%) scale(var(--item-zoom, 1)); }
    }
    @keyframes animEnterSlideRight {
      0% { opacity: 0; transform: translate(-25%, -50%) scale(0.95); }
      100% { opacity: 1; transform: translate(-50%, -50%) scale(var(--item-zoom, 1)); }
    }

    .kawhen-placed-asset {
      position: absolute;
      transform: translate(-50%, -50%) scale(var(--item-zoom, 1));
      pointer-events: none;
      user-select: none;
    }
    .loop-none { animation: none !important; }
    .loop-sway-left { animation: animSwayLeft 4.5s ease-in-out infinite; }
    .loop-sway-right { animation: animSwayRight 4.5s ease-in-out infinite; }
    .loop-breeze-left { transform-origin: 20% 20%; animation: animBreezeLeft 5s ease-in-out infinite; }
    .loop-breeze-right { transform-origin: 80% 20%; animation: animBreezeRight 5s ease-in-out infinite; }
    .loop-float { animation: animFloat 3.8s ease-in-out infinite; }
    .loop-pulse { animation: animPulseScale 3.5s ease-in-out infinite; }
    .loop-spin { animation: animSpinSlow 14s linear infinite; }

    .enter-none { animation: none; }
    .enter-fade-up { animation: animEnterFadeUp 0.75s ease-out both; }
    .enter-zoom-in { animation: animEnterZoomIn 0.75s ease-out both; }
    .enter-slide-left { animation: animEnterSlideLeft 0.75s ease-out both; }
    .enter-slide-right { animation: animEnterSlideRight 0.75s ease-out both; }

    .blend-flower {
      mix-blend-mode: multiply;
      display: block;
    }
  `;

  if (!document.getElementById("kawhen-sync-css")) {
    const styleEl = document.createElement("style");
    styleEl.id = "kawhen-sync-css";
    styleEl.textContent = ANIMATION_STYLES;
    document.head.appendChild(styleEl);
  }

  // Tinggi minimum tiap section agar rasio Y% identik dengan Editor Mobile 390px
  const CANVAS_MIN_HEIGHTS = {
    cover: "660px",
    hero: "660px",
    opening: "440px",
    couple: "440px",
    verse: "440px",
    akad: "440px",
    resepsi: "440px",
    livestream: "440px",
    gift: "440px",
    gallery: "440px",
    story: "440px",
    rsvp: "440px",
    closing: "440px",
    footer: "260px"
  };

  const KawhenSync = {
    extractYouTubeId(url) {
      if (!url) return "";
      const m = String(url).match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
      );
      return m ? m[1] : "";
    },

    async loadCatalog(manifestPath = "data/catalog-manifest.json") {
      try {
        const res = await fetch(`${manifestPath}?v=${Date.now()}`);
        if (!res.ok) return [];
        const data = await res.json();
        return Array.isArray(data.themes) ? data.themes : [];
      } catch (e) {
        return [];
      }
    },

    async loadThemeConfig(themeSlug = "tema-01") {
      const slug = (themeSlug || "tema-01").trim();
      const fallback = {
        tema_id: slug,
        nama_tema: slug,
        backgrounds: { bg_light: "", bg_dark: "" },
        canvas_backgrounds: {},
        canvas_items: {}
      };

      try {
        const res = await fetch(`data/${slug}.json?v=${Date.now()}`);
        if (!res.ok) return fallback;
        const raw = await res.json();
        return {
          ...fallback,
          ...raw,
          backgrounds: { ...fallback.backgrounds, ...(raw.backgrounds || {}) },
          canvas_backgrounds: raw.canvas_backgrounds || {},
          canvas_items: raw.canvas_items || {}
        };
      } catch (e) {
        return fallback;
      }
    },

    applyFonts(fontSet) {
      if (!fontSet) return;
      document.querySelectorAll("[data-font='script']").forEach(el => {
        if (fontSet.script) el.style.fontFamily = fontSet.script;
      });
      document.querySelectorAll("[data-font='serif']").forEach(el => {
        if (fontSet.serif) el.style.fontFamily = fontSet.serif;
      });
      document.querySelectorAll("[data-font='body']").forEach(el => {
        if (fontSet.body) el.style.fontFamily = fontSet.body;
      });
    },

    applySectionBackground(sectionEl, canvasId, cfg, defaultDark = false) {
      if (!sectionEl || !cfg) return;
      const custom = cfg.canvas_backgrounds && cfg.canvas_backgrounds[canvasId];
      const isDark = custom ? custom.mode === "dark" : Boolean(defaultDark);
      const img = custom && custom.image
        ? custom.image
        : (isDark ? cfg.backgrounds?.bg_dark : cfg.backgrounds?.bg_light);

      if (CANVAS_MIN_HEIGHTS[canvasId] && !sectionEl.style.minHeight) {
        sectionEl.style.minHeight = CANVAS_MIN_HEIGHTS[canvasId];
      }

      if (img) {
        sectionEl.style.backgroundImage = isDark
          ? `linear-gradient(rgba(20,42,79,0.86), rgba(20,42,79,0.9)), url('${img}')`
          : `url('${img}')`;
        sectionEl.style.backgroundSize = isDark ? "cover" : "100% auto";
        sectionEl.style.backgroundRepeat = isDark ? "no-repeat" : "repeat-y";
        sectionEl.style.backgroundPosition = isDark ? "center" : "top center";
        sectionEl.style.color = isDark ? "#ffffff" : "#142a4f";
      } else {
        sectionEl.style.backgroundImage = "none";
        sectionEl.style.backgroundColor = isDark ? "#142a4f" : "#faf7f2";
        sectionEl.style.color = isDark ? "#ffffff" : "#142a4f";
      }
      sectionEl.dataset.themeMode = isDark ? "dark" : "light";
    },

    renderCanvasItems(containerEl, canvasId, cfg) {
      if (!containerEl || !cfg) return;
      if (getComputedStyle(containerEl).position === "static") {
        containerEl.style.position = "relative";
      }
      containerEl.style.overflow = "hidden";

      const items = (cfg.canvas_items && cfg.canvas_items[canvasId]) || [];
      containerEl.querySelectorAll(".kawhen-placed-asset").forEach((el) => el.remove());

      items.forEach((it, idx) => {
        const el = document.createElement("div");
        const x = typeof it.x === "number" ? it.x : 50;
        const y = typeof it.y === "number" ? it.y : 50;
        const w = it.widthPx || 96;
        const z = typeof it.zIndex === "number" ? it.zIndex : 20 + idx;

        el.className = `kawhen-placed-asset ${it.enterAnim || "enter-none"} ${it.loopAnim || "loop-none"}`;
        el.style.left = `${x}%`;
        el.style.top = `${y}%`;
        el.style.width = `${w}px`;
        el.style.zIndex = String(z);
        el.style.setProperty("--item-zoom", String(it.zoom || 1));

        const img = document.createElement("img");
        img.src = it.src;
        img.alt = "";
        img.style.width = `${w}px`;
        img.className = "blend-flower h-auto object-contain";

        el.appendChild(img);
        containerEl.appendChild(el);
      });
    },

    applyAllSections(cfg, clientOptions = {}) {
      if (clientOptions.fonts) {
        this.applyFonts(clientOptions.fonts);
      }
      document.querySelectorAll("[data-canvas-id]").forEach((sec) => {
        const cid = sec.dataset.canvasId;
        const defaultDark = sec.dataset.defaultDark === "true";

        if (cid === "livestream" && clientOptions.live_streaming === false) {
          sec.style.display = "none";
          return;
        } else {
          sec.style.display = "";
        }

        this.applySectionBackground(sec, cid, cfg, defaultDark);
        this.renderCanvasItems(sec, cid, cfg);
      });
    },

    mountMusic(musicUrl, autoplay = true, audioEl, ytContainerEl, toggleBtnEl) {
      const finalUrl = (musicUrl || "").trim();
      if (!finalUrl) return null;

      const ytId = this.extractYouTubeId(finalUrl);
      let isPlaying = false;

      if (ytId && ytContainerEl) {
        if (audioEl) audioEl.style.display = "none";
        ytContainerEl.innerHTML = `<iframe id="kawhen-yt-iframe" src="https://www.youtube.com/embed/${ytId}?enablejsapi=1&autoplay=${autoplay ? 1 : 0}&loop=1&playlist=${ytId}" allow="autoplay; encrypted-media" class="w-0 h-0 opacity-0 pointer-events-none"></iframe>`;
        isPlaying = autoplay;

        if (toggleBtnEl) {
          toggleBtnEl.addEventListener("click", () => {
            const iframe = document.getElementById("kawhen-yt-iframe");
            if (!iframe) return;
            isPlaying = !isPlaying;
            iframe.contentWindow.postMessage(
              JSON.stringify({ event: "command", func: isPlaying ? "playVideo" : "pauseVideo", args: [] }),
              "*"
            );
            toggleBtnEl.innerHTML = isPlaying ? '<i class="fa-solid fa-compact-disc fa-spin"></i>' : '<i class="fa-solid fa-play"></i>';
          });
        }
      } else if (audioEl) {
        if (ytContainerEl) ytContainerEl.innerHTML = "";
        audioEl.src = finalUrl;
        audioEl.loop = true;

        const playAudio = () => {
          audioEl.play().then(() => {
            isPlaying = true;
            if (toggleBtnEl) toggleBtnEl.innerHTML = '<i class="fa-solid fa-compact-disc fa-spin"></i>';
          }).catch(() => {});
        };

        if (autoplay) playAudio();

        if (toggleBtnEl) {
          toggleBtnEl.addEventListener("click", () => {
            if (audioEl.paused) playAudio();
            else {
              audioEl.pause();
              isPlaying = false;
              toggleBtnEl.innerHTML = '<i class="fa-solid fa-play"></i>';
            }
          });
        }
      }

      return {
        start() {
          if (ytId) {
            const iframe = document.getElementById("kawhen-yt-iframe");
            if (iframe) {
              iframe.contentWindow.postMessage(
                JSON.stringify({ event: "command", func: "playVideo", args: [] }),
                "*"
              );
            }
          } else if (audioEl) {
            audioEl.play().catch(() => {});
          }
          if (toggleBtnEl) toggleBtnEl.innerHTML = '<i class="fa-solid fa-compact-disc fa-spin"></i>';
        }
      };
    }
  };

  window.KawhenSync = KawhenSync;
})();
