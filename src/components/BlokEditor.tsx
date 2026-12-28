import { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react';
import { getBlok, saveBlok, tipeLabel, type Blok, type BlokTipe } from '@/lib/blok';

const blank = { eyebrow: '', title: '', desc: '', tipe: 'teks' as BlokTipe, isi: '', gambar: '', tombolLabel: '', link: '' };

// Editor bagian tambahan di bawah halaman (Beranda / Profil).
export default function BlokEditor({ page }: { page: string }) {
  const [items, setItems] = useState<Blok[]>(() => getBlok(page));
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState<string | null>(null);
  const commit = (next: Blok[]) => { setItems(next); saveBlok(page, next); };
  const set = (k: keyof typeof blank, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const reset = () => { setForm(blank); setEditingId(null); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() && !form.isi.trim() && !form.gambar.trim() && !form.link.trim()) return;
    commit(editingId ? items.map((b) => (b.id === editingId ? { ...b, ...form } : b)) : [...items, { id: `blok-${Date.now()}`, ...form, visible: true }]);
    reset();
  };
  const move = (i: number, d: number) => { const j = i + d; if (j < 0 || j >= items.length) return; const n = [...items]; [n[i], n[j]] = [n[j], n[i]]; commit(n); };
  const t = form.tipe;
  return (
    <section className="admin-panel" style={{ marginBottom: 20 }}>
      <div className="panel-heading"><h2>Bagian Tambahan (di bawah halaman)</h2></div>
      <p className="muted" style={{ fontSize: 12, marginBottom: 12 }}>Tambah section baru di bagian paling bawah halaman. Isi teks kecil, judul, dan penjelasan, lalu pilih jenis isinya.</p>
      <form className="form-grid" onSubmit={submit} style={{ marginBottom: 16 }}>
        <label>Teks kecil di atas judul<input type="text" value={form.eyebrow} onChange={(e) => set('eyebrow', e.target.value)} /></label>
        <label>Judul bagian<input type="text" value={form.title} onChange={(e) => set('title', e.target.value)} /></label>
        <label>Penjelasan bagian<textarea rows={2} value={form.desc} onChange={(e) => set('desc', e.target.value)} /></label>
        <label>Jenis isi
          <select value={t} onChange={(e) => set('tipe', e.target.value)}>
            {(Object.keys(tipeLabel) as BlokTipe[]).map((k) => <option key={k} value={k}>{tipeLabel[k]}</option>)}
          </select>
        </label>
        {(t === 'teks' || t === 'teks-gambar' || t === 'gambar') && <label>{t === 'gambar' ? 'Keterangan gambar (boleh kosong)' : 'Isi teks'}<textarea rows={t === 'gambar' ? 2 : 6} value={form.isi} onChange={(e) => set('isi', e.target.value)} />{t !== 'gambar' && <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-muted)' }}>Pisahkan paragraf dengan satu baris kosong.</span>}</label>}
        {(t === 'gambar' || t === 'teks-gambar') && <label>Link Google Drive gambar<input type="text" value={form.gambar} placeholder="https://drive.google.com/..." onChange={(e) => set('gambar', e.target.value)} /></label>}
        {t === 'tombol' && <label>Tulisan tombol<input type="text" value={form.tombolLabel} onChange={(e) => set('tombolLabel', e.target.value)} /></label>}
        {(t === 'tombol' || t === 'video') && <label>{t === 'video' ? 'Link video YouTube' : 'Link tujuan tombol'}<input type="text" value={form.link} placeholder="https://..." onChange={(e) => set('link', e.target.value)} /></label>}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="primary-button" type="submit"><Plus size={15} /> {editingId ? 'Simpan Bagian' : 'Tambah Bagian'}</button>
          {editingId && <button type="button" className="outline-button" onClick={reset}>Batal</button>}
        </div>
      </form>
      <div className="table-wrap">
        <table className="admin-table">
          <thead><tr><th>Judul</th><th>Jenis</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            {items.map((b, i) => (
              <tr key={b.id}>
                <td><strong>{b.title || '(tanpa judul)'}</strong></td>
                <td>{tipeLabel[b.tipe]}</td>
                <td>{b.visible ? 'Tampil' : 'Tersembunyi'}</td>
                <td style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="icon-button" title="Naik" onClick={() => move(i, -1)}><ArrowUp size={15} /></button>
                  <button type="button" className="icon-button" title="Turun" onClick={() => move(i, 1)}><ArrowDown size={15} /></button>
                  <button type="button" className="icon-button" title="Edit" onClick={() => { setEditingId(b.id); setForm({ eyebrow: b.eyebrow, title: b.title, desc: b.desc, tipe: b.tipe, isi: b.isi, gambar: b.gambar, tombolLabel: b.tombolLabel, link: b.link }); }}><Pencil size={15} /></button>
                  <button type="button" className="icon-button" title="Tampil/Sembunyi" onClick={() => commit(items.map((x) => (x.id === b.id ? { ...x, visible: !x.visible } : x)))}>{b.visible ? <Eye size={15} /> : <EyeOff size={15} />}</button>
                  <button type="button" className="icon-button" title="Hapus" onClick={() => { if (window.confirm('Yakin ingin menghapus bagian ini?')) commit(items.filter((x) => x.id !== b.id)); }}><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={4} className="muted" style={{ textAlign: 'center', padding: 24 }}>Belum ada bagian tambahan.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
