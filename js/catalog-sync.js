/**
 * KAWHEN.MY.ID - Catalog Sync Engine
 * Membaca daftar tema aktif secara dinamis dari data/catalog-manifest.json
 * sehingga jumlah tema di Katalog Admin & Katalog Customer selalu sama persis
 * dengan yang tersimpan di Theme Manager.
 */
(function () {
  const ADMIN_WA = "6282151809816";

  async function fetchActiveThemes() {
    const res = await fetch(`data/catalog-manifest.json?v=${Date.now()}`);
    if (!res.ok) {
      throw new Error("File data/catalog-manifest.json belum ditemukan. Klik 'Simpan Tema & Sync Katalog' di Theme Manager.");
    }
    const manifest = await res.json();
    const rawThemes = Array.isArray(manifest.themes) ? manifest.themes : [];

    // Ambil detail masing-masing tema dari data/<tema_id>.json
    const enriched = await Promise.all(
      rawThemes.map(async (item) => {
        const slug = item.tema_id;
        let detail = null;
        try {
          const tRes = await fetch(`data/${slug}.json?v=${Date.now()}`);
          if (tRes.ok) detail = await tRes.json();
        } catch (e) {}

        // Cari thumbnail terbaik: dari manifest, atau background cover/hero, atau aset pertama
        const coverBg = detail?.canvas_backgrounds?.cover?.image
          || detail?.canvas_backgrounds?.hero?.image
          || detail?.backgrounds?.bg_light
          || "";
        const firstOrnament = detail?.canvas_items?.cover?.[0]?.src
          || detail?.canvas_items?.hero?.[0]?.src
          || "";

        return {
          tema_id: slug,
          nama_tema: detail?.nama_tema || item.nama_tema || slug,
          thumbnail: item.thumbnail || firstOrnament || coverBg || "",
          bg_preview: coverBg,
          asset_folder: item.asset_folder || `assets/${slug}`
        };
      })
    );

    return enriched;
  }

  function renderCatalogGrid(options) {
    const {
      gridId = "catalog-grid",
      countId = "catalog-count",
      searchInputId = "catalog-search",
      mode = "customer" // "admin" atau "customer"
    } = options;

    const gridEl = document.getElementById(gridId);
    const countEl = document.getElementById(countId);
    const searchEl = document.getElementById(searchInputId);

    if (!gridEl) return;

    gridEl.innerHTML = `<div class="col-span-full text-center py-12 text-xs text-slate-500">Memuat daftar tema aktif...</div>`;

    fetchActiveThemes()
      .then((themes) => {
        const renderFiltered = (keyword = "") => {
          const q = keyword.trim().toLowerCase();
          const list = q
            ? themes.filter(t => t.nama_tema.toLowerCase().includes(q) || t.tema_id.toLowerCase().includes(q))
            : themes;

          if (countEl) {
            countEl.textContent = `${list.length} Tema Tersedia`;
          }

          if (list.length === 0) {
            gridEl.innerHTML = `
              <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200 p-6">
                <p class="text-sm font-bold text-[#142a4f]">Belum ada tema yang cocok</p>
                <p class="text-xs text-slate-500 mt-1">Pastikan tema sudah disimpan lewat <b>Theme Manager &rarr; Simpan Tema &amp; Sync Katalog</b>.</p>
              </div>
            `;
            return;
          }

          gridEl.innerHTML = list.map((t) => {
            const previewUrl = `undangan.html?tema=${encodeURIComponent(t.tema_id)}`;
            const orderMsg = encodeURIComponent(`Halo Admin kawhen.my.id, saya ingin memesan undangan digital dengan kode tema: *${t.tema_id}* (${t.nama_tema})`);
            const waOrderUrl = `https://wa.me/${ADMIN_WA}?text=${orderMsg}`;
            const builderUrl = `builder.html?tema=${encodeURIComponent(t.tema_id)}`;

            const bgStyle = t.bg_preview
              ? `background-image:url('${t.bg_preview}'); background-size:cover; background-position:center;`
              : `background-color:#faf7f2;`;

            return `
              <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition">
                <div style="${bgStyle}" class="relative h-64 w-full flex flex-col items-center justify-center p-4 overflow-hidden border-b border-slate-100">
                  <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#142a4f] text-white text-[10px] font-bold uppercase tracking-wider shadow">
                    ${t.tema_id}
                  </span>
                  ${t.thumbnail
                    ? `<img src="${t.thumbnail}" alt="${t.nama_tema}" class="max-h-44 w-auto object-contain mix-blend-multiply drop-shadow" />`
                    : `<div class="w-28 h-40 rounded-full border-2 border-dashed border-[#142a4f]/30 flex items-center justify-center text-[11px] font-semibold text-[#142a4f]/60">Preview Tema</div>`
                  }
                </div>

                <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 class="font-bold text-sm text-[#142a4f]">${t.nama_tema}</h3>
                    <p class="text-[11px] text-slate-500 mt-0.5">Kode: <code>${t.tema_id}</code></p>
                  </div>

                  <div class="grid grid-cols-2 gap-2 pt-1">
                    <a href="${previewUrl}" target="_blank" class="py-2 px-3 rounded-xl border border-[#142a4f] text-[#142a4f] hover:bg-slate-50 text-xs font-bold text-center flex items-center justify-center gap-1.5">
                      <i class="fa-solid fa-eye"></i> Preview
                    </a>
                    ${mode === "admin"
                      ? `<a href="${builderUrl}" class="py-2 px-3 rounded-xl bg-[#142a4f] hover:bg-[#1e3a66] text-white text-xs font-bold text-center flex items-center justify-center gap-1.5">
                          <i class="fa-solid fa-pen-to-square"></i> Buat Klien
                        </a>`
                      : `<a href="${waOrderUrl}" target="_blank" class="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold text-center flex items-center justify-center gap-1.5">
                          <i class="fa-brands fa-whatsapp"></i> Pesan
                        </a>`
                    }
                  </div>
                </div>
              </div>
            `;
          }).join("");
        };

        renderFiltered("");
        if (searchEl) {
          searchEl.addEventListener("input", (e) => renderFiltered(e.target.value));
        }
      })
      .catch((err) => {
        gridEl.innerHTML = `<div class="col-span-full text-center py-10 text-xs text-rose-600 font-semibold">${err.message}</div>`;
      });
  }

  window.KawhenCatalog = { renderCatalogGrid, fetchActiveThemes };
})();
