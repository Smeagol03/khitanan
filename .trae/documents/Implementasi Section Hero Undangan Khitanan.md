## Konteks Proyek

* Stack: `React + Vite + Tailwind v4` (terkonfigurasi via `@tailwindcss/vite` dan `src/index.css` mengimpor `tailwindcss`).

* File awal: `src/App.jsx:1-8` saat ini hanya menampilkan teks placeholder.

## Tujuan Hero

* Menyampaikan inti undangan: nuansa islami, nama anak, tanggal/waktu/lokasi, dan ajakan aksi.

* Visual hangat: hijau–emas, pola geometris islami halus, siluet masjid tipis.

## Desain & Konten

* Warna: hijau (`emerald`/`green`) sebagai dasar, aksen emas (`amber`/`yellow`) untuk elemen kecil.

* Tipografi:

  * Baris pembuka: "Bismillahirrahmanirrahim" atau salam.

  * Judul: "Undangan Khitanan".

  * Nama anak: fokus utama (ukuran terbesar).

  * Detail: tanggal, waktu, lokasi.

* Ornamen:

  * Background gradient lembut + overlay pola geometris (SVG inline, opacity rendah).

  * Hiasan sudut kecil (motif arabesque) agar tetap ringan.

* CTA:

  * "Buka Undangan" (scroll ke section berikut, mis. `#detail`).

  * "Lihat Lokasi" (tautan `mapsUrl`).

## Struktur Markup

* `section` dengan `role="banner"`, `min-h-screen`, layout center (`flex`, `items-center`, `justify-center`).

* Wrapper konten: max-width, padding responsif (`px-6 sm:px-8`), teks terpusat di mobile dan rata tengah/kanan sesuai tema jika diinginkan.

* Hierarki heading yang benar: `h1` untuk nama anak, `h2` untuk "Undangan Khitanan".

## Implementasi Teknis

* Buat komponen `Hero` (opsi A: langsung di `src/App.jsx`; opsi B: `src/sections/Hero.jsx`) mengikuti pola Tailwind v4.

* Background:

  * `bg-gradient-to-b from-emerald-50 to-emerald-100` + overlay SVG pola (inline) dengan `absolute inset-0 opacity-10 pointer-events-none`.

* Konten utama:

  * Teks: salam, judul, nama anak, detail acara.

  * Tombol: primary (emerald) + outline (emas), fokus ring untuk aksesibilitas.

  * foto (sementara pakai placeholder)

* Responsif: skala font (`text-2xl → text-5xl`), grid/stack yang adaptif (`sm`, `md`).

* Animasi ringan: `fade-in` dan `slide-up` via keyframes di `src/index.css` (kelas utilitas `animate-fade-in` hanya diterapkan pada `motion-safe`).

* Aksesibilitas: kontras warna memadai, `aria-label` pada tombol, `sr-only` untuk teks tambahan bila perlu.

## Data & Konfigurasi

* Tambah `src/data/event.js` berisi:

  * `childName`, `date` (format lokal ID), `time`, `location`, `mapsUrl`.

* Import data di `Hero` agar konten mudah diubah tanpa menyunting markup.

## Perubahan File

* Perbarui `src/App.jsx` untuk me-render `<Hero />` menggantikan placeholder (`src/App.jsx:1-8`).

* (Opsional) Tambah `src/sections/Hero.jsx` untuk menjaga struktur rapi.

* Tambah utilitas animasi di `src/index.css` bila dipakai.

## Verifikasi

* Jalankan dev server dan cek:

  * Responsivitas di mobile → desktop.

  * Kontras warna dan fokus states.

  * Tautan `mapsUrl` bekerja.

* Quick check dengan Lighthouse/Axe untuk aksesibilitas dasar.

## Sketsa Markup (ringkas)

* Section hero berlapis:

  * Layer 1: gradient background.

  * Layer 2: pola SVG overlay (opacity rendah).

  * Layer 3: konten terpusat berisi salam, judul, nama, detail, tombol.

Setelah Anda konfirmasi, saya akan mengimplementasikan hero di `src/App.jsx` (atau memisahkan ke `src/sections/Hero.jsx` sesuai preferensi), menambahkan data acara dan utilitas animasi seperlunya, lalu memverifikasi tampilannya di dev server.
