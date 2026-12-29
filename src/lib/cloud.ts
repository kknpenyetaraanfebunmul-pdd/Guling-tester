export const TOKEN_KEY = 'desa-admin-token';

// Salin isi database ke localStorage sebelum aplikasi dirender.
export async function pullContent(): Promise<void> {
  try {
    const res = await fetch('/api/content', { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return;
    const rows = (await res.json()) as { key: string; value: string }[];
    for (const row of rows) localStorage.setItem(row.key, row.value);
  } catch (error) {
    console.error('Gagal memuat data:', error);
  }
}

// Simpan lokal, lalu kirim ke server secara berurutan.
let queue: Promise<void> = Promise.resolve();
export function persist(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
  queue = queue.then(async () => {
    try {
      const res = await fetch('/api/content', { method: 'PUT', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${sessionStorage.getItem(TOKEN_KEY)}` }, body: JSON.stringify({ key, value }) });
      if (res.ok || res.status === 404 || res.status === 405 || import.meta.env.DEV) return;
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      window.alert(`Gagal menyimpan ke server: ${data.error || res.status}`);
    } catch {
      if (!import.meta.env.DEV) window.alert('Gagal menyimpan ke server. Cek koneksi lalu simpan ulang.');
    }
  });
}
