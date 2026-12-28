# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Portal Ekonomi & UMKM Kelurahan Gunung Lingai (Nama Resmi: TBD)

**STATUS: DRAFT SEMENTARA**

| | |
| --- | --- |
| **Nama Produk** | Website Informasi Ekonomi, Katalog UMKM, dan Transparansi Dokumen Kelurahan Gunung Lingai |
| **Versi Dokumen** | v0.1 |
| **Disusun oleh** | Tim Pengembang / Mahasiswa (Pengembang) |
| **Untuk** | Kelurahan Gunung Lingai — Ibu Lurah (Klien) |
| **Tanggal** | 15 Desember 2026 |
| **Dokumen Terkait** | Transkrip Diskusi / Notulen Rapat (MoM) – 15 Desember 2026 |

---

# 1. Ringkasan Produk (Overview)

Saat ini, Kelurahan Gunung Lingai (Kecamatan Sungai Pinang, Kota Samarinda) memiliki beragam unit penggerak ekonomi lokal—mulai dari Badan Usaha Milik RT (BUMRT), Kampung Mandiri per RT, UP2K (Usaha Peningkatan Pendapatan Keluarga), Kelompok Tani (Poktan), hingga Bank Sampah—namun informasi dan pemasarannya belum terpusat secara digital. Karena kebijakan digitalisasi pelayanan Pemerintah Kota melarang penempelan spanduk atau pemasangan etalase fisik produk UMKM di dalam ruang pelayanan kelurahan, serta kurang optimalnya pemanfaatan marketplace eksternal (seperti Shopee maupun portal dagang Pemkot yang minim detail kontak produsen), masyarakat luar maupun pembeli kesulitan mengetahui potensi ekonomi dan menghubungi langsung pelaku usaha di tiap RT.

Solusi yang akan dibangun adalah sebuah website portal informasi ekonomi dan katalog digital UMKM tingkat kelurahan berbasis profil dan direktori terstruktur (non-transaksi langsung). Sistem ini akan memuat halaman Beranda, Profil Kelurahan dan Pejabat Struktural, dokumen transparansi PPID (Renstra, Renja, dan Maklumat Pelayanan), repositori SK dan MoU kelembagaan ekonomi, serta direktori profil dan katalog produk per RT lengkap dengan peta persebaran UMKM, Nomor Induk Berusaha (NIB), dan kontak penanggung jawab (ketua kelompok) agar pembeli maupun pihak pemberi bantuan dapat terhubung langsung dengan tangan pertama.

# 2. Tujuan & Sasaran (Goals)

- Memusatkan informasi potensi ekonomi, profil usaha, dan katalog produk UMKM Kelurahan Gunung Lingai dalam satu portal digital sesuai arahan digitalisasi pelayanan publik.
- Menghubungkan calon pembeli dan mitra secara langsung dengan ketua kelompok/pelaku usaha (tangan pertama) melalui pencantuman kontak penanggung jawab dan alamat RT tanpa perantara atau potongan biaya admin marketplace.
- Menyediakan pemetaan pelaku UMKM dan kepemilikan NIB per RT untuk mempermudah verifikasi dan penyaluran bantuan pemerintah/dinas terkait.
- Meningkatkan transparansi tata kelola kelurahan melalui publikasi dokumen perencanaan (Renstra, Renja), Maklumat Pelayanan, serta dasar hukum kelembagaan ekonomi (SK dan MoU).
- Mendokumentasikan serta memublikasikan kegiatan pembinaan UMKM, peluncuran BUMRT, dan upaya pengendalian inflasi daerah (seperti operasi pasar murah dan penanaman cabai).

# 3. Pengguna & Peran (Users & Roles)

- **Pengunjung Publik / Calon Pembeli :** Masyarakat umum (baik warga lokal maupun luar daerah) yang mengakses website untuk melihat profil kelurahan, membaca berita kegiatan ekonomi, menelusuri peta dan katalog produk UMKM per RT, serta menghubungi ketua kelompok usaha melalui kontak yang tertera.
- **Pihak Kelurahan (Ibu Lurah & Perangkat Kelurahan) :** Penyedia data utama (profil pejabat, dokumen PPID, SK, MoU, NIB, foto kegiatan, serta materi berita) yang dikumpulkan melalui Google Drive untuk ditampilkan ke dalam website.
- **Admin / Tim Pengembang (Mahasiswa) :** Pihak yang merancang, membangun, dan menginput seluruh konten, struktur menu, katalog produk, serta pembaruan berita kegiatan dari pihak kelurahan ke dalam sistem website.
- **Ketua Kelompok Usaha / Penanggung Jawab RT :** Perwakilan masing-masing unit usaha (BUMRT, Kampung Mandiri, UP2K, Poktan) yang identitas dan nomor kontaknya dicantumkan sebagai narahubung pemesanan atau koordinasi.

# 4. Ruang Lingkup (Scope)

## 4.1 Termasuk (MVP)

- **Beranda (Home) :** Ringkasan informasi website, rancang bangun/isu strategis pengembangan ekonomi kelurahan, dan cuplikan informasi utama.
- **Profil Kelurahan :** Gambaran umum wilayah, peta wilayah, jumlah penduduk, struktur organisasi, profil 5 pejabat struktural (Lurah dan Kepala Seksi), serta Maklumat Pelayanan.
- **Berita & Kegiatan Ekonomi :** Publikasi dokumentasi kegiatan ekonomi dari periode 2022 (peluncuran perdana BUMRT) hingga pembaruan kegiatan terkini (pembinaan UMKM, bantuan dinas, operasi pasar murah/pengendalian inflasi).
- **PPID (Dokumen Perencanaan & Pelayanan) :** Akses dokumen Rencana Strategis (Renstra) Kecamatan Sungai Pinang 2025–2029 yang mencakup Kelurahan Gunung Lingai, Rencana Kerja (Renja) 2025–2026, serta Maklumat Pelayanan.
- **Repositori SK & MoU :** Daftar dan dokumen legalitas kelembagaan ekonomi meliputi SK BUMRT (beserta AD/ART), SK Kampung Mandiri, SK UP2K, SK Poktan, SK Bank Sampah, serta dokumen MoU dengan dinas terkait (seperti Dinas Perdagangan).
- **Direktori & Katalog Usaha (BUMRT, Kampung Mandiri, UP2K) :** Halaman khusus yang membedakan entitas BUMRT, Kampung Mandiri, dan UP2K, dilengkapi peta UMKM, galeri foto kegiatan dan produk per RT, informasi NIB perorangan, serta tombol/info kontak penanggung jawab tanpa mencantumkan harga mati.

## 4.2 Di Luar Lingkup Awal / Fase Lanjutan

Fitur transaksi pembayaran langsung (checkout/keranjang belanja online), pencantuman daftar harga tetap pada produk, serta penambahan unit budidaya rintisan yang belum panen/belum memiliki SK (seperti budidaya ikan patin yang masih dalam tahap uji coba dan Kelompok Tani Anggrek RT 05 yang berskala sangat kecil) berada di luar lingkup MVP. Rincian pengembangan lanjutan tercantum pada Bab 11.

# 5. Asumsi & Batasan (Assumptions & Constraints)

- **Sistem Bersifat Katalog & Direktori Informasi (Non-Transaksional) :** Website tidak memproses pembayaran online dan sengaja tidak menampilkan harga tetap pada katalog produk untuk menghindari risiko fluktuasi harga pasar maupun variasi harga berdasarkan pesanan khusus (misalnya kerajinan manik-manik). Negosiasi dan transaksi dilakukan langsung melalui kontak person ketua kelompok.
- **Batasan Regulasi Penjualan Komoditas Tertentu :** Untuk komoditas ikan lele hidup di RT 03, terdapat perjanjian (MoU) eksklusif dengan Dinas Perdagangan sehingga tidak boleh dijual bebas ke luar kecuali produk turunannya (seperti nugget lele) atau melalui pembicaraan khusus; website hanya berfungsi menampilkan profil budidaya dan informasi produk yang diizinkan.
- **Alur Pengumpulan Data Menggunakan Google Drive *(Asumsi Teknis Pengembang)* :** Data mentah berupa dokumen SK, MoU, Renstra, foto kegiatan (2022–2026), dan data NIB disuplai oleh pihak kelurahan secara bertahap melalui folder Google Drive yang dibagikan kepada tim pengembang.
- **Pengelolaan Konten Tanpa CMS Kompleks *(Asumsi Teknis Pengembang)* :** Karena timeline pengerjaan berfokus pada masa pengabdian/praktik hingga Februari 2026, website dibangun sebagai portal informasi statis/semi-dinamis yang dikelola oleh tim pengembang berdasarkan materi dari kelurahan, bukan portal mandiri yang diinput langsung oleh masing-masing pelaku UMKM.
- **Tanpa Etalase Fisik di Ruang Pelayanan :** Seluruh tampilan produk UMKM dipusatkan secara digital di website karena adanya larangan penempatan atribut/etalase non-pelayanan di dalam ruang pelayanan kelurahan.

# 6. Kebutuhan Fungsional (Functional Requirements)

## 6.1 Pengunjung — Navigasi & Beranda

| **ID** | **Kebutuhan Fungsional** | **Prioritas** |
| --- | --- | --- |
| **NAV-1** | Pengunjung dapat mengakses menu utama website yang terdiri dari Beranda, Profil Kelurahan, Berita, PPID, SK & MoU, serta Profil/Direktori Usaha. | **Wajib** |
| **NAV-2** | Sistem menampilkan ringkasan tujuan portal ekonomi kelurahan, isu strategis (Astacita dan visi-misi Walikota yang relevan), serta rancang bangun pemberdayaan ekonomi pada halaman Beranda. | **Wajib** |
| **NAV-3** | Sistem menyediakan tautan navigasi cepat (model direktori terpusat) menuju kategori unit usaha seperti Kampung Mandiri, BUMRT, dan UP2K. | **Penting** |

## 6.2 Pengunjung — Profil Kelurahan & Tata Kelola

| **ID** | **Kebutuhan Fungsional** | **Prioritas** |
| --- | --- | --- |
| **PRF-1** | Sistem menampilkan informasi geografis kelurahan, batas wilayah, peta wilayah, dan data jumlah penduduk Kelurahan Gunung Lingai. | **Wajib** |
| **PRF-2** | Sistem menampilkan bagan struktur organisasi kelurahan beserta profil 5 pejabat struktural (Lurah dan para Kepala Seksi) sebagai penanggung jawab wilayah. | **Wajib** |
| **PRF-3** | Sistem menampilkan dokumen atau informasi Maklumat Pelayanan Kelurahan Gunung Lingai. | **Wajib** |

## 6.3 Pengunjung — PPID, SK, & MoU

| **ID** | **Kebutuhan Fungsional** | **Prioritas** |
| --- | --- | --- |
| **DOK-1** | Sistem menampilkan dan menyediakan akses baca/unduh dokumen PPID yang mencakup Renstra Kecamatan Sungai Pinang (2025–2029) dan Renja Kelurahan Gunung Lingai (2025–2026). | **Wajib** |
| **DOK-2** | Sistem menampilkan daftar dokumen legalitas yang dikelompokkan berdasarkan jenisnya, yaitu MoU (kerja sama dinas) dan SK (BUMRT beserta AD/ART, Kampung Mandiri, UP2K, Poktan, dan Bank Sampah). | **Wajib** |
| **DOK-3** | Pengunjung dapat melihat atau mengunduh salinan file SK dan MoU yang telah dipublikasikan. | **Penting** |

## 6.4 Pengunjung — Direktori Unit Usaha & Katalog UMKM

| **ID** | **Kebutuhan Fungsional** | **Prioritas** |
| --- | --- | --- |
| **DIR-1** | Sistem menampilkan penjelasan pembeda antara entitas BUMRT (RT 02, RT 03, RT 08, RT 20, RT 22), Kampung Mandiri per RT (seperti RT 01 manik-manik, RT 02 pertanian talas/jagung/hidroponik, RT 03 budidaya lele/maggot/nugget, RT 05 gula aren & olahan kue), dan UP2K mandiri. | **Wajib** |
| **DIR-2** | Sistem menampilkan Peta UMKM yang memetakan lokasi dan spesialisasi produk ekonomi di tiap-tiap RT. | **Wajib** |
| **DIR-3** | Sistem menampilkan detail profil tiap unit usaha yang berisi nama kelompok/RT, alamat lokasi, galeri foto kegiatan dan produk, keterangan NIB pelaku usaha, serta nama dan kontak penanggung jawab (ketua kelompok). | **Wajib** |
| **DIR-4** | Sistem tidak menampilkan nominal harga tetap pada halaman katalog produk dan mengarahkan pengunjung untuk menghubungi kontak penanggung jawab guna menanyakan harga dan ketersediaan. | **Wajib** |
| **DIR-5** | Sistem menampilkan informasi pendukung ketahanan pangan dan ekonomi keluarga seperti Pekarangan Pangan Lestari (P2L) dan Koperasi/Simpan Pinjam Dasawisma. | **Penting** |

## 6.5 Pengunjung — Berita & Dokumentasi Kegiatan

| **ID** | **Kebutuhan Fungsional** | **Prioritas** |
| --- | --- | --- |
| **BRT-1** | Sistem menampilkan daftar artikel/dokumentasi berita kegiatan ekonomi kelurahan yang mencakup tonggak sejarah peluncuran BUMRT tahun 2022 serta kegiatan terbaru tahun 2026. | **Wajib** |
| **BRT-2** | Sistem menampilkan informasi kegiatan pembinaan UMKM (seperti sosialisasi BPOM, sertifikasi halal, BPTP, kemasan/logo produk), penyaluran bantuan alat dari dinas, dan jadwal/dokumentasi operasi pasar murah pengendalian inflasi. | **Wajib** |

# 7. Alur Pengguna Utama (Key User Flows)

## 7.1 Penelusuran Katalog UMKM & Menghubungi Penanggung Jawab (Happy Path)

1. Pengunjung membuka halaman utama (Beranda) website ekonomi Kelurahan Gunung Lingai.
2. Pengunjung memilih menu **Profil Usaha / Katalog UMKM** atau meninjau **Peta UMKM** untuk melihat pembagian komoditas per RT.
3. Pengunjung memilih salah satu kategori atau wilayah RT (misalnya RT 01 untuk kerajinan manik-manik atau RT 03 untuk olahan nugget lele).
4. Sistem menampilkan halaman detail unit usaha yang memuat foto kegiatan, foto contoh produk, informasi status legalitas/NIB, alamat RT, serta nama ketua kelompok (misalnya Pak Qis untuk RT 03 atau Bu Erna untuk RT 01).
5. Pengunjung mencatat atau menekan kontak penanggung jawab yang tertera untuk menanyakan harga dan melakukan pemesanan langsung di luar sistem.

## 7.2 Pemeriksaan Dokumen Perencanaan & Legalitas (PPID, SK, & MoU)

1. Pengunjung atau pihak instansi mitra membuka website dan memilih menu **PPID** atau **SK & MoU**.
2. Pada menu PPID, sistem menampilkan daftar dokumen perencanaan (Renstra 2025–2029, Renja 2025–2026) dan Maklumat Pelayanan.
3. Pada menu SK & MoU, sistem mengelompokkan dokumen ke dalam bagian **MoU** (kerja sama dinas) dan bagian **SK** (SK BUMRT & AD/ART, SK Kampung Mandiri, SK UP2K, SK Poktan, SK Bank Sampah).
4. Pengunjung memilih dokumen yang ingin ditinjau, dan sistem menampilkan atau mengunduh file dokumen terkait.

## 7.3 Pembaruan Konten & Data oleh Tim Pengembang

1. Pihak Kelurahan (Ibu Lurah) mengunggah dokumen SK, foto kegiatan (2022–2026), data NIB, dan materi berita ke dalam folder Google Drive yang telah disepakati.
2. Tim pengembang memeriksa kelengkapan data dan memverifikasi kategori unit usaha (BUMRT, Kampung Mandiri, atau UP2K) beserta status kesiapannya.
3. Tim pengembang menginput data teks, foto, dan dokumen ke dalam struktur halaman website yang sesuai.
4. Konten tampil pada halaman publik dengan status informasi terkini.

# 8. Model Data (High-Level)

| **Entitas** | **Field Utama** | **Keterangan** |
| --- | --- | --- |
| **pejabat_kelurahan** | `id_pejabat`, `nama_lengkap`, `jabatan`, `foto_url`, `urutan_tampil` | Data 5 pejabat struktural kelurahan (Lurah dan Kepala Seksi). |
| **dokumen_publik** | `id_dokumen`, `judul_dokumen`, `kategori` (PPID / SK / MoU / AD_ART / Maklumat), `sub_kategori`, `tahun`, `file_url` | Menyimpan dokumen Renstra, Renja, Maklumat Pelayanan, SK unit ekonomi, dan MoU. |
| **unit_usaha** | `id_unit`, `nama_unit`, `jenis_entitas` (BUMRT / Kampung_Mandiri / UP2K / Poktan / Bank_Sampah), `nomor_rt`, `alamat`, `deskripsi`, `nama_pj`, `kontak_pj`, `peta_koordinat` | Entitas kelompok/kawasan ekonomi per RT beserta penanggung jawabnya. |
| **produk_umkm** | `id_produk`, `id_unit`, `nama_produk`, `deskripsi_produk`, `foto_produk_url`, `keterangan_khusus`, `[estimasi_harga]` | Daftar komoditas/produk unggulan tiap unit usaha (tanpa harga tetap di MVP). |
| **pelaku_nib** | `id_nib`, `id_unit`, `nama_pelaku`, `nomor_nib`, `jenis_usaha` | Data Nomor Induk Berusaha yang dicatat perorangan di bawah unit/RT terkait. |
| **berita_kegiatan** | `id_berita`, `judul`, `tanggal_kegiatan`, `kategori_kegiatan`, `isi_berita`, `galeri_foto_url` | Dokumentasi launching BUMRT 2022, pembinaan UMKM, dan operasi pasar murah. |

**Catatan:** field dalam `[tanda kurung siku]` merupakan bagian dari fitur usulan/Fase Lanjutan (Bab 11).

# 9. Kebutuhan Non-Fungsional (Non-Functional Requirements)

- **Responsivitas Perangkat :** Website harus dapat diakses dengan tampilan yang rapi dan mudah dibaca baik melalui layar ponsel (mobile) maupun komputer/laptop agar memudahkan masyarakat luar maupun pihak dinas saat menelusuri katalog.
- **Kejelasan Informasi & Aksesibilitas Visual :** Tata letak teks, peta UMKM, galeri foto produk, dan dokumen publik harus disusun secara terstruktur dengan tipografi yang jelas sehingga mudah dipahami oleh berbagai kalangan pengunjung.
- **Keterbukaan & Kepatuhan Regulasi Pemerintah :** Penyajian dokumen PPID, struktur pejabat, dan informasi komoditas harus mematuhi aturan keterbukaan informasi publik serta batasan perjanjian kerja sama kelurahan dengan dinas terkait (seperti pembatasan penjualan bebas lele hidup).
- **Kemudahan Pemeliharaan (Maintainability) :** Struktur kode dan aset media (foto dan dokumen PDF) disusun rapi per folder kategori agar mudah diperbarui secara berkala hingga periode pelaporan selesai.

# 10. Integrasi Pihak Ketiga

| **Layanan** | **Fungsi** | **Catatan** |
| --- | --- | --- |
| **Google Drive** | Media penyimpanan dan pertukaran aset data (dokumen SK, MoU, Renstra, foto kegiatan, data NIB) antara pihak kelurahan dan pengembang. | Digunakan dalam alur kerja penyusunan dan pembaruan konten. |
| **WhatsApp / Telepon (Tautan Kontak)** | Kanal komunikasi langsung antara calon pembeli/mitra dengan ketua kelompok usaha (contact person). | Menggunakan tautan/nomor kontak eksternal tanpa sistem chat internal. |
| **Peta Digital / Google Maps (Embed/Tautan)** | Menampilkan peta wilayah Kelurahan Gunung Lingai dan titik persebaran UMKM per RT. | Opsional / disesuaikan dengan aset peta UMKM yang tersedia dari kelurahan. |

# 11. Fitur Usulan / Fase Lanjutan

- **Integrasi Komoditas Rintisan (Budidaya Ikan Patin & Poktan Anggrek RT 05).** Menambahkan profil dan katalog budidaya ikan patin (saat ini masih tahap awal 3–4 pembudidaya dan belum panen perdana) serta Kelompok Tani Anggrek RT 05 ke dalam direktori Kampung Mandiri/BUMRT setelah unit tersebut berjalan stabil, memiliki hasil panen, dan diterbitkan SK resminya.
- **Pencantuman Kisaran Harga & Katalog Komersial Lanjutan.** Menambahkan informasi kisaran harga atau paket pemesanan pada produk UMKM yang harganya sudah terstandarisasi, melengkapi katalog informasi MVP yang saat ini hanya menampilkan foto dan kontak negosiasi.
- **Panel Admin Mandiri (CMS) untuk Perangkat Kelurahan / Ketua RT.** Menyediakan halaman login khusus bagi staf kelurahan atau ketua kelompok agar dapat mengunggah berita operasi pasar, memperbarui foto produk, dan menambah data NIB secara mandiri tanpa bergantung pada tim pengembang.

# 12. Pertanyaan Terbuka / TBD

- **Nama Resmi Website / Portal :** Belum diputuskan nama merek/portal induk yang mencakup seluruh entitas ekonomi kelurahan (BUMRT, Kampung Mandiri, dan UP2K) — apakah menggunakan istilah seperti *"Galeri Pelangi"*, *"Ekonomi Rakyat Gunung Lingai"*, atau singkatan khusus yang diusulkan pihak kelurahan.
- **Daftar Lengkap Kontak Penanggung Jawab per RT :** Belum tersedia daftar lengkap nama dan nomor telepon/WhatsApp seluruh ketua kelompok di tiap RT (selain beberapa nama yang disebut dalam diskusi seperti Pak Qis di RT 03 dan Bu Erna di RT 01).
- **Data Detail NIB & Dokumen SK/MoU :** Menunggu pengunggahan berkas lengkap oleh pihak kelurahan ke folder Google Drive (SK BUMRT beserta AD/ART, SK Kampung Mandiri, SK UP2K, SK Poktan, SK Bank Sampah, MoU Dinas Perdagangan, serta daftar NIB perorangan).
- **Format Aset Peta UMKM :** Belum dipastikan apakah Peta UMKM yang sudah dimiliki pihak kelurahan berbentuk gambar statis (JPEG/PDF) atau titik koordinat digital yang perlu disematkan ke peta interaktif.
- **Domain & Hosting Publikasi :** Belum ditentukan apakah website akan dihosting menggunakan subdomain resmi pemerintah kota, domain khusus kelurahan, atau platform hosting gratis/mandiri dari tim pengembang.

# 13. Glosarium

- **BUMRT (Badan Usaha Milik RT) :** Lembaga usaha ekonomi tingkat Rukun Tetangga yang merupakan program unggulan Pemerintah Kota Samarinda (diluncurkan pertama kali di Kelurahan Gunung Lingai pada tahun 2022).
- **Kampung Mandiri :** Konsep pemberdayaan kawasan berbasis RT di Kelurahan Gunung Lingai di mana setiap RT memfokuskan kegiatan ekonominya pada satu komoditas atau sektor spesifik secara terintegrasi dari hulu ke hilir.
- **UP2K (Usaha Peningkatan Pendapatan Keluarga) :** Kelompok usaha ekonomi produktif yang dikelola oleh masyarakat/kader PKK secara mandiri di luar skema BUMRT.
- **Probobaya :** Program Pembangunan dan Pemberdayaan Masyarakat dari Pemerintah Kota Samarinda yang dananya digunakan kelurahan untuk mendukung kegiatan masyarakat, termasuk sosialisasi dan pembagian bibit tanaman.
- **PPID (Pejabat Pengelola Informasi dan Dokumentasi) :** Layanan keterbukaan informasi publik pada instansi pemerintah yang memuat dokumen perencanaan dan kebijakan.
- **Renstra & Renja :** Rencana Strategis (dokumen perencanaan pembangunan jangka menengah 5 tahun tingkat kecamatan/OPD) dan Rencana Kerja (dokumen perencanaan operasional tahunan kelurahan).
- **Maklumat Pelayanan :** Pernyataan tertulis yang berisi komitmen dan kewajiban penyelenggara pelayanan publik (kelurahan) kepada masyarakat.
- **NIB (Nomor Induk Berusaha) :** Identitas resmi pelaku usaha yang diterbitkan pemerintah sebagai bukti legalitas berusaha bagi pelaku UMKM.
- **TTG (Teknologi Tepat Guna) :** Peralatan atau teknologi sederhana yang dirancang dan digunakan masyarakat untuk mempermudah proses produksi lokal (seperti alat pengolahan pakan lele mandiri di RT 03).

---

*Dokumen ini merupakan draft sementara dan dapat berubah seiring pembahasan lebih lanjut dengan klien.*