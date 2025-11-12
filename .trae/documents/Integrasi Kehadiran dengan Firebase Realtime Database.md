## Tujuan

* Menyimpan input form Kehadiran (nama + status hadir) ke Firebase Realtime Database pada path `kehadiran`.

* Menampilkan daftar konfirmasi kehadiran sebagai card di bawah form.

* Menyederhanakan form: hapus field email, hanya nama dan kehadiran.

## Perubahan Teknis

* `src/firebase.js`:

  * Ekspor `app` dan `db` (Realtime Database) agar bisa dipakai di komponen.

  * Import API modular: `getDatabase`.

* `src/sections/Kehadiran.jsx`:

  * Ganti gradient util ke `bg-gradient-to-b` agar konsisten.

  * State: `name`, `attendance`, `entries`, `loading`, `error`.

  * Submit: validasi, push `{ name, attendance, createdAt: serverTimestamp() }` ke `kehadiran`. dan untuk id nya pakai dari nama

  * Subscribe: `onValue(query(ref(db, 'kehadiran'), orderByChild('createdAt'), limitToLast(50)))` untuk menampilkan data terbaru.

  * Render card list: nama, status (badge warna), waktu (format dari `createdAt`).

  * Aksesibilitas: fokus ring pada tombol, teks terdeskripsi.

  * tambahkan juga tombol hapus pada card kehadiran yang ditampilkan

## Validasi

* Pastikan tidak ada error linter dan performa tetap baik.

Setelah Anda setujui, saya akan mengimplementasikan perubahan pada `firebase.js` dan `Kehadiran.jsx`, lalu memverifikasi di preview.
