DSP FORM FIELD BREAK - V5 PERBAIKAN TANGGAL RENCANA

PERUBAHAN
- Jadwal / jatuh tempo sekarang menjadi kolom teks opsional.
- Kalender rentang tanggal dipindahkan ke bagian Rencana Pelaksanaan Cuti/Izin.
- Tanggal kembali bekerja otomatis satu hari setelah tanggal selesai rencana pelaksanaan.
- PDF dan data Spreadsheet mengikuti pemetaan baru tersebut.
- Logo tunggal DSP, tema biru muda/siang dan navy/malam tetap dipertahankan.
- Perbaikan simbol centang PDF dari V4 tetap dipertahankan.

PENTING: PEMBARUAN APPS SCRIPT
Karena nama dan posisi field yang dikirim berubah, Code.gs juga diperbarui.
1. Buka Spreadsheet Field Break > Extensions > Apps Script.
2. Ganti seluruh isi Code.gs dengan Code.gs yang ada di paket V5.
3. Token sudah disamakan dengan config.js: DSP-FIELDBREAK-2026-RAHASIA-01.
4. Klik Save.
5. Pilih Deploy > Manage deployments > Edit (ikon pensil) > Version: New version > Deploy.
6. Gunakan URL /exec deployment yang sama; jika URL berubah, perbarui config.js.

PENTING: FUNGSI setupFieldBreak PADA V5 TIDAK MENGHAPUS RIWAYAT DATA.
Menjalankannya hanya memperbarui judul kolom dan formula dashboard. Jangan gunakan Code.gs lama yang menjalankan clear() pada sheet.

PEMASANGAN APLIKASI
1. Ekstrak ZIP V5.
2. Upload seluruh isi folder ke Vercel menggantikan file aplikasi lama.
3. Pertahankan config.js dan aset logo/ikon.
4. Refresh aplikasi dengan cache baru.

ALUR TANGGAL
- Jadwal/jatuh tempo sekarang: opsional, input teks.
- Rencana pelaksanaan: pilih tanggal mulai dan tanggal selesai melalui kalender.
- Bekerja kembali: otomatis satu hari setelah tanggal selesai rencana.

CATATAN
Aplikasi mengirim data melalui fetch no-cors, sehingga browser tidak dapat membaca konfirmasi Apps Script. Setelah pengujian pertama, periksa baris baru pada sheet departemen yang dipilih sebelum digunakan operasional.


VERSI 6 - PERBAIKAN TATA LETAK PDF
- Ukuran teks PDF diperbesar agar lebih mudah dibaca.
- Setiap isian dibatasi pada lebar kolomnya agar tidak menimpa garis/kolom berikutnya.
- Teks panjang otomatis menyesuaikan ukuran secara proporsional dan tetap satu baris.
- Tanggal rencana dan tanggal kembali tetap berada pada baris masing-masing.
- Cache service worker diperbarui agar browser mengambil file versi baru.

Pemasangan: unggah seluruh isi ZIP ini untuk menggantikan file aplikasi di Vercel. Code.gs dan deployment Apps Script tidak perlu diubah untuk perbaikan tata letak PDF ini.


V7: Template PDF diganti menggunakan file resmi DSP-F-HR-011 - Form Meninggalkan Pekerjaan.pdf (Letter 612x792 pt). Koordinat pengisian PDF disesuaikan dengan template baru.


VERSI 12 - SIGNATURE STUDIO
- Tiga metode tanda tangan: gambar langsung, ambil dari kamera, dan unggah gambar dari perangkat.
- Foto tanda tangan diproses lokal di browser: latar belakang putih/terang dibuat transparan, area tanda tangan dipotong otomatis, dan pratinjau ditampilkan sebelum PDF dibuat.
- Gambar tanda tangan tidak dikirim ke layanan penghapus background eksternal.
- Tanda tangan transparan dimasukkan ke area tanda tangan pemohon pada PDF.
- Nama singkat pemohon dan tanggal DD/MM/YYYY digeser lebih ke kanan agar tidak menimpa label.

PEMASANGAN V12
1. Ekstrak ZIP V12.
2. Upload seluruh isi folder ke project Vercel, menggantikan file aplikasi sebelumnya.
3. Jangan mengganti config.js: endpoint Apps Script dan token yang sudah ada dipertahankan.
4. Code.gs dan deployment Apps Script tidak perlu diubah.
5. Buka ulang aplikasi / refresh. Pastikan kamera diizinkan jika memakai fitur kamera.

CATATAN KAMERA & FOTO
- Akses kamera membutuhkan HTTPS (Vercel sudah menggunakan HTTPS) dan izin kamera dari browser.
- Untuk hasil terbaik, tulis tanda tangan dengan tinta hitam/biru tua di kertas putih, ambil foto dengan cahaya merata, tanpa bayangan kuat.
- Penghapusan background otomatis menganggap latar belakang putih/terang. Periksa pratinjau sebelum mengajukan; hasil foto dengan latar gelap/bercorak mungkin perlu diulang.
