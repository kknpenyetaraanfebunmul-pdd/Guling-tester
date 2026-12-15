import type { Agenda, Dokumen, Galeri, Pengaduan, Umkm } from './types';

export const agendas: Agenda[] = [
  { id: 'ag-1', title: 'Musyawarah Dusun Sumberrejo', start: '2026-12-06T09:00', end: '2026-12-06T11:30', location: 'Balai Desa', description: 'Pembahasan rencana pembangunan dusun tahun depan.', category: 'Musyawarah', status: 'Tampil' },
  { id: 'ag-2', title: 'Posyandu Melati', start: '2026-12-10T08:00', location: 'Posyandu Melati', category: 'Posyandu', status: 'Tampil' },
  { id: 'ag-3', title: 'Gotong Royong Jalan Utama', start: '2026-12-14T07:00', end: '2026-12-14T10:00', location: 'Jalan Kenanga', category: 'Gotong Royong', status: 'Tampil' },
  { id: 'ag-4', title: 'Rapat Evaluasi Desa', start: '2026-11-21T13:00', location: 'Ruang Rapat Desa', category: 'Lainnya', status: 'Tersembunyi' },
];

export const complaints: Pengaduan[] = [
  { id: 'pg-1', message: 'Lampu penerangan di Jalan Mawar sudah beberapa hari tidak menyala.', contact: '0812 3456 7890', createdAt: '2026-12-02T10:20:00', status: 'Baru' },
  { id: 'pg-2', message: 'Mohon informasi jadwal pembagian bantuan pangan bulan ini.', contact: 'warga@example.com', createdAt: '2026-12-01T14:12:00', status: 'Diproses' },
  { id: 'pg-3', message: 'Terima kasih, saluran air di depan rumah sudah diperbaiki.', contact: '0821 1111 2222', createdAt: '2026-11-29T08:04:00', status: 'Selesai' },
];

export const documents: Dokumen[] = [
  { id: 'doc-1', title: 'APBDes Tahun Anggaran 2026', year: 2026, type: 'APBDes', size: '2,4 MB', visible: true },
  { id: 'doc-2', title: 'RKPDes Tahun 2026', year: 2026, type: 'RKPDes', size: '1,8 MB', visible: true },
  { id: 'doc-3', title: 'RPJMDes 2022–2028', year: 2022, type: 'RPJMDes', size: '4,1 MB', visible: true },
  { id: 'doc-4', title: 'Perdes Nomor 3 Tahun 2025', year: 2025, type: 'Perdes', size: '1,2 MB', visible: true },
];

export const galleries: Galeri[] = [
  { id: 'ga-1', title: 'Balai Desa', image: 'https://picsum.photos/seed/balaidesa/900/680', date: '12 November 2026' },
  { id: 'ga-2', title: 'Panen Raya', image: 'https://picsum.photos/seed/panen/900/680', date: '18 Oktober 2026' },
  { id: 'ga-3', title: 'Kegiatan Posyandu', image: 'https://picsum.photos/seed/posyandu/900/680', date: '09 Oktober 2026' },
  { id: 'ga-4', title: 'Jalan Desa', image: 'https://picsum.photos/seed/jalankampung/900/680', date: '24 September 2026' },
  { id: 'ga-5', title: 'Lapangan Desa', image: 'https://picsum.photos/seed/lapangan/900/680', date: '13 Agustus 2026' },
  { id: 'ga-6', title: 'Gotong Royong', image: 'https://picsum.photos/seed/gotongroyong/900/680', date: '01 Agustus 2026' },
  { id: 'ga-7', title: 'Kebun Warga', image: 'https://picsum.photos/seed/kebun/900/680', date: '14 Juli 2026' },
  { id: 'ga-8', title: 'Malam Tirakatan', image: 'https://picsum.photos/seed/tirakatan/900/680', date: '17 Juni 2026' },
];

export const umkms: Umkm[] = [
  { id: 'um-1', name: 'Keripik Pisang Manis', price: 18000, seller: 'Bu Sari', image: 'https://picsum.photos/seed/keripik/600/440', phone: '6281234567890' },
  { id: 'um-2', name: 'Batik Tulis Sekar', price: 185000, seller: 'Pak Joko', image: 'https://picsum.photos/seed/batik/600/440', phone: '6282134567890' },
  { id: 'um-3', name: 'Madu Hutan Asli', price: 95000, seller: 'Kelompok Tani Makmur', image: 'https://picsum.photos/seed/madu/600/440', phone: '6283134567890' },
  { id: 'um-4', name: 'Anyaman Bambu', price: 75000, seller: 'Bu Wati', image: 'https://picsum.photos/seed/anyaman/600/440', phone: '6284134567890' },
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
  { name: 'Budi Santoso', role: 'Kepala Desa', initials: 'BS' },
  { name: 'Siti Aminah', role: 'Sekretaris Desa', initials: 'SA' },
  { name: 'Rudi Hartono', role: 'Kaur Keuangan', initials: 'RH' },
  { name: 'Dewi Lestari', role: 'Kasi Pelayanan', initials: 'DL' },
];
