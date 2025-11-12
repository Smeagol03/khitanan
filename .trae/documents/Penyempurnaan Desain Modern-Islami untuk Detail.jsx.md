## Tujuan

- Memperkuat nuansa islami yang elegan dengan gaya modern, tanpa berlebihan.
- Memastikan aksesibilitas, responsivitas, dan keterbacaan yang baik.

## Gaya Visual

- Palet: hijau emerald (utama) dengan aksen emas/amber minimal.
- Tipografi: heading tegas, body nyaman dibaca; opsional font kaligrafi untuk ornamen (tidak dipakai untuk teks utama).
- Ornamen: SVG kaligrafi dekoratif di sudut dengan `opacity` rendah dan `aria-hidden`.
- Kesan modern: glassmorphism pada kartu (transparansi + blur ringan), bayangan lembut.

## Layout & Konten

- Header: judul “Detail Acara” dan deskripsi singkat.
- Kartu 2 kolom: “Tanggal & Waktu” dan “Lokasi”, ikon garis sederhana.
- CTA: tombol “Lihat di Maps” dengan fokus ring dan ikon kecil.
- Ucapan penutup di bawah, lebar maksimal agar tetap nyaman dibaca.

## Perubahan Teknis (Detail.jsx)

- Perbaikan utilitas gradient: ganti `bg-linear-to-b` → `bg-gradient-to-b` di `src/sections/Detail.jsx:7-10`.
- Semantik aksesibilitas:
  - Tambahkan `role="region"` pada `<section>` dan `aria-labelledby="detail-title"`.
  - Tambahkan `id="detail-title"` pada `<h2>` `src/sections/Detail.jsx:42`.
  - Pastikan SVG ornamen memiliki `aria-hidden="true"` (sudah ada) dan tidak mengganggu navigasi.
- Responsivitas:
  - Gunakan `scroll-mt-24` pada `<section id="detail">` bila ada header sticky (opsional), untuk anchor scroll yang nyaman.
  - Pastikan grid `md:grid-cols-2` dengan gap cukup dan padding responsif.
- Performansi:
  - SVG sederhana (tanpa filter berat), ukuran w/h moderat; blur ringan (`backdrop-blur`) tetap dipakai.

## Opsional (Index.css)

- Tambah utilitas `scroll-behavior: smooth` (kelas CSS atau gunakan `scroll-smooth` Tailwind pada `html`/kontainer) agar anchor `#detail` terasa halus.

## Verifikasi

- Cek anchor scroll dari tombol “Buka Undangan” (Hero) ke `#detail`.
- Cek kontras warna, fokus ring tombol, dan perilaku responsif mobile → desktop.
- Pastikan tidak ada error linter dan dev server berjalan baik.

Setelah Anda setujui, saya akan melakukan perbaikan utilitas gradient, menambah atribut aksesibilitas, dan (opsional) utilitas `scroll-smooth`, lalu memverifikasi tampilan di preview.