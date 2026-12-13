DSP FORM FIELD BREAK - V3 BLUE BRAND

ISI PAKET
- index.html: aplikasi web mobile-first
- FORM FIELD BREAK.pdf: template resmi DSP/F/HR/011 yang diunggah
- config.js: tempat URL Apps Script dan token
- Code.gs: backend Google Apps Script untuk menyimpan pengajuan ke sheet departemen
- manifest.json, sw.js, icon-192.png, icon-512.png: PWA dan ikon
- TEMPLATE_REKAP_FIELD_BREAK.xlsx: contoh workbook dengan DASHBOARD + 9 sheet departemen

DEPARTEMEN
GENERAL AFFAIR, HR, SHE, LOGISTIK, OPERATIONAL, MOBILE PLANT, FIXED PLANT, POWER PLANT, INFRASTRUKTUR.

INTEGRASI APPS SCRIPT
URL Web App sudah dimasukkan ke config.js. Token yang digunakan: DSP-FIELDBREAK-2026-RAHASIA-01. Pastikan Code.gs di Apps Script menggunakan token yang sama. Jika Code.gs sudah diubah setelah deployment, lakukan Deploy > Manage deployments > Edit > New version > Deploy.

PANDUAN PEMASANGAN
1. Buat Google Spreadsheet baru khusus DSP FIELD BREAK.
2. Salin ID spreadsheet dari URL (bagian di antara /d/ dan /edit).
3. Buka Extensions > Apps Script, tempel isi Code.gs.
4. Ganti SPREADSHEET_ID dan API_TOKEN di Code.gs.
5. Jalankan setupFieldBreak sekali dari editor Apps Script, lalu izinkan akses. Fungsi ini membuat DASHBOARD dan 9 sheet departemen.
6. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone (sesuaikan kebijakan perusahaan).
7. URL Web App sudah terpasang pada config.js.
8. Samakan token di config.js dan Code.gs.
9. Upload semua file paket ke hosting aplikasi (mis. GitHub Pages). Pertahankan nama file dan letakkan PDF template di folder yang sama dengan index.html.

ALUR
- Pilih departemen untuk menentukan sheet tujuan.
- Kolom identitas dan detail lainnya dapat dikosongkan; departemen wajib dipilih agar rute rekap benar.
- Rentang tanggal mulai-selesai mengisi tanggal kembali otomatis sehari setelah tanggal selesai.
- Pemohon menandatangani di aplikasi.
- PDF dibuat dari template resmi. Pengguna memilih WhatsApp melalui menu berbagi iPhone/Android, lalu mengirimkannya ke atasan.
- Bila nomor WA atasan tidak diisi, menu berbagi tetap dapat dipakai untuk memilih penerima secara manual.

BATASAN PROTOTIPE
- Tombol submit mengirim data ke Apps Script menggunakan fetch no-cors. Browser tidak dapat membaca balasan server, jadi setelah pengajuan uji pertama, periksa langsung apakah baris muncul pada sheet departemen. Jangan menganggap tersimpan sampai diverifikasi.
- PDF otomatis dibuat lokal dari template. Tombol WhatsApp membuka menu berbagi perangkat; pengguna tetap memilih kontak/grup dan menekan Kirim.
- Posisi overlay teks dan tanda tangan PDF perlu diuji cetak pada perangkat pengguna sebelum dipakai sebagai dokumen terkendali. Template asli tidak diubah.
- Token di frontend cocok untuk prototipe internal, bukan keamanan tingkat produksi. Batasi akses aplikasi dan pertimbangkan autentikasi tambahan sebelum operasional luas.


IDENTITAS DAN TAMPILAN V3
- Nama aplikasi dan judul layar: DSP FORM FIELD BREAK.
- Header hanya menampilkan satu logo perusahaan (DSP_LOGO.png), tidak ada emblem kedua.
- Tema siang menggunakan biru muda terang; tema malam menggunakan biru navy. Tombol pergantian tema tetap tersedia.
- Setelah memperbarui hosting, refresh cache. Untuk ikon Home Screen iPhone, hapus shortcut lama lalu tambahkan ulang dari Safari.
