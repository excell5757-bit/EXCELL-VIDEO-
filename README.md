# Video to Link — Public

Website upload video dan membuat tautan publik untuk ditonton siapa saja.

## Jalankan lokal
1. Install Node.js 18+.
2. Jalankan `npm install`.
3. Jalankan `npm start`.
4. Buka `http://localhost:3000`.

## Agar link bisa dibuka orang lain
Website harus di-deploy ke hosting/server publik dengan HTTPS dan penyimpanan file persisten. Setelah domain/URL hosting tersedia, set environment variable `PUBLIC_BASE_URL` ke alamat situs, misalnya `https://video.domainanda.com` (tanpa garis miring di akhir).

## Catatan penting sebelum dipakai publik
- Upload maksimal 200 MB per video.
- File disimpan di folder `uploads` pada server. Pastikan hosting menyediakan persistent disk dan kapasitas yang cukup; file dapat hilang jika memakai filesystem sementara.
- Ini starter project, belum memiliki akun pengguna, panel admin, penghapusan video, batas kuota per IP, pemindaian malware, atau kebijakan retensi otomatis.
- Untuk penggunaan nyata, tambahkan autentikasi admin/moderasi, rate limiting, batas total penyimpanan, pemindaian file, penghapusan konten, backup, dan CDN/object storage.
- Siapa pun yang memperoleh link dapat menonton. Jangan unggah video pribadi atau konten tanpa izin.
