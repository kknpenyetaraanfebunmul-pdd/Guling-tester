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
}

export interface Pengaduan {
  id: string;
  message: string;
  contact: string;
  createdAt: string;
  status: ComplaintStatus;
}

export interface Dokumen {
  id: string;
  title: string;
  year: number;
  type: string;
  size: string;
  visible: boolean;
}

export interface Galeri {
  id: string;
  title: string;
  image: string;
  date: string;
}

export interface Umkm {
  id: string;
  name: string;
  price: number;
  seller: string;
  image: string;
  phone: string;
}

export interface Penduduk {
  id: string;
  name: string;
  age: number;
  gender: 'Laki-laki' | 'Perempuan';
  dusun: string;
}
