# Desa Sukamaju

Portal publik dan panel admin Desa Sukamaju.

## Yang perlu diganti saat memakai Firebase

- Ganti fungsi pada `src/lib/auth.ts` dengan Firebase Authentication.
- Ganti fungsi pada `src/lib/db.ts` dengan Firestore calls.
- Pastikan peran admin diverifikasi di server menggunakan custom claims, bukan hanya dari browser.
- Pindahkan data contoh pada `src/lib/mockData.ts` ke koleksi Firestore.

## Yang perlu diganti saat memakai Cloudflare R2

- Ganti `src/lib/api.ts` dengan endpoint `/api/upload-url` yang membuat URL upload sementara.
- Endpoint harus memeriksa tipe dan ukuran file sebelum membuat URL.
- Upload file ke URL yang dikembalikan, lalu simpan URL publik atau key file pada Firestore.
- Jangan menaruh access key R2 atau rahasia server di kode browser.

Saat ini autentikasi, agenda, pengaduan, dan upload masih berjalan sebagai mock lokal agar alur aplikasi dapat dicoba tanpa layanan eksternal.
