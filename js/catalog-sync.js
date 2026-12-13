/**
 * KAWHEN.MY.ID - Catalog Sync
 * Hanya menampilkan tema yang benar-benar ada di folder assets/
 */

async function getActiveAssetThemes() {
  try {
    const res = await fetch(`data/catalog-manifest.json?v=${Date.now()}`);
    if (res.ok) {
      const manifest = await res.json();
      if (Array.isArray(manifest.themes)) {
        // Filter hanya tema yang memiliki thumbnail/folder di assets/
        const validThemes = [];
        for (const item of manifest.themes) {
          if (!item.tema_id) continue;
          const checkPath = item.thumbnail || `data/${item.tema_id}.json`;
          try {
            const check = await fetch(`${checkPath}?v=${Date.now()}`, { method: "HEAD" });
            if (check.ok) {
              validThemes.push(item);
            }
          } catch (e) {}
        }
        return validThemes;
      }
    }
  } catch (e) {}

  // Fallback jika manifest belum ada: cek tema-01 s/d tema-10 di assets/
  const fallback = [];
  for (let i = 1; i <= 10; i++) {
    const slug = `tema-${String(i).padStart(2, "0")}`;
    try {
      const r = await fetch(`data/${slug}.json?v=${Date.now()}`);
      if (r.ok) {
        const cfg = await r.json();
        const firstAsset = Object.values(cfg.assets || {}).find(Boolean) || "";
        if (firstAsset.startsWith(`assets/${slug}/`)) {
          fallback.push({
            tema_id: slug,
            nama_tema: cfg.nama_tema || slug.toUpperCase(),
            thumbnail: firstAsset
          });
        }
      }
    } catch (e) {}
  }
  return fallback;
}

async function renderCatalogFromAssets(containerId = "catalog-grid", targetPage = "undangan.html") {
  const container = document.getElementById(containerId);
  if (!container) return;

  const themes = await getActiveAssetThemes();

  if (themes.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-sm text-slate-500 py-8">Belum ada tema aktif di folder <code>assets/</code>.</p>`;
    return;
  }

  container.innerHTML = themes.map(t => `
    <div class="rounded-2xl overflow-hidden bg-white shadow border border-slate-200 flex flex-col">
      <div class="h-44 bg-slate-100 flex items-center justify-center overflow-hidden p-3">
        ${t.thumbnail
          ? `<img src="${t.thumbnail}" alt="${t.nama_tema}" class="max-h-full max-w-full object-contain" />`
          : `<span class="text-xs text-slate-400">Tanpa Thumbnail</span>`
        }
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between">
        <div>
          <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-[#142a4f]">${t.tema_id}</span>
          <h3 class="font-bold text-sm text-[#142a4f] mt-1.5">${t.nama_tema}</h3>
        </div>
        <a href="${targetPage}?tema=${encodeURIComponent(t.tema_id)}" class="mt-3 block text-center py-2 rounded-lg bg-[#142a4f] text-white text-xs font-semibold hover:bg-[#1e3a66]">
          Gunakan Tema
        </a>
      </div>
    </div>
  `).join("");
}
