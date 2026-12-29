import { toPlain } from './rich';
import { demoBody } from './demo';
import { beritaList, galleries as initialGalleries, rtUmkmMap as initialRtMap, umkms as initialUmkms } from './mockData';
import type { Agenda, UmkmDokumentasiItem, UmkmProdukItem, UmkmRtItem } from './types';

import { persist } from './cloud';
import { toImageUrl } from './media';

// Replace with Firestore calls. Components must never import Firebase directly.
const AGENDA_KEY = 'desa-agenda';

function loadStore<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [...fallback];
  } catch {
    return [...fallback];
  }
}

function saveStore<T>(key: string, data: T[]): void {
  persist(key, data);
}

const initialBerita: Agenda[] = beritaList.map((b, i) => ({ id: b.id, title: b.title, start: `2026-10-${String(20 - i).padStart(2, '0')}T08:00`, location: 'Kelurahan Gunung Lingai', description: demoBody(b.title, b.summary), category: 'Lainnya', status: 'Tampil', date: b.date, summary: b.summary, image: b.image }));
const readAgenda = () => loadStore<Agenda>(AGENDA_KEY, initialBerita);

export function getBerita() {
  return readAgenda().filter((a) => a.status === 'Tampil').sort((a, b) => b.start.localeCompare(a.start)).map((a) => ({
    id: a.id, title: a.title, category: a.category,
    date: new Date(a.start).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    summary: toPlain(a.description || a.summary || '').slice(0, 170),
    body: a.description || a.summary || '',
    image: toImageUrl(a.image || '') || 'https://picsum.photos/seed/berita/900/560',
  }));
}
const wait = (ms = 200) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export async function listAgenda(): Promise<Agenda[]> { await wait(); return readAgenda(); }
export async function saveAgenda(agenda: Agenda): Promise<Agenda> { await wait(); const all = readAgenda(); saveStore(AGENDA_KEY, all.some((i) => i.id === agenda.id) ? all.map((i) => i.id === agenda.id ? agenda : i) : [agenda, ...all]); return agenda; }
export async function toggleAgenda(id: string): Promise<void> { await wait(); saveStore<Agenda>(AGENDA_KEY, readAgenda().map((i) => i.id === id ? { ...i, status: i.status === 'Tampil' ? 'Tersembunyi' : 'Tampil' } : i)); }
export async function deleteAgenda(id: string): Promise<void> { await wait(); saveStore(AGENDA_KEY, readAgenda().filter((i) => i.id !== id)); }
export interface SimpleItem { id: string; title: string; subtitle: string; meta: string; visible: boolean; }
export function getAdminList(section: string, fallback: SimpleItem[]): SimpleItem[] { return loadStore<SimpleItem>(`desa-admin-${section}`, fallback); }
export function saveAdminList(section: string, items: SimpleItem[]): void { saveStore(`desa-admin-${section}`, items); }
export function getAdminSettings(section: string, fallback: Record<string, string>): Record<string, string> {
  try { const raw = localStorage.getItem(`desa-settings-${section}`); return raw ? { ...fallback, ...JSON.parse(raw) } : { ...fallback }; } catch { return { ...fallback }; }
}
export function saveAdminSettings(section: string, data: Record<string, string>): void { persist(`desa-settings-${section}`, data); }

export function normalizeRt(input: string): string {
  const match = input.match(/\d+/);
  if (!match) return input.trim().toUpperCase();
  const num = parseInt(match[0], 10);
  return `RT ${String(num).padStart(2, '0')}`;
}

export function getSection<T>(key: string, fallback: T[]): T[] {
  return loadStore<T>(key, fallback);
}

export function saveSection<T>(key: string, data: T[]): void {
  saveStore<T>(key, data);
}

const defaultUmkmRt: UmkmRtItem[] = initialRtMap.map((r, i) => ({
  id: `rt-${i + 1}`,
  rt: normalizeRt(r.rt),
  kampung: r.entity,
  sektor: r.specialty,
  linkMaps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Kelurahan Gunung Lingai ${normalizeRt(r.rt)}, Sungai Pinang, Samarinda`)}`,
  penanggungJawab: r.pj,
  noWa: r.phone,
  visible: true,
}));

const defaultUmkmProduk: UmkmProdukItem[] = initialUmkms.map((u) => ({
  id: u.id,
  rt: normalizeRt(u.rt),
  judul: u.name,
  deskripsi: u.description,
  nib: u.nib || '',
  catatan: u.note || '',
  penanggungJawab: u.seller,
  noWa: u.phone,
  foto: u.image,
  visible: true,
}));

const defaultUmkmDokumentasi: UmkmDokumentasiItem[] = initialGalleries.map((g, i) => ({
  id: g.id,
  foto: g.image,
  judul: g.title,
  tanggal: `2026-10-${String(10 + i).padStart(2, '0')}`,
  deskripsiSingkat: `Dokumentasi kegiatan ${g.title} di Kelurahan Gunung Lingai.`,
  deskripsiLengkap: demoBody(g.title, `Dokumentasi ${g.title} bersama warga dan pelaku UMKM.`),
  visible: true,
}));

export function getUmkmRt(): UmkmRtItem[] {
  return getSection<UmkmRtItem>('umkm_rt', defaultUmkmRt);
}
export function saveUmkmRt(items: UmkmRtItem[]): void {
  saveSection<UmkmRtItem>('umkm_rt', items.map((item) => ({ ...item, rt: normalizeRt(item.rt) })));
}

export function getUmkmProduk(): UmkmProdukItem[] {
  return getSection<UmkmProdukItem>('umkm_produk', defaultUmkmProduk);
}
export function saveUmkmProduk(items: UmkmProdukItem[]): void {
  saveSection<UmkmProdukItem>('umkm_produk', items.map((item) => ({ ...item, rt: normalizeRt(item.rt) })));
}

export function getUmkmDokumentasi(): UmkmDokumentasiItem[] {
  return getSection<UmkmDokumentasiItem>('umkm_dokumentasi', defaultUmkmDokumentasi);
}
export function saveUmkmDokumentasi(items: UmkmDokumentasiItem[]): void {
  saveSection<UmkmDokumentasiItem>('umkm_dokumentasi', items);
}
