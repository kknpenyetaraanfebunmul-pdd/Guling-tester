import { getAdminList, getAdminSettings, getSection, type SimpleItem } from './db';

export const homeDefaults = {
  heroTitle: 'Portal Ekonomi Rakyat',
  heroHighlight: 'Gunung Lingai.',
  heroSubtitle: 'Pusat informasi potensi ekonomi, direktori BUMRT, Kampung Mandiri, UP2K, transparansi PPID, dan legalitas SK & MOU dalam satu ruang digital.',
  pilarEyebrow: 'RANCANG BANGUN & ISU STRATEGIS',
  pilarTitle: '3 Pilar Penggerak Ekonomi Lokal',
  pilarDesc: 'Menindaklanjuti Astacita dan visi-misi Walikota Samarinda dalam pemberdayaan ekonomi kerakyatan, digitalisasi UMKM, dan pengendalian inflasi daerah.',
  menuEyebrow: 'NAVIGASI PORTAL',
  menuTitle: 'Akses Cepat Layanan & Dokumen',
  beritaEyebrow: 'BERITA TERKINI',
  beritaTitle: 'Kegiatan Ekonomi & Operasi Pasar',
};

export const defaultPilar: SimpleItem[] = [
  { id: 'pl1', title: 'BUMRT (Badan Usaha Milik RT)', subtitle: 'Program unggulan Pemkot Samarinda yang pertama kali diluncurkan di Gunung Lingai tahun 2022 (RT 02, 03, 08, 20, 22).', meta: '/umkm', visible: true },
  { id: 'pl2', title: 'Kampung Mandiri per RT', subtitle: 'Kawasan tematik satu komoditas: manik-manik (RT 01), pertanian talas/hidroponik (RT 02), lele & nugget (RT 03), gula aren (RT 05).', meta: '/umkm', visible: true },
  { id: 'pl3', title: 'UP2K & Ketahanan Pangan', subtitle: 'Usaha Peningkatan Pendapatan Keluarga (UP2K) kader PKK, P2L, Bank Sampah Bernilai, serta Koperasi Dasawisma.', meta: '/umkm', visible: true },
];

export const defaultMenu: SimpleItem[] = [
  { id: 'mn1', title: 'Profil Kelurahan', subtitle: 'Data wilayah, penduduk, peta batas, dan bagan struktur organisasi.', meta: '/profil', visible: true },
  { id: 'mn2', title: 'Berita Ekonomi', subtitle: 'Dokumentasi launching BUMRT 2022, pembinaan UMKM, dan operasi pasar.', meta: '/berita', visible: true },
  { id: 'mn3', title: 'PPID', subtitle: 'Renstra Kec. Sungai Pinang 2025–2029, Renja 2025–2026, dan Maklumat.', meta: '/ppid', visible: true },
  { id: 'mn4', title: 'SK & MOU', subtitle: 'Dokumen kerja sama dinas (MOU) serta SK & AD/ART kelembagaan.', meta: '/sk-mou', visible: true },
  { id: 'mn5', title: 'Katalog UMKM', subtitle: 'Peta UMKM per RT, profil usaha, NIB, dan kontak WhatsApp PJ.', meta: '/umkm', visible: true },
  { id: 'mn6', title: 'Hubungi Kelurahan', subtitle: 'Kanal komunikasi dan koordinasi layanan informasi kelurahan.', meta: '/kontak', visible: true },
];

export const profilDefaults = {
  nama: 'Kelurahan Gunung Lingai',
  heroTitle: 'Profil Kelurahan Gunung Lingai',
  wilayahTitle: 'Lingkungan di Kelurahan Gunung Lingai',
  heroEyebrow: 'TENTANG KELURAHAN',
  heroDesc: 'Mengenal lebih dekat Kelurahan Gunung Lingai, sejarahnya, dan orang-orang yang mengabdi di dalamnya.',
  sejarah: 'Kelurahan Gunung Lingai berdiri sebagai wilayah yang tumbuh dari semangat gotong royong warga. Sejak awal, kehidupan masyarakat berpusat pada potensi alam dan kearifan lokal yang mempertemukan banyak keluarga.\n\nHari ini, Kelurahan Gunung Lingai terus bergerak menjaga tradisi sambil membuka ruang baru untuk pelayanan publik, usaha warga, dan generasi muda.',
  visi: 'Gunung Lingai yang mandiri, terbuka, dan sejahtera.',
  luas: '± 530 Ha',
  petaQuery: 'Gunung Lingai, Sungai Pinang, Samarinda',
  strukturEyebrow: 'PEMERINTAHAN',
  strukturTitle: 'Struktur Pemerintahan',
  strukturFoto: '',
  strukturCaption: 'Bagan Struktur Organisasi & Tata Kerja Kelurahan Gunung Lingai (Lurah dan 4 Pejabat Struktural).',
};
export const defaultMisi: SimpleItem[] = [
  { id: 'ms1', title: 'Pelayanan publik yang ramah', subtitle: '', meta: '', visible: true },
  { id: 'ms2', title: 'Ekonomi warga yang bertumbuh', subtitle: '', meta: '', visible: true },
  { id: 'ms3', title: 'Lingkungan yang terjaga', subtitle: '', meta: '', visible: true },
];
export const defaultBatas: SimpleItem[] = [
  { id: 'bt1', title: 'Utara', subtitle: 'Kelurahan Temindung Permai', meta: '', visible: true },
  { id: 'bt2', title: 'Selatan', subtitle: 'Kelurahan Bandara', meta: '', visible: true },
  { id: 'bt3', title: 'Timur', subtitle: 'Kelurahan Sungai Pinang Dalam', meta: '', visible: true },
  { id: 'bt4', title: 'Barat', subtitle: 'Kelurahan Air Putih', meta: '', visible: true },
];
export const defaultLembaga: SimpleItem[] = [
  { id: 'lb1', title: 'BPD Kelurahan Gunung Lingai', subtitle: 'Badan permusyawaratan yang menjadi ruang perwakilan dan pengawasan warga.', meta: '', visible: true },
  { id: 'lb2', title: 'PKK', subtitle: 'Menggerakkan keluarga untuk kesehatan, pendidikan, dan kesejahteraan.', meta: '', visible: true },
  { id: 'lb3', title: 'Karang Taruna', subtitle: 'Ruang tumbuh pemuda melalui kegiatan sosial, olahraga, dan kreativitas.', meta: '', visible: true },
  { id: 'lb4', title: 'LPM dan Posyandu', subtitle: 'Mendukung pembangunan lingkungan serta kesehatan ibu dan anak.', meta: '', visible: true },
];
export const defaultWilayah: SimpleItem[] = [
  { id: 'w1', title: 'Lingkungan Gunung Lingai Indah', subtitle: 'Ketua: Pak Ahmad', meta: '420 KK · 6 RT', visible: true },
  { id: 'w2', title: 'Lingkungan Sungai Pinang', subtitle: 'Ketua: Pak Hendra', meta: '310 KK · 4 RT', visible: true },
  { id: 'w3', title: 'Lingkungan Bukit Sejahtera', subtitle: 'Ketua: Bu Rina', meta: '280 KK · 4 RT', visible: true },
];

export const kontakDefaults = {
  judul: 'Portal Ekonomi Gunung Lingai',
  heroEyebrow: 'KAMI SIAP MEMBANTU',
  heroTitle: 'Kontak',
  heroDesc: 'Silakan datang atau hubungi kami pada jam pelayanan.',
  mapJudul: 'Peta Kantor Kelurahan Gunung Lingai',
  mapsLink: '',
  alamat: 'Kelurahan Gunung Lingai, Kec. Sungai Pinang, Kota Samarinda, Kalimantan Timur',
  telepon: '(0541) 123456',
  whatsapp: '(0541) 123456',
  email: 'halo@kelurahangununglingai.id',
  jam: 'Senin–Kamis, 08.00–15.00 WITA',
  petaQuery: 'Kantor Kelurahan Gunung Lingai, Sungai Pinang, Samarinda, Kalimantan Timur',
};

export const beritaDefaults = {
  heroEyebrow: 'BERITA & DOKUMENTASI EKONOMI',
  heroTitle: 'Berita Ekonomi Kelurahan',
  heroDesc: 'Informasi terkini seputar kegiatan ekonomi, pembinaan UMKM, launching BUMRT, dan operasi pasar di Kelurahan Gunung Lingai.',
};
export const ppidDefaults = {
  heroEyebrow: 'PPID KELURAHAN GUNUNG LINGAI',
  heroTitle: 'Dokumen Perencanaan & Maklumat Pelayanan',
  heroDesc: 'Keterbukaan informasi publik meliputi Rencana Strategis (Renstra) Kecamatan Sungai Pinang 2025–2029, Rencana Kerja (Renja) Kelurahan 2025–2026, serta Maklumat Pelayanan Kelurahan Gunung Lingai.',
  docEyebrow: 'DOKUMEN WAJIB PPID',
  docTitle: 'Renstra, Renja & Maklumat Pelayanan',
};
export const skmouDefaults = {
  heroEyebrow: 'LEGALITAS KELEMBAGAAN',
  heroTitle: 'SK & MOU Ekonomi Kelurahan',
  heroDesc: 'Pengelompokan dokumen kerja sama (MOU) dengan dinas terkait serta Surat Keputusan (SK) dan AD/ART kelembagaan ekonomi Kelurahan Gunung Lingai.',
  mouEyebrow: 'BAGIAN 1 — KERJA SAMA DINAS',
  mouTitle: 'Nota Kesepahaman (MOU)',
  skEyebrow: 'BAGIAN 2 — SURAT KEPUTUSAN & AD/ART',
  skTitle: 'SK Kelembagaan Ekonomi',
};
export const umkmDefaults = {
  heroEyebrow: 'DIREKTORI & KATALOG UMKM',
  heroTitle: 'Profil Usaha & Peta UMKM per RT',
  heroDesc: 'Pilih wilayah RT untuk melihat peta lokasi Google Maps, penanggung jawab, foto kegiatan, dan katalog produk. Hubungi langsung ketua kelompok via WhatsApp untuk negosiasi pesanan.',
};
export const getBeritaPage = () => getAdminSettings('halaman-berita', beritaDefaults);
export const getPpidPage = () => getAdminSettings('halaman-ppid', ppidDefaults);
export const getSkmouPage = () => getAdminSettings('halaman-skmou', skmouDefaults);
export const getUmkmPage = () => getAdminSettings('halaman-umkm', umkmDefaults);
export const getKontak = () => getAdminSettings('pengaturan', kontakDefaults);

export const webDefaults = {
  brandName: 'Portal Ekonomi Gunung Lingai',
  brandSub: 'Kelurahan Gunung Lingai • Samarinda',
  logo: '',
  footerDesc: 'Pusat informasi ekonomi rakyat, direktori BUMRT, Kampung Mandiri, UP2K, PPID, serta SK & MOU Kelurahan Gunung Lingai.',
  footerCol1: 'JELAJAHI',
  footerCol2: 'EKONOMI & KONTAK',
  footerAlamat: 'Kelurahan Gunung Lingai, Kec. Sungai Pinang, Kota Samarinda, Kalimantan Timur',
  copyright: '© 2026 Kelurahan Gunung Lingai',
  footerRight: 'Portal Ekonomi Rakyat & Transparansi Publik',
};
export const pageOptions: { to: string; label: string }[] = [
  { to: '/', label: 'Beranda' }, { to: '/profil', label: 'Profil Kelurahan' }, { to: '/berita', label: 'Berita' },
  { to: '/ppid', label: 'PPID' }, { to: '/sk-mou', label: 'SK & MOU' }, { to: '/umkm', label: 'Katalog UMKM' }, { to: '/kontak', label: 'Kontak' },
];
export interface FooterLink { id: string; label: string; to: string }
export const defaultFooterLinks1: FooterLink[] = [
  { id: 'f1', label: 'Beranda', to: '/' }, { id: 'f2', label: 'Profil Kelurahan', to: '/profil' }, { id: 'f3', label: 'Berita', to: '/berita' },
  { id: 'f4', label: 'PPID', to: '/ppid' }, { id: 'f5', label: 'SK & MOU', to: '/sk-mou' },
];
export const defaultFooterLinks2: FooterLink[] = [
  { id: 'g1', label: 'Katalog UMKM per RT', to: '/umkm' }, { id: 'g2', label: 'Hubungi Kelurahan', to: '/kontak' },
];
export const getFooterLinks = (col: 1 | 2): FooterLink[] => getSection<FooterLink>(`desa-footer-links${col}`, col === 1 ? defaultFooterLinks1 : defaultFooterLinks2);
export const getWeb = () => getAdminSettings('website', webDefaults);

export const getHome = () => getAdminSettings('beranda', homeDefaults);
export const getPilar = () => getAdminList('pilar', defaultPilar).filter((i) => i.visible);
export const getMenu = () => getAdminList('menu', defaultMenu).filter((i) => i.visible);
export const getProfil = () => getAdminSettings('profil', profilDefaults);
export const getKontak = () => getAdminSettings('pengaturan', kontakDefaults);

// Link Google Maps apa pun (hasil tombol Bagikan, link panjang, atau teks biasa) jadi peta tanam yang aman.
export function mapsEmbed(linkOrQuery: string, namaTempat?: string): string {
  const raw = (linkOrQuery || '').trim();
  if (!raw) return '';
  let q = (namaTempat || '').trim();
  if (!q) {
    const place = raw.match(/\/maps\/place\/([^/@?]+)/);
    const coords = raw.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || raw.match(/[?&](?:q|query|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
    const qParam = raw.match(/[?&](?:q|query)=([^&]+)/);
    if (place) q = decodeURIComponent(place[1].replace(/\+/g, ' '));
    else if (coords) q = `${coords[1]},${coords[2]}`;
    else if (qParam) q = decodeURIComponent(qParam[1].replace(/\+/g, ' '));
    else if (!/^https?:/i.test(raw)) q = raw;
  }
  return q ? `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed` : '';
}
