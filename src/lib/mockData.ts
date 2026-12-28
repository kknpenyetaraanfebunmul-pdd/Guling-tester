import type { Agenda, BeritaKegiatan, Dokumen, Galeri, RtMapItem, Umkm } from './types';

export const agendas: Agenda[] = [
  { id: 'ag-1', title: 'Operasi Pasar Murah Pengendalian Inflasi', start: '2026-12-28T08:00', end: '2026-12-28T12:00', location: 'Halaman Kelurahan Gunung Lingai', description: 'Pasar murah bersama Dinas Perdagangan, Eramart, dan pelaku UMKM lokal.', category: 'Lainnya', status: 'Tampil' },
  { id: 'ag-2', title: 'Penimbangan & Pengelolaan Bank Sampah', start: '2026-12-18T08:30', location: 'Bank Sampah Gunung Lingai', category: 'Gotong Royong', status: 'Tampil' },
  { id: 'ag-3', title: 'Sosialisasi Kemasan & NIB UMKM', start: '2026-12-20T09:00', end: '2026-12-20T12:00', location: 'Aula Kelurahan Gunung Lingai', category: 'Musyawarah', status: 'Tampil' },
  { id: 'ag-4', title: 'Rapat Evaluasi BUMRT', start: '2026-11-21T13:00', location: 'Ruang Rapat Kelurahan', category: 'Lainnya', status: 'Tersembunyi' },
];

export const documents: Dokumen[] = [
  { id: 'doc-1', title: 'Renstra Kecamatan Sungai Pinang 2025–2029 (Cakupan Gunung Lingai)', year: 2025, type: 'Renstra', category: 'PPID', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
  { id: 'doc-2', title: 'Rencana Kerja (Renja) Kelurahan Gunung Lingai 2025–2026', year: 2025, type: 'Renja', category: 'PPID', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
  { id: 'doc-3', title: 'Maklumat Pelayanan Kelurahan Gunung Lingai', year: 2026, type: 'Maklumat', category: 'Maklumat', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
  { id: 'doc-4', title: 'MoU Pemasaran Lele Hidup dengan Dinas Perdagangan', year: 2025, type: 'MoU', category: 'MoU', subCategory: 'Dinas Perdagangan', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
  { id: 'doc-5', title: 'SK BUMRT Kelurahan Gunung Lingai (RT 02, 03, 08, 20, 22)', year: 2022, type: 'SK', category: 'SK', subCategory: 'BUMRT', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
  { id: 'doc-6', title: 'AD/ART Badan Usaha Milik RT (BUMRT)', year: 2022, type: 'AD/ART', category: 'AD_ART', subCategory: 'BUMRT', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
  { id: 'doc-7', title: 'SK Kampung Mandiri Kelurahan Gunung Lingai', year: 2024, type: 'SK', category: 'SK', subCategory: 'Kampung Mandiri', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
  { id: 'doc-8', title: 'SK UP2K (Usaha Peningkatan Pendapatan Keluarga)', year: 2024, type: 'SK', category: 'SK', subCategory: 'UP2K', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
  { id: 'doc-9', title: 'SK Kelompok Tani (Poktan) Gunung Lingai', year: 2024, type: 'SK', category: 'SK', subCategory: 'Poktan', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
  { id: 'doc-10', title: 'SK Bank Sampah Bernilai (Kampung Salai)', year: 2024, type: 'SK', category: 'SK', subCategory: 'Bank Sampah', size: 'https://drive.google.com/open?id=1CrCd3omA6yrCdUzolUIExyZe8GsE2lhX&usp=drive_copy', visible: true },
];

export const beritaList: BeritaKegiatan[] = [
  {
    id: 'br-1',
    title: 'Operasi Pasar Murah & Pengendalian Inflasi Kelurahan Gunung Lingai',
    date: '28 Desember 2026',
    category: 'Operasi Pasar',
    summary: 'Kelurahan bersama Dinas Perdagangan dan pelaku UMKM lokal menggelar pasar murah untuk menjaga daya beli warga serta memperkenalkan produk olahan UMKM.',
    image: 'https://picsum.photos/seed/pasarmurah/900/600',
  },
  {
    id: 'br-2',
    title: 'Penyaluran Bantuan Alat Produksi Gula Aren dari Dinas Perdagangan',
    date: '14 November 2026',
    category: 'Pembinaan UMKM',
    summary: 'Sebanyak 5 UMKM gula aren di RT 05 menerima bantuan wajan dan kompor bermata banyak guna meningkatkan kapasitas produksi nira dan kue olahan.',
    image: 'https://picsum.photos/seed/gulaaren/900/600',
  },
  {
    id: 'br-3',
    title: 'Tindak Lanjut Surat Edaran Walikota: Pembagian Bibit Cabai Probobaya',
    date: '02 Oktober 2026',
    category: 'Ketahanan Pangan',
    summary: 'Melalui dana Probobaya, kelurahan membagikan bibit cabai dan seledri untuk mendukung Pekarangan Pangan Lestari (P2L) serta menekan inflasi pangan.',
    image: 'https://picsum.photos/seed/bibitcabe/900/600',
  },
  {
    id: 'br-4',
    title: 'Peluncuran Perdana BUMRT Kelurahan Gunung Lingai oleh Walikota Samarinda',
    date: '18 Agustus 2022',
    category: 'Launching BUMRT',
    summary: 'Tonggak awal penggerak ekonomi lokal: Kelurahan Gunung Lingai menjadi kelurahan pertama di Samarinda yang meluncurkan Badan Usaha Milik RT (BUMRT).',
    image: 'https://picsum.photos/seed/bumrt2022/900/600',
  },
];

export const galleries: Galeri[] = [
  { id: 'ga-1', title: 'Launching BUMRT 2022', image: 'https://picsum.photos/seed/bumrt2022/900/680', date: '18 Agustus 2022' },
  { id: 'ga-2', title: 'Keramba Lele RT 03', image: 'https://picsum.photos/seed/lele/900/680', date: '18 Oktober 2026' },
  { id: 'ga-3', title: 'Kerajinan Manik-Manik RT 01', image: 'https://picsum.photos/seed/manik/900/680', date: '09 Oktober 2026' },
  { id: 'ga-4', title: 'Operasi Pasar Murah', image: 'https://picsum.photos/seed/pasarmurah/900/680', date: '28 Desember 2026' },
];

export const umkms: Umkm[] = [
  {
    id: 'um-1',
    name: 'Kerajinan Manik-Manik Khas Kalimantan',
    entityType: 'Kampung Mandiri',
    rt: 'RT 01',
    description: 'Tas, aksesori, dan suvenir manik-manik buatan warga RT 01. Melayani pesanan khusus/custom skala kecil maupun besar.',
    seller: 'Bu Erna (Ketua Kelompok RT 01)',
    nib: 'NIB Terdaftar (Perorangan)',
    note: 'Harga menyesuaikan desain dan jumlah pesanan khusus.',
    image: 'https://picsum.photos/seed/manik/600/440',
    phone: '6281234567891',
  },
  {
    id: 'um-2',
    name: 'Nugget Ikan Lele & Olahan Turunan',
    entityType: 'Kampung Mandiri',
    rt: 'RT 03',
    description: 'Produk olahan nugget lele higienis dari 360 keramba mandiri RT 03 dengan pakan maggot dan TTG lokal.',
    seller: 'Pak Qis (Ketua Kelompok RT 03)',
    nib: 'NIB Terdaftar (Perorangan)',
    note: 'Lele hidup terikat MoU Dinas Perdagangan; olahan nugget bebas dipesan.',
    image: 'https://picsum.photos/seed/nuggetlele/600/440',
    phone: '6281234567893',
  },
  {
    id: 'um-3',
    name: 'Keripik Talas, Jagung & Hidroponik',
    entityType: 'Kampung Mandiri',
    rt: 'RT 02',
    description: 'Olahan keripik batang dan umbi talas, jagung, serta sayuran hidroponik binaan BPTP Provinsi.',
    seller: 'Ketua Poktan RT 02',
    nib: 'NIB Dalam Pendataan',
    image: 'https://picsum.photos/seed/keripiktalas/600/440',
    phone: '6281234567892',
  },
  {
    id: 'um-4',
    name: 'Gula Aren Asli, Kue Cincin & Bolu Aren',
    entityType: 'Kampung Mandiri',
    rt: 'RT 05',
    description: 'Produksi gula aren murni dari nira hingga olahan kue cincin dan bolu aren khas warga RT 05.',
    seller: 'Pak Topik (Kelompok Gula Aren RT 05)',
    nib: 'NIB Terdaftar (Perorangan)',
    image: 'https://picsum.photos/seed/gulaaren/600/440',
    phone: '6281234567895',
  },
  {
    id: 'um-5',
    name: 'Toko Sembako & Jasa BUMRT RT 08',
    entityType: 'BUMRT',
    rt: 'RT 08',
    description: 'Unit usaha Badan Usaha Milik RT (BUMRT) RT 08 yang mengelola kebutuhan pokok warga.',
    seller: 'Pengurus BUMRT RT 08',
    nib: 'Terdaftar Lembaga BUMRT',
    image: 'https://picsum.photos/seed/bumrt8/600/440',
    phone: '6281234567890',
  },
  {
    id: 'um-7',
    name: 'Unit Usaha BUMRT & Bank Sampah RT 20',
    entityType: 'BUMRT',
    rt: 'RT 20',
    description: 'Unit usaha BUMRT RT 20 dan pengelolaan Bank Sampah Bernilai.',
    seller: 'Pengurus BUMRT RT 20',
    nib: 'Terdaftar Lembaga BUMRT',
    image: 'https://picsum.photos/seed/bumrt20/600/440',
    phone: '6281234567890',
  },
  {
    id: 'um-8',
    name: 'Pembibitan Cabai, Seledri & BUMRT RT 22',
    entityType: 'BUMRT',
    rt: 'RT 22',
    description: 'Pembibitan cabai dan seledri serta pengelolaan kompos Bank Sampah di RT 22.',
    seller: 'Pengurus BUMRT RT 22',
    nib: 'Terdaftar Lembaga BUMRT',
    image: 'https://picsum.photos/seed/bumrt22/600/440',
    phone: '6281234567890',
  },
  {
    id: 'um-6',
    name: 'Katering & Olahan Pangan UP2K',
    entityType: 'UP2K',
    rt: 'RT 01',
    description: 'Usaha Peningkatan Pendapatan Keluarga (UP2K) kader PKK yang melayani pesanan katering dan kudapan.',
    seller: 'Kader UP2K RT 01',
    nib: 'NIB Terdaftar (Perorangan)',
    image: 'https://picsum.photos/seed/katering/600/440',
    phone: '6281234567896',
  },
];

export const rtUmkmMap: RtMapItem[] = [
  { rt: 'RT 01', entity: 'Kampung Mandiri', specialty: 'Kerajinan Manik-Manik & Katering UP2K', pj: 'Bu Erna', phone: '6281234567891' },
  { rt: 'RT 02', entity: 'Kampung Mandiri', specialty: 'Pertanian Talas, Jagung, Peyek & Hidroponik', pj: 'Ketua Kelompok RT 02', phone: '6281234567892' },
  { rt: 'RT 03', entity: 'Kampung Mandiri', specialty: 'Budidaya Lele (360 Keramba), Maggot & Nugget', pj: 'Pak Qis', phone: '6281234567893' },
  { rt: 'RT 05', entity: 'Kampung Mandiri', specialty: 'Gula Aren, Kue Cincin & Bolu Aren', pj: 'Pak Topik', phone: '6281234567895' },
  { rt: 'RT 08', entity: 'BUMRT', specialty: 'Toko Sembako & Jasa BUMRT', pj: 'Pengurus BUMRT RT 08', phone: '6281234567890' },
  { rt: 'RT 20', entity: 'BUMRT', specialty: 'BUMRT & Bank Sampah Bernilai', pj: 'Pengurus BUMRT RT 20', phone: '6281234567890' },
  { rt: 'RT 22', entity: 'BUMRT', specialty: 'Pembibitan Cabai/Seledri & BUMRT', pj: 'Pengurus BUMRT RT 22', phone: '6281234567890' },
];

export const ageGroups = [
  { label: '0–5 tahun', value: 280 },
  { label: '6–12 tahun', value: 420 },
  { label: '13–18 tahun', value: 390 },
  { label: '19–30 tahun', value: 980 },
  { label: '31–45 tahun', value: 1250 },
  { label: '46–60 tahun', value: 880 },
  { label: '> 60 tahun', value: 620 },
];

export const villageOfficials = [
  { name: 'Ibu Lurah Gunung Lingai', role: 'Lurah Gunung Lingai', initials: 'LG' },
  { name: 'Sekretaris Kelurahan', role: 'Sekretaris Kelurahan', initials: 'SK' },
  { name: 'Kasi Ekonomi & Pembangunan', role: 'Kepala Seksi Ekbang', initials: 'KE' },
  { name: 'Kasi Pemerintahan & Pertanahan', role: 'Kepala Seksi Pemtan', initials: 'KP' },
  { name: 'Kasi Kesejahteraan Rakyat', role: 'Kepala Seksi Kesra', initials: 'KK' },
];
