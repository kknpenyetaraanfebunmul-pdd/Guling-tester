import { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react';
import { getAdminList, saveAdminList, type SimpleItem } from '@/lib/db';

export interface ListLabels { title: string; subtitle?: string; meta?: string; heading: string; hint?: string; noun: string; titleArea?: boolean; subtitleArea?: boolean }

// Daftar yang bisa ditambah, diedit, diurutkan, disembunyikan, dan dihapus oleh admin.
export default function ListEditor({ section, defaults, labels }: { section: string; defaults: SimpleItem[]; labels: ListLabels }) {
  const [items, setItems] = useState<SimpleItem[]>(() => getAdminList(section, defaults));
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [meta, setMeta] = useState('');
  const commit = (next: SimpleItem[]) => { setItems(next); saveAdminList(section, next); };
  const reset = () => { setEditingId(null); setTitle(''); setSubtitle(''); setMeta(''); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const data = { title: title.trim(), subtitle: subtitle.trim(), meta: meta.trim() };
    commit(editingId ? items.map((it) => (it.id === editingId ? { ...it, ...data } : it)) : [...items, { id: `${section}-${Date.now()}`, ...data, visible: true }]);
    reset();
  };
  const move = (i: number, d: number) => {
    const j = i + d; if (j < 0 || j >= items.length) return;
    const next = [...items]; [next[i], next[j]] = [next[j], next[i]]; commit(next);
  };
  return (
    <section className="admin-panel" style={{ marginBottom: 20 }}>
      <div className="panel-heading"><h2>{labels.heading}</h2></div>
      {labels.hint && <p className="muted" style={{ fontSize: 12, marginBottom: 12 }}>{labels.hint}</p>}
      <form className="form-grid" onSubmit={submit} style={{ marginBottom: 16 }}>
        <label>{labels.title}
          {labels.titleArea ? <textarea rows={2} value={title} onChange={(e) => setTitle(e.target.value)} required /> : <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />}
        </label>
        {labels.subtitle && <label>{labels.subtitle}
          {labels.subtitleArea ? <textarea rows={2} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} /> : <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />}
        </label>}
        {labels.meta && <label>{labels.meta}<input type="text" value={meta} onChange={(e) => setMeta(e.target.value)} /></label>}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="primary-button" type="submit"><Plus size={15} /> {editingId ? `Simpan ${labels.noun}` : `Tambah ${labels.noun}`}</button>
          {editingId && <button type="button" className="outline-button" onClick={reset}>Batal</button>}
        </div>
      </form>
      <div className="table-wrap">
        <table className="admin-table">
          <thead><tr><th>{labels.title}</th>{labels.subtitle && <th>{labels.subtitle}</th>}{labels.meta && <th>{labels.meta}</th>}<th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={it.id}>
                <td><strong>{it.title}</strong></td>
                {labels.subtitle && <td>{it.subtitle}</td>}
                {labels.meta && <td>{it.meta}</td>}
                <td>{it.visible ? 'Tampil' : 'Tersembunyi'}</td>
                <td style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="icon-button" title="Naik" onClick={() => move(i, -1)}><ArrowUp size={15} /></button>
                  <button type="button" className="icon-button" title="Turun" onClick={() => move(i, 1)}><ArrowDown size={15} /></button>
                  <button type="button" className="icon-button" title="Edit" onClick={() => { setEditingId(it.id); setTitle(it.title); setSubtitle(it.subtitle); setMeta(it.meta); }}><Pencil size={15} /></button>
                  <button type="button" className="icon-button" title="Tampil/Sembunyi" onClick={() => commit(items.map((x) => (x.id === it.id ? { ...x, visible: !x.visible } : x)))}>{it.visible ? <Eye size={15} /> : <EyeOff size={15} />}</button>
                  <button type="button" className="icon-button" title="Hapus" onClick={() => { if (window.confirm('Yakin ingin menghapus item ini?')) commit(items.filter((x) => x.id !== it.id)); }}><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={5} className="muted" style={{ textAlign: 'center', padding: 24 }}>Belum ada data.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
