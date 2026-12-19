# 🐲 LingYu HSK — Web App Belajar Bahasa Mandarin (HSK 1–6)

Aplikasi web interaktif belajar Bahasa Mandarin dari **HSK 1 hingga HSK 6** (total **5.456 kata** & **1.800 karakter Hanzi**), dilengkapi latihan susun kalimat, pendengaran (*Listening*), berbicara dengan pengenalan suara (*Speaking*), **Papan Tulis Goresan Hanzi (米字格)** dengan koreksi otomatis, serta **Ujian Lompat Level HSK**.

---

## Cara Hosting Sendiri

### Opsi 1: Hosting Instan Tanpa Build (cPanel / Netlify Drop / Cloudflare Pages / Shared Hosting)
Folder **`dist/`** di dalam proyek ini sudah ter-build menggunakan path relatif (`./`), sehingga bisa langsung di-upload ke mana saja:
- **Netlify Drop / Cloudflare Pages:** Cukup seret (*drag & drop*) isi folder `dist/` (atau gunakan file `lingyu-hsk-siap-upload-dist.zip`).
- **cPanel / Shared Hosting:** Upload seluruh isi folder `dist/` (`index.html` dan folder `assets/`) ke dalam `public_html` atau subfolder apa pun.

### Opsi 2: Deploy via GitHub / Vercel / Netlify (Otomatis Build)
1. Upload isi proyek ini (tanpa `node_modules`) ke repositori GitHub, atau import langsung di Vercel / Netlify.
2. Pengaturan Build:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### Menjalankan di Komputer Lokal
```bash
npm install
npm run dev
```
