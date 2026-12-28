import { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { pageOptions, getFooterLinks, type FooterLink } from '@/lib/content';
import { saveSection } from '@/lib/db';

// Daftar menu footer: pilih halaman dari daftar, tulisan menu boleh diubah.
export default function FooterLinksEditor({ col, heading }: { col: 1 | 2; heading: string }) {
  const [items, setItems] = useState<FooterLink[]>(() => getFooterLinks(col));
  const [to, setTo] = useState(pageOptions[0].to);
  const [label, setLabel] = useState('');
  const commit = (n: FooterLink[]) => { setItems(n); saveSection<FooterLink>(`desa-footer-links${col}`, n); };
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const page = pageOptions.find((p) => p.to === to)!;
    commit([...items, { id: `fl-${Date.now()}`, label: label.trim() || page.label, to }]);
    setLabel('');
  };
  const move = (i: number, d: number) => { const j = i + d; if (j < 0 || j >= items.length) return; const n = [...items]; [n[i], n[j]] = [n[j], n[i]]; commit(n); };
  return (
    <section className="admin-panel" style={{ marginBottom: 20 }}>
      <div className="panel-heading"><h2>{heading}</h2></div>
      <form className="form-grid" onSubmit={add} style={{ marginBottom: 16 }}>
        <label>Halaman tujuan
          <select value={to} onChange={(e) => setTo(e.target.value)}>{pageOptions.map((p) => <option key={p.to} value={p.to}>{p.label}</option>)}</select>
        </label>
        <label>Tulisan menu (kosongkan untuk memakai nama halaman)<input type="text" value={label} onChange={(e) => setLabel(e.target.value)} /></label>
        <button className="primary-button" type="submit" style={{ justifySelf: 'start' }}><Plus size={15} /> Tambah Menu</button>
      </form>
      <div className="table-wrap">
        <table className="admin-table">
          <thead><tr><th>Tulisan menu</th><th>Halaman</th><th>Aksi</th></tr></thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={it.id}>
                <td><input type="text" value={it.label} onChange={(e) => commit(items.map((x) => (x.id === it.id ? { ...x, label: e.target.value } : x)))} /></td>
                <td>
                  <select value={it.to} onChange={(e) => commit(items.map((x) => (x.id === it.id ? { ...x, to: e.target.value } : x)))}>{pageOptions.map((p) => <option key={p.to} value={p.to}>{p.label}</option>)}</select>
                </td>
                <td style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="icon-button" title="Naik" onClick={() => move(i, -1)}><ArrowUp size={15} /></button>
                  <button type="button" className="icon-button" title="Turun" onClick={() => move(i, 1)}><ArrowDown size={15} /></button>
                  <button type="button" className="icon-button" title="Hapus" onClick={() => commit(items.filter((x) => x.id !== it.id))}><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={3} className="muted" style={{ textAlign: 'center', padding: 24 }}>Belum ada menu.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
