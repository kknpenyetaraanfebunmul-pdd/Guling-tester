export type AgendaCategory = 'Musyawarah' | 'Posyandu' | 'Gotong Royong' | 'Adat' | 'Lainnya';
export type AgendaStatus = 'Tampil' | 'Tersembunyi';
export type ComplaintStatus = 'Baru' | 'Diproses' | 'Selesai';

export interface Agenda {
  id: string;
  title: string;
  start: string;
  end?: string;
  location: string;
  description?: string;
  category: AgendaCategory;
  status: AgendaStatus;
  // Fields for public display
  image?: string;
  date?: string;
  summary?: string;
}

export interface Dokumen {
  id: string;
  title: string;
  year: number;
  type: string;
  category: 'PPID' | 'SK' | 'MoU' | 'AD_ART' | 'Maklumat';
  subCategory?: string;
  size: string;
  visible: boolean;
}

export interface Galeri {
  id: string;
  title: string;
  image: string;
  date: string;
}

export type EntityType = 'BUMRT' | 'Kampung Mandiri' | 'UP2K' | 'P2L & Koperasi';

export interface Umkm {
  id: string;
  name: string;
  entityType: EntityType;
  rt: string;
  description: string;
  seller: string;
  nib?: string;
  note?: string;
  image: string;
  phone: string;
}

export interface BeritaKegiatan {
  id: string;
  title: string;
  date: string;
  category: 'Launching BUMRT' | 'Pembinaan UMKM' | 'Operasi Pasar' | 'Ketahanan Pangan';
  summary: string;
  image: string;
}

export interface RtMapItem {
  rt: string;
  entity: EntityType;
  specialty: string;
  pj: string;
  phone: string;
}

export interface Penduduk {
  id: string;
  name: string;
  age: number;
  gender: 'Laki-laki' | 'Perempuan';
  dusun: string;
}

export interface UmkmRtItem {
  id: string;
  rt: string;
  kampung: string;
  sektor: string;
  linkMaps: string;
  namaTempat?: string;
  penanggungJawab: string;
  noWa: string;
  visible: boolean;
}

export interface UmkmProdukItem {
  id: string;
  rt: string;
  judul: string;
  deskripsi: string;
  nib: string;
  catatan: string;
  penanggungJawab: string;
  noWa: string;
  foto: string;
  visible: boolean;
}

export interface UmkmDokumentasiItem {
  id: string;
  foto: string;
  judul: string;
  tanggal: string;
  deskripsiSingkat: string;
  deskripsiLengkap: string;
  visible: boolean;
}
