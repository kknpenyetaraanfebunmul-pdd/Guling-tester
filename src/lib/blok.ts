import { getSection, saveSection } from './db';

export type BlokTipe = 'teks' | 'gambar' | 'teks-gambar' | 'tombol' | 'video';
export interface Blok {
  id: string; eyebrow: string; title: string; desc: string; tipe: BlokTipe;
  isi: string; gambar: string; tombolLabel: string; link: string; visible: boolean;
}
export const tipeLabel: Record<BlokTipe, string> = { teks: 'Teks', gambar: 'Gambar', 'teks-gambar': 'Teks dan gambar', tombol: 'Tombol link', video: 'Video YouTube' };
export const getBlok = (page: string): Blok[] => getSection<Blok>(`desa-blok-${page}`, []);
export const saveBlok = (page: string, items: Blok[]) => saveSection<Blok>(`desa-blok-${page}`, items);

export function youtubeEmbed(raw: string): string {
  const m = (raw || '').match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : '';
}
