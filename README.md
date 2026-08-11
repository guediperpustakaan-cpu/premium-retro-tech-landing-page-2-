# REKAM — Teknologi Retro Untuk Generasi Scroll

Web app landing page untuk REKAM, brand teknologi retro (walkman, kamera analog, handheld game, keyboard mekanik) yang dirancang untuk remaja yang pengen fokus, estetik, dan nggak ikut arus.

## Tech Stack

- **React 19** — UI library
- **TypeScript** — type safety
- **Vite** — build tool & dev server
- **Tailwind CSS v4** — utility-first styling
- **@tailwindcss/vite** — Tailwind Vite plugin

## Getting Started

### Prerequisites

- Node.js >= 18
- npm (atau pnpm / yarn)

### Install & Run

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── index.css
    └── App.tsx
```

## Fitur

- Hero section dengan animasi parallax mouse
- Product showcase dengan tab interaktif (4 varian REKAM)
- Filosofi & benefit section dengan scroll reveal
- Testimonials grid
- Pricing section (Starter, Duo Focus Kit, Archive Bundle)
- FAQ accordion
- Floating donation widget (Trakteer-style) dengan pilihan nominal & QR Code
- Tombol download source code
- Mobile-first responsive design

## Floating Donation Widget

Widget floating di pojok kanan bawah menampilkan:

- Pesan: *"Web app ini gratis & bebas iklan. Kopi kecil, server tetap jalan"*
- Pilihan nominal traktiran mulai dari **Rp6.000** dan kelipatannya
- QR Code placeholder untuk pembayaran langsung di web app
- Link ke Trakteer untuk traktir via platform resmi
- Tombol **Download Source Code**

> Catatan: Untuk menghubungkan widget ke akun Trakteer Anda, ganti URL `https://trakteer.id/perpus_opera/donate?amount=...` dengan URL donasi Anda sendiri.

## Customization

Edit konten utama di `src/App.tsx`:

- `PRODUCTS` — data produk
- `TESTIMONIALS` — data testimoni
- `FAQS` — data FAQ
- Floating widget — bagian akhir komponen `App`

Ganti warna utama dan font di tag `<style>` di dalam `src/App.tsx`.

## Browser Support

- Chrome / Edge (Chromium) terbaru
- Firefox terbaru
- Safari terbaru

## Kontribusi

Ini adalah project open source. Jika ingin berkontribusi:

1. Fork repo ini
2. Buat branch baru (`git checkout -b feature/namafitur`)
3. Commit perubahan (`git commit -m 'feat: tambah fitur xyz'`)
4. Push ke branch (`git push origin feature/namafitur`)
5. Buka Pull Request

## License

MIT License — bebas dipakai, dimodifikasi, dan didistribusikan.

---

**Open Source by MZF — 2026**
