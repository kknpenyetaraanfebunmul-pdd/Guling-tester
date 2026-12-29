import AdminGrid, { Tile } from '@/components/AdminGrid';
import SettingsForm from '@/components/SettingsForm';
import { ppidDefaults } from '@/lib/content';
import { useEffect, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react';
import { getAdminList, saveAdminList, type SimpleItem } from '@/lib/db';

const listConfigs: Record<string, { title: string; desc: string; labelTitle: string; labelSub: string; labelMeta: string; defaults: SimpleItem[] }> = {
  transparansi: {
    title: 'PPID', desc: 'Publikasikan dokumen Renstra, Renja, dan Maklumat Pelayanan (Link Google Drive).',
    labelTitle: 'Nama Dokumen PPID', labelSub: 'Tahun / Jenis', labelMeta: 'Link Google Drive',
    defaults: [
      { id: 't1', title: 'Renstra Kecamatan Sungai Pinang 2025–2029', subtitle: 'Renstra 2025', meta: 'PDF · 4.8 MB', visible: true },
      { id: 't2', title: 'Renja Kelurahan Gunung Lingai 2025–2026', subtitle: 'Renja 2025', meta: 'PDF · 2.1 MB', visible: true },
      { id: 't3', title: 'Maklumat Pelayanan Kelurahan', subtitle: 'Maklumat 2026', meta: 'PDF · 0.6 MB', visible: true },
    ],
  },
  mou: {
    title: 'MOU', desc: 'Kelola dokumen kerja sama (MOU) dengan dinas terkait.',
    labelTitle: 'Nama Dokumen MOU', labelSub: 'Keterangan / tahun (contoh: MOU · 2025)', labelMeta: 'Link Google Drive',
    defaults: [{ id: 'sm1', title: 'MoU Pemasaran Lele Hidup dengan Dinas Perdagangan', subtitle: 'MOU · 2025', meta: 'PDF · 1.4 MB', visible: true }],
  },
  sk: {
    title: 'SK', desc: 'Kelola SK dan AD/ART kelembagaan (BUMRT, Kampung Mandiri, UP2K, Poktan, Bank Sampah).',
    labelTitle: 'Nama Dokumen SK', labelSub: 'Kategori (BUMRT / Kampung Mandiri / UP2K / Poktan / Bank Sampah)', labelMeta: 'Link Google Drive',
    defaults: [{ id: 'sm2', title: 'SK BUMRT Kelurahan Gunung Lingai', subtitle: 'BUMRT', meta: 'PDF · 1.9 MB', visible: true }],
  },
};

export default function Placeholder({ section = 'transparansi', embedded = false }: { section?: string; embedded?: boolean }) {

  const [items, setItems] = useState<SimpleItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [meta, setMeta] = useState('');


  useEffect(() => {
    if (section in listConfigs) setItems(getAdminList(section, listConfigs[section].defaults));
  }, [section]);

  const cfg = listConfigs[section] || listConfigs.transparansi;

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const next = editingId
      ? items.map((it) => it.id === editingId ? { ...it, title: title.trim(), subtitle: subtitle.trim(), meta: meta.trim() } : it)
      : [{ id: `${section}-${Date.now()}`, title: title.trim(), subtitle: subtitle.trim(), meta: meta.trim(), visible: true }, ...items];

    setItems(next);
    saveAdminList(section, next);
    setEditingId(null); setTitle(''); setSubtitle(''); setMeta('');
  };

  const editItem = (it: SimpleItem) => {
    setEditingId(it.id);
    setTitle(it.title);
    setSubtitle(it.subtitle);
    setMeta(it.meta);
  };

  const toggleItem = (id: string) => {
    const next = items.map((it) => it.id === id ? { ...it, visible: !it.visible } : it);
    setItems(next);
    saveAdminList(section, next);
  };

  const removeItem = (id: string) => {
    if (!window.confirm('Yakin ingin menghapus item ini?')) return;
    const next = items.filter((it) => it.id !== id);
    setItems(next);
    saveAdminList(section, next);
  };

  return (
    <>
      {!embedded && <>
        <div className="admin-heading"><div><span className="eyebrow">PENGELOLAAN DESA</span><h1>{cfg.title}</h1><p>{cfg.desc}</p></div></div>
      </>}
      {embedded ? <>
      <div className="admin-panel" style={{ marginBottom: 20 }}>
        <form className="form-grid" onSubmit={addItem}>
          <label>{cfg.labelTitle}
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={`Masukkan ${cfg.labelTitle.toLowerCase()}`} required />
          </label>
          <label>
            {cfg.labelSub}
            <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder={`Masukkan ${cfg.labelSub.toLowerCase()}`} />
          </label>

          <label>{cfg.labelMeta}
              <input type="text" value={meta} onChange={(e) => setMeta(e.target.value)} placeholder="https://drive.google.com/..." />
            </label>

          <button className="primary-button" type="submit" style={{ marginTop: '10px' }}>
            <Plus size={16} /> {editingId ? `Simpan ${cfg.title}` : `Tambah ${cfg.title}`}
          </button>
        </form>
      </div>

      <div className="admin-panel">
        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{cfg.labelTitle}</th>
                <th>{cfg.labelSub}</th>
                <th>{cfg.labelMeta}</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id}>
                  <td data-label={cfg.labelTitle}><strong>{it.title}</strong></td>
                  <td data-label={cfg.labelSub}>{it.subtitle}</td>
                  <td data-label={cfg.labelMeta}>{it.meta}</td>
                  <td data-label="Status">{it.visible ? 'Tampil' : 'Tersembunyi'}</td>
                  <td data-label="Aksi" style={{ display: 'flex', gap: 8 }}>
                    <button type="button" className="icon-button" onClick={() => editItem(it)} title="Edit"><Pencil size={16} /></button>
                    <button type="button" className="icon-button" onClick={() => toggleItem(it.id)} title="Tampil/Sembunyi">{it.visible ? <Eye size={16} /> : <EyeOff size={16} />}</button>
                    <button type="button" className="icon-button" onClick={() => removeItem(it.id)} title="Hapus"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', padding: '30px' }} className="muted">Belum ada data.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
      </> : <AdminGrid>
<Tile id="judul" title="Judul Halaman" desc="Judul halaman PPID dan judul bagian dokumen wajib.">
        <SettingsForm section="halaman-ppid" title="Identitas dan Judul Halaman" defaults={ppidDefaults} fields={[{ key: 'heroEyebrow', label: 'Teks kecil di atas judul' }, { key: 'heroTitle', label: 'Judul halaman' }, { key: 'heroDesc', label: 'Kalimat pembuka halaman', area: true }]} />
        <SettingsForm section="halaman-ppid" title="Judul Bagian Dokumen Wajib" defaults={ppidDefaults} fields={[{ key: 'docEyebrow', label: 'Teks kecil' }, { key: 'docTitle', label: 'Judul bagian' }]} />
</Tile>
<Tile id="dokumen" title="Dokumen" desc="Menambah dokumen PPID (Renstra, Renja, Maklumat) lewat link Google Drive, serta mengedit atau menghapusnya.">
      <div className="admin-panel" style={{ marginBottom: 20 }}>
        <form className="form-grid" onSubmit={addItem}>
          <label>{cfg.labelTitle}
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={`Masukkan ${cfg.labelTitle.toLowerCase()}`} required />
          </label>
          <label>
            {cfg.labelSub}
            <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder={`Masukkan ${cfg.labelSub.toLowerCase()}`} />
          </label>

          <label>{cfg.labelMeta}
              <input type="text" value={meta} onChange={(e) => setMeta(e.target.value)} placeholder="https://drive.google.com/..." />
            </label>

          <button className="primary-button" type="submit" style={{ marginTop: '10px' }}>
            <Plus size={16} /> {editingId ? `Simpan ${cfg.title}` : `Tambah ${cfg.title}`}
          </button>
        </form>
      </div>

      <div className="admin-panel">
        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{cfg.labelTitle}</th>
                <th>{cfg.labelSub}</th>
                <th>{cfg.labelMeta}</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id}>
                  <td data-label={cfg.labelTitle}><strong>{it.title}</strong></td>
                  <td data-label={cfg.labelSub}>{it.subtitle}</td>
                  <td data-label={cfg.labelMeta}>{it.meta}</td>
                  <td data-label="Status">{it.visible ? 'Tampil' : 'Tersembunyi'}</td>
                  <td data-label="Aksi" style={{ display: 'flex', gap: 8 }}>
                    <button type="button" className="icon-button" onClick={() => editItem(it)} title="Edit"><Pencil size={16} /></button>
                    <button type="button" className="icon-button" onClick={() => toggleItem(it.id)} title="Tampil/Sembunyi">{it.visible ? <Eye size={16} /> : <EyeOff size={16} />}</button>
                    <button type="button" className="icon-button" onClick={() => removeItem(it.id)} title="Hapus"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', padding: '30px' }} className="muted">Belum ada data.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
</Tile>
      </AdminGrid>}
    </>
  );
}
