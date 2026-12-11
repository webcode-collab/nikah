import json
import itertools
import os

layouts = [
    {"id": "split-classic", "name": "Split Screen Klasik"},
    {"id": "split-arch", "name": "Split Screen Kubah"},
    {"id": "split-card", "name": "Split Screen Kartu"},
    {"id": "full-center", "name": "Full Screen Tengah"}
]

palettes = [
    {"code": "maroon-gold", "cat": "Adat & Mewah", "bg": "#3B0A11", "surface": "#FFFDF9", "primary": "#7A1C24", "accent": "#D4AF37", "text": "#2B181A"},
    {"code": "sage-cream", "cat": "Floral & Rustic", "bg": "#2F4538", "surface": "#F7F9F7", "primary": "#4A6B56", "accent": "#B5945B", "text": "#1E2D24"},
    {"code": "navy-silver", "cat": "Modern & Elegan", "bg": "#0F1E36", "surface": "#F8FAFC", "primary": "#1E3A5F", "accent": "#94A3B8", "text": "#0F172A"},
    {"code": "terracotta-sand", "cat": "Rustic & Boho", "bg": "#5C2C1D", "surface": "#FDF8F5", "primary": "#A64B2A", "accent": "#D99B66", "text": "#3A1C12"},
    {"code": "emerald-gold", "cat": "Islami & Mewah", "bg": "#082F26", "surface": "#F4FBF8", "primary": "#0F5132", "accent": "#C9A227", "text": "#0B251E"},
    {"code": "dusty-rose", "cat": "Floral & Romantis", "bg": "#4A2532", "surface": "#FFF8FA", "primary": "#9E4764", "accent": "#D49B7E", "text": "#331821"},
    {"code": "royal-black", "cat": "Eksklusif & Gelap", "bg": "#111111", "surface": "#1C1C1C", "primary": "#D4AF37", "accent": "#F3E5AB", "text": "#F5F5F5"},
    {"code": "sky-pastel", "cat": "Minimalis & Cerah", "bg": "#2B4C65", "surface": "#F5FAFD", "primary": "#4A7C9B", "accent": "#E0A96D", "text": "#1B3244"},
    {"code": "lavender-mist", "cat": "Floral & Romantis", "bg": "#35284C", "surface": "#FAF8FF", "primary": "#6B4E9B", "accent": "#C792DF", "text": "#231A33"},
    {"code": "chocolate-mocca", "cat": "Adat & Klasik", "bg": "#362216", "surface": "#FCF9F6", "primary": "#6F4E37", "accent": "#C59B6D", "text": "#26170E"}
]

fonts = [
    {"code": "vibes-playfair", "title": "Great Vibes", "body": "Playfair Display"},
    {"code": "alex-montserrat", "title": "Alex Brush", "body": "Montserrat"},
    {"code": "sacramento-lora", "title": "Sacramento", "body": "Lora"},
    {"code": "cinzel-poppins", "title": "Cinzel Decorative", "body": "Poppins"},
    {"code": "parisienne-cormorant", "title": "Parisienne", "body": "Cormorant Garamond"},
    {"code": "allura-quicksand", "title": "Allura", "body": "Quicksand"}
]

ornaments = [
    {"code": "floral-corner", "label": "Bunga Sudut", "particle": "petals"},
    {"code": "gold-frame", "label": "Bingkai Emas", "particle": "sparkles"},
    {"code": "islamic-arch", "label": "Ornamen Islami", "particle": "stars"},
    {"code": "javanese-gunungan", "label": "Gunungan Adat", "particle": "leaves"},
    {"code": "minimal-line", "label": "Garis Minimalis", "particle": "none"}
]

animations = ["fade-up", "zoom-in"]

templates = {}
idx = 1

for layout, pal, font, orn, anim in itertools.product(layouts, palettes, fonts, ornaments, animations):
    tpl_id = f"{pal['code']}-{orn['code']}-{idx:04d}"
    templates[tpl_id] = {
        "id": tpl_id,
        "name": f"{pal['cat']} #{idx:04d}",
        "category": pal["cat"],
        "layout": layout["id"],
        "layout_label": layout["name"],
        "colors": {
            "bg": pal["bg"],
            "surface": pal["surface"],
            "primary": pal["primary"],
            "accent": pal["accent"],
            "text": pal["text"]
        },
        "fonts": {
            "title": font["title"],
            "body": font["body"]
        },
        "ornament": orn["code"],
        "ornament_label": orn["label"],
        "particle": orn["particle"],
        "animation": anim
    }
    idx += 1

os.makedirs("data", exist_ok=True)
with open("data/templates.json", "w", encoding="utf-8") as f:
    json.dump(templates, f, ensure_ascii=False, separators=(",", ":"))

demo_data = {
    "template_id": "maroon-gold-floral-corner-0001",
    "groom": {
        "nickname": "Andi",
        "fullname": "Andi Pratama, S.Kom.",
        "parents": "Putra pertama dari Bapak H. Sudirman & Ibu Hj. Aminah",
        "instagram": "@andipratama"
    },
    "bride": {
        "nickname": "Siti",
        "fullname": "Siti Rahmawati, S.Pd.",
        "parents": "Putri kedua dari Bapak Drs. Ahmad Fauzi & Ibu Nurhayati",
        "instagram": "@sitirahmawati"
    },
    "quote": "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya. (QS. Ar-Rum: 21)",
    "events": [
        {
            "title": "Akad Nikah",
            "date": "2026-12-27",
            "date_display": "Minggu, 27 Desember 2026",
            "time": "08.00 - 10.00 WIB",
            "venue": "Masjid Agung Al-Falah",
            "address": "Jl. Merdeka No. 45, Kota Pusat",
            "maps_url": "https://maps.google.com/?q=-6.200000,106.816666"
        },
        {
            "title": "Resepsi Pernikahan",
            "date": "2026-12-27",
            "date_display": "Minggu, 27 Desember 2026",
            "time": "11.00 - 15.00 WIB",
            "venue": "Grand Ballroom Hotel Nusantara",
            "address": "Jl. Jenderal Sudirman Kav. 12",
            "maps_url": "https://maps.google.com/?q=-6.200000,106.816666"
        }
    ],
    "photos": {
        "cover": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
        "groom": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
        "bride": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
        "gallery": [
            "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=700&q=80"
        ]
    },
    "gifts": [
        {"bank": "Bank BCA", "number": "1234567890", "holder": "Andi Pratama"},
        {"bank": "Bank Mandiri", "number": "0987654321", "holder": "Siti Rahmawati"}
    ],
    "music_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
}

with open("data/demo.json", "w", encoding="utf-8") as f:
    json.dump(demo_data, f, indent=2, ensure_ascii=False)

with open("clients/andi-siti.json", "w", encoding="utf-8") as f:
    json.dump(demo_data, f, indent=2, ensure_ascii=False)

print(f"Berhasil generate {len(templates)} template unik!")
