# Portofolio — Medya Aji Kusuma

Website portofolio pribadi, dibangun dengan React + Vite + Tailwind CSS.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `dist/`, siap di-deploy ke Vercel atau GitHub Pages.

## Struktur project

```
src/
├── components/     # Komponen tiap bagian halaman (Navbar, Hero, dst.)
├── pages/          # Halaman terpisah (misalnya detail studi kasus proyek)
├── data/           # content.js — edit di sini untuk ubah teks/data tanpa sentuh komponen
├── App.jsx         # Merangkai semua komponen jadi halaman utama
└── main.jsx        # Entry point + routing
```

## Yang perlu diisi manual

- `src/data/content.js` — ganti email, LinkedIn, GitHub, dan teks "tentang saya"
- `src/pages/ProjectDetail.jsx` — lengkapi bagian Masalah, Metode, dan Hasil dengan detail asli dari skripsi
- Tambahkan gambar/tangkapan layar aplikasi WDD di folder `public/`, lalu rujuk di `FeaturedProject.jsx` dan `ProjectDetail.jsx`

## Palet warna dan tipografi

| Token | Nilai | Peran |
|---|---|---|
| `ink` | `#101826` | Judul, navbar, tombol utama |
| `paper` | `#F5F6F2` | Latar belakang |
| `steel` | `#3A4552` | Teks isi |
| `spark` | `#E8672B` | Aksen utama (hover, CTA) |
| `arc` | `#1F8A85` | Aksen sekunder (tag, label) |
| `hairline` | `#C7CDD3` | Garis pembatas |

Font: `Barlow Condensed` (judul), `Inter` (isi), `IBM Plex Mono` (label dan tag).
