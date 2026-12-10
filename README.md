# Down2Earth (Vue 3 + Vite)

## Menjalankan
1. Install Node.js 18+ (https://nodejs.org)
2. `npm install`
3. `npm run dev`  → buka alamat yang muncul (biasanya http://localhost:5173)

## Mengedit konten (tanpa menyentuh layout)
Semua teks, foto, link, statistik, menu, dan kuis ada di **`src/data/siteData.js`**.
- Foto: isi `img` dengan URL, atau taruh file di folder `public/` lalu tulis `"/nama-file.jpg"`.
- Menambah foto/menu/statistik: salin satu baris lalu ubah isinya.
- Placeholder `[...]` diganti dengan data asli.

## Struktur
- `src/styles/main.css`   → warna & gaya (variabel warna di `:root`)
- `src/components/*.vue`  → satu file per section (Hero, Trio, Quiz, Gallery, Growth, Collab, Footer)
- `src/App.vue`           → urutan section. Tambah section baru: buat komponen, impor, lalu taruh di `<main>`.
- Menu baru: tambah item di `nav` pada siteData + `id` yang sama pada section-nya.

## Publish
`npm run build` → folder `dist/` siap di-upload ke Netlify, Vercel, atau GitHub Pages.
