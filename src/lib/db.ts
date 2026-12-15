import { agendas as initialAgendas, complaints as initialComplaints } from './mockData';
import type { Agenda, ComplaintStatus, Pengaduan } from './types';

// Replace with Firestore calls. Components must never import Firebase directly.
const AGENDA_KEY = 'desa-agenda';
const COMPLAINT_KEY = 'desa-pengaduan';

function loadStore<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [...fallback];
  } catch {
    return [...fallback];
  }
}

function saveStore<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

let agendaStore = loadStore<Agenda>(AGENDA_KEY, initialAgendas);
let complaintStore = loadStore<Pengaduan>(COMPLAINT_KEY, initialComplaints);
const wait = (ms = 200) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export async function listAgenda(): Promise<Agenda[]> { await wait(); return [...agendaStore]; }
export async function saveAgenda(agenda: Agenda): Promise<Agenda> { await wait(); agendaStore = agendaStore.some((item) => item.id === agenda.id) ? agendaStore.map((item) => item.id === agenda.id ? agenda : item) : [agenda, ...agendaStore]; saveStore(AGENDA_KEY, agendaStore); return agenda; }
export async function toggleAgenda(id: string): Promise<void> { await wait(); agendaStore = agendaStore.map((item) => item.id === id ? { ...item, status: item.status === 'Tampil' ? 'Tersembunyi' : 'Tampil' } : item); saveStore(AGENDA_KEY, agendaStore); }
export async function deleteAgenda(id: string): Promise<void> { await wait(); agendaStore = agendaStore.filter((item) => item.id !== id); saveStore(AGENDA_KEY, agendaStore); }
export async function listPengaduan(): Promise<Pengaduan[]> { await wait(); return [...complaintStore]; }
export async function addPengaduan(message: string, contact: string): Promise<Pengaduan> {
  await wait();
  const item: Pengaduan = { id: `pgd-${Date.now()}`, message: message.trim(), contact: contact.trim(), createdAt: new Date().toISOString().slice(0, 10), status: 'Baru' };
  complaintStore = [item, ...complaintStore];
  saveStore(COMPLAINT_KEY, complaintStore);
  return item;
}
export async function updatePengaduanStatus(id: string, status: ComplaintStatus): Promise<void> { await wait(); complaintStore = complaintStore.map((item) => item.id === id ? { ...item, status } : item); saveStore(COMPLAINT_KEY, complaintStore); }

export interface SimpleItem { id: string; title: string; subtitle: string; meta: string; visible: boolean; }
export function getAdminList(section: string, fallback: SimpleItem[]): SimpleItem[] { return loadStore<SimpleItem>(`desa-admin-${section}`, fallback); }
export function saveAdminList(section: string, items: SimpleItem[]): void { saveStore(`desa-admin-${section}`, items); }
export function getAdminSettings(section: string, fallback: Record<string, string>): Record<string, string> {
  try { const raw = localStorage.getItem(`desa-settings-${section}`); return raw ? { ...fallback, ...JSON.parse(raw) } : { ...fallback }; } catch { return { ...fallback }; }
}
export function saveAdminSettings(section: string, data: Record<string, string>): void { localStorage.setItem(`desa-settings-${section}`, JSON.stringify(data)); }
