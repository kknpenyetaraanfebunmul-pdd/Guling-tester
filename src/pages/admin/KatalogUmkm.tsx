import AdminGrid, { Tile } from '@/components/AdminGrid';
import RichEditor from '@/components/RichEditor';
import SettingsForm from '@/components/SettingsForm';
import { umkmDefaults } from '@/lib/content';
import { useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import {
  getUmkmDokumentasi,
  getUmkmProduk,
  getUmkmRt,
  normalizeRt,
  saveUmkmDokumentasi,
  saveUmkmProduk,
  saveUmkmRt,
} from '@/lib/db';
import type { UmkmDokumentasiItem, UmkmProdukItem, UmkmRtItem } from '@/lib/types';

const SAVED_MSG = 'Tersimpan. Buka Katalog UMKM publik untuk melihat hasilnya.';

export default function KatalogUmkm() {
  const [activeRtFilter, setActiveRtFilter] = useState<string>('Semua');
  // Bagian 1: Peta Lokasi per RT
  const [rtList, setRtList] = useState<UmkmRtItem[]>(() => getUmkmRt());
  const [rtForm, setRtForm] = useState<Omit<UmkmRtItem, 'id' | 'visible'>>({
    rt: '',
    kampung: '',
    sektor: '',
    linkMaps: '',
    namaTempat: '',
    penanggungJawab: '',
    noWa: '',
  });
  const [editingRtId, setEditingRtId] = useState<string | null>(null);
  const [rtMsg, setRtMsg] = useState('');

  // Bagian 2: Katalog Produk
  const [produkList, setProdukList] = useState<UmkmProdukItem[]>(() => getUmkmProduk());
  const [produkForm, setProdukForm] = useState<Omit<UmkmProdukItem, 'id' | 'visible'>>({
    rt: rtList[0]?.rt || 'RT 01',
    foto: '',
    judul: '',
    deskripsi: '',
    nib: '',
    catatan: '',
    penanggungJawab: '',
    noWa: '',
  });
  const [editingProdukId, setEditingProdukId] = useState<string | null>(null);
  const [produkMsg, setProdukMsg] = useState('');

  // Bagian 3: Dokumentasi Kegiatan
  const [dokList, setDokList] = useState<UmkmDokumentasiItem[]>(() => getUmkmDokumentasi());
  const [dokForm, setDokForm] = useState<Omit<UmkmDokumentasiItem, 'id' | 'visible'>>({
    foto: '',
    judul: '',
    tanggal: '',
    deskripsiSingkat: '',
    deskripsiLengkap: '',
  });
  const [editingDokId, setEditingDokId] = useState<string | null>(null);
  const [dokMsg, setDokMsg] = useState('');

  const flashMsg = (setter: (v: string) => void) => {
    setter(SAVED_MSG);
    window.setTimeout(() => setter(''), 3500);
  };

  // Handlers Bagian 1
  const submitRt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rtForm.rt.trim() || !rtForm.kampung.trim()) return;
    const normalized = normalizeRt(rtForm.rt);
    const next = editingRtId
      ? rtList.map((item) => (item.id === editingRtId ? { ...item, ...rtForm, rt: normalized } : item))
      : [...rtList, { id: `rt-${Date.now()}`, ...rtForm, rt: normalized, visible: true }];
    setRtList(next);
    saveUmkmRt(next);
    setEditingRtId(null);
    setRtForm({ rt: '', kampung: '', sektor: '', linkMaps: '', namaTempat: '', penanggungJawab: '', noWa: '' });
    flashMsg(setRtMsg);
  };

  const toggleRt = (id: string) => {
    const next = rtList.map((i) => (i.id === id ? { ...i, visible: !i.visible } : i));
    setRtList(next);
    saveUmkmRt(next);
  };

  const deleteRt = (id: string) => {
    const next = rtList.filter((i) => i.id !== id);
    setRtList(next);
    saveUmkmRt(next);
  };

  // Handlers Bagian 2
  const submitProduk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!produkForm.judul.trim()) return;
    const normalized = normalizeRt(produkForm.rt);
    const next = editingProdukId
      ? produkList.map((item) => (item.id === editingProdukId ? { ...item, ...produkForm, rt: normalized } : item))
      : [...produkList, { id: `um-${Date.now()}`, ...produkForm, rt: normalized, visible: true }];
    setProdukList(next);
    saveUmkmProduk(next);
    setEditingProdukId(null);
    setProdukForm({ rt: rtList[0]?.rt || 'RT 01', foto: '', judul: '', deskripsi: '', nib: '', catatan: '', penanggungJawab: '', noWa: '' });
    flashMsg(setProdukMsg);
  };

  const toggleProduk = (id: string) => {
    const next = produkList.map((i) => (i.id === id ? { ...i, visible: !i.visible } : i));
    setProdukList(next);
    saveUmkmProduk(next);
  };

  const deleteProduk = (id: string) => {
    const next = produkList.filter((i) => i.id !== id);
    setProdukList(next);
    saveUmkmProduk(next);
  };

  // Handlers Bagian 3
  const submitDok = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dokForm.judul.trim() || !dokForm.tanggal) return;
    const next = editingDokId
      ? dokList.map((item) => (item.id === editingDokId ? { ...item, ...dokForm } : item))
      : [{ id: `dok-${Date.now()}`, ...dokForm, visible: true }, ...dokList];
    setDokList(next);
    saveUmkmDokumentasi(next);
    setEditingDokId(null);
    setDokForm({ foto: '', judul: '', tanggal: '', deskripsiSingkat: '', deskripsiLengkap: '' });
    flashMsg(setDokMsg);
  };

  const toggleDok = (id: string) => {
    const next = dokList.map((i) => (i.id === id ? { ...i, visible: !i.visible } : i));
    setDokList(next);
    saveUmkmDokumentasi(next);
  };

  const deleteDok = (id: string) => {
    const next = dokList.filter((i) => i.id !== id);
    setDokList(next);
    saveUmkmDokumentasi(next);
  };

  const sortedRtNames = Array.from(new Set(produkList.map((p) => p.rt)))
    .filter((rt) => activeRtFilter === 'Semua' || rt === activeRtFilter)
    .sort();
  const visibleRtRows = activeRtFilter === 'Semua' ? rtList : rtList.filter((r) => r.rt === activeRtFilter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="admin-heading">
        <div>
          <span className="eyebrow">PENGELOLAAN EKONOMI KELURAHAN</span>
          <h1>Katalog UMKM</h1>
          <p>Kelola peta lokasi per RT, katalog produk UMKM, dan dokumentasi kegiatan.</p>
        </div>
      </div>

<AdminGrid>
<Tile id="judul" title="Judul Halaman" desc="Judul dan kalimat pembuka di bagian atas halaman Katalog UMKM.">
      <SettingsForm section="halaman-umkm" title="Identitas dan Judul Halaman" defaults={umkmDefaults} fields={[{ key: 'heroEyebrow', label: 'Teks kecil di atas judul' }, { key: 'heroTitle', label: 'Judul halaman' }, { key: 'heroDesc', label: 'Kalimat pembuka halaman', area: true }]} />

</Tile>
<Tile id="rt" title="Peta Lokasi per RT" desc="Data tiap RT: nama kampung, sektor usaha, penanggung jawab, nomor WhatsApp, dan lokasi peta.">
      {/* BAGIAN 1: Peta Lokasi per RT */}
      <section className="admin-panel">
        <div className="panel-heading">
          <h2>1. Peta Lokasi per RT</h2>
          {rtMsg && <span style={{ fontSize: '12px', color: 'var(--primary-2)', fontWeight: 700 }}>{rtMsg}</span>}
        </div>
        <form className="form-grid" onSubmit={submitRt} style={{ marginBottom: '20px' }}>
          <div className="form-two">
            <label>RT (contoh: RT 01)
              <input type="text" required value={rtForm.rt} onChange={(e) => setRtForm({ ...rtForm, rt: e.target.value })} placeholder="RT 01" />
            </label>
            <label>Kampung
              <input type="text" required value={rtForm.kampung} onChange={(e) => setRtForm({ ...rtForm, kampung: e.target.value })} placeholder="Kampung Mandiri / BUMRT" />
            </label>
          </div>
          <label>Sektor
            <input type="text" value={rtForm.sektor} onChange={(e) => setRtForm({ ...rtForm, sektor: e.target.value })} placeholder="Contoh: Kerajinan Manik-Manik & Katering UP2K" />
          </label>
          <div className="form-two">
            <label>Link Google Maps (opsional)
              <input type="url" value={rtForm.linkMaps} onChange={(e) => setRtForm({ ...rtForm, linkMaps: e.target.value })} placeholder="Tempel link dari tombol Bagikan Google Maps" />
            </label>
            <label>Nama tempat di peta (disarankan)
              <input type="text" value={rtForm.namaTempat || ''} onChange={(e) => setRtForm({ ...rtForm, namaTempat: e.target.value })} placeholder="Contoh: Air Terjun Tagor, Samarinda" />
            </label>
            <label>Penanggung Jawab
              <input type="text" value={rtForm.penanggungJawab} onChange={(e) => setRtForm({ ...rtForm, penanggungJawab: e.target.value })} placeholder="Contoh: Bu Erna" />
            </label>
          </div>
          <label>Nomor WhatsApp PJ
            <input type="text" value={rtForm.noWa} onChange={(e) => setRtForm({ ...rtForm, noWa: e.target.value })} placeholder="081234567890" />
          </label>
          <div className="preview-card">
            <small>PRATINJAU</small>
            <strong>{rtForm.rt ? normalizeRt(rtForm.rt) : 'RT 01'} {rtForm.kampung || 'Kampung Mandiri'}</strong>
            <span className="muted">{rtForm.sektor || 'Sektor usaha RT'}</span>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="submit" className="primary-button">
              <Plus size={15} /> {editingRtId ? 'Perbarui RT' : 'Tambah RT'}
            </button>
            <button type="button" className="outline-button" onClick={() => { saveUmkmRt(rtList); flashMsg(setRtMsg); }}>
              <Save size={15} /> Simpan
            </button>
          </div>
        </form>

        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>RT</th><th>Kampung</th><th>Sektor</th><th>Link Maps</th><th>Penanggung Jawab</th><th>Status</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              {visibleRtRows.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.rt}</strong></td>
                  <td>{item.kampung}</td>
                  <td>{item.sektor}</td>
                  <td>{item.linkMaps ? <a href={item.linkMaps} target="_blank" rel="noreferrer" className="text-link">Buka Maps</a> : '-'}</td>
                  <td>{item.penanggungJawab}</td>
                  <td>{item.visible ? 'Tampil' : 'Tersembunyi'}</td>
                  <td className="actions">
                    <button type="button" className="table-action" onClick={() => { setEditingRtId(item.id); setRtForm({ rt: item.rt, kampung: item.kampung, sektor: item.sektor, linkMaps: item.linkMaps, namaTempat: item.namaTempat || '', penanggungJawab: item.penanggungJawab, noWa: item.noWa }); }}><Pencil size={13} /></button>
                    <button type="button" className="table-action" onClick={() => toggleRt(item.id)}>{item.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
                    <button type="button" className="table-action danger" onClick={() => deleteRt(item.id)}><Trash2 size={13} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

</Tile>
<Tile id="produk" title="Katalog Produk" desc="Produk warga per RT: foto, nama, deskripsi, NIB, dan catatan harga.">
      <div className="admin-panel" style={{ padding: '14px 18px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', marginRight: '4px' }}>Filter RT:</span>
          {['Semua', ...rtList.map((r) => r.rt)].map((rt) => (
            <button
              key={rt}
              type="button"
              className={activeRtFilter === rt ? 'pill-button active' : 'pill-button'}
              onClick={() => {
                setActiveRtFilter(rt);
                if (rt !== 'Semua') setProdukForm((prev) => ({ ...prev, rt }));
              }}
            >
              {rt}
            </button>
          ))}
        </div>
      </div>

      {/* BAGIAN 2: Katalog Produk */}
      <section className="admin-panel">
        <div className="panel-heading">
          <h2>2. Katalog Produk</h2>
          {produkMsg && <span style={{ fontSize: '12px', color: 'var(--primary-2)', fontWeight: 700 }}>{produkMsg}</span>}
        </div>
        <form className="form-grid" onSubmit={submitProduk} style={{ marginBottom: '20px' }}>
          <label>Pilih RT
            <select value={produkForm.rt} onChange={(e) => setProdukForm({ ...produkForm, rt: e.target.value })}>
              {rtList.map((r) => <option key={r.id} value={r.rt}>{r.rt} — {r.kampung}</option>)}
            </select>
          </label>
          <label>Foto Produk (URL Gambar)
            <input type="url" value={produkForm.foto} onChange={(e) => setProdukForm({ ...produkForm, foto: e.target.value })} placeholder="https://..." />
          </label>
          <label>Judul Produk
            <input type="text" required value={produkForm.judul} onChange={(e) => setProdukForm({ ...produkForm, judul: e.target.value })} placeholder="Contoh: Kerajinan Manik-Manik" />
          </label>
          <label>Deskripsi Produk
            <textarea rows={2} value={produkForm.deskripsi} onChange={(e) => setProdukForm({ ...produkForm, deskripsi: e.target.value })} placeholder="Keterangan produk..." />
          </label>
          <div className="form-two">
            <label>NIB / Terdaftar
              <input type="text" value={produkForm.nib} onChange={(e) => setProdukForm({ ...produkForm, nib: e.target.value })} placeholder="Contoh: NIB: 1234567890 atau Terdaftar" />
            </label>
            <label>Catatan (opsional)
              <input type="text" value={produkForm.catatan} onChange={(e) => setProdukForm({ ...produkForm, catatan: e.target.value })} placeholder="Catatan khusus pesanan..." />
            </label>
          </div>
          <div className="form-two">
            <label>Penanggung Jawab (opsional)
              <input type="text" value={produkForm.penanggungJawab} onChange={(e) => setProdukForm({ ...produkForm, penanggungJawab: e.target.value })} placeholder="Kosongkan untuk pakai PJ RT" />
            </label>
            <label>No. WhatsApp Produk (opsional)
              <input type="text" value={produkForm.noWa} onChange={(e) => setProdukForm({ ...produkForm, noWa: e.target.value })} placeholder="Kosongkan untuk pakai WA RT" />
            </label>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="submit" className="primary-button">
              <Plus size={15} /> {editingProdukId ? 'Perbarui Produk' : 'Tambah Produk'}
            </button>
            <button type="button" className="outline-button" onClick={() => { saveUmkmProduk(produkList); flashMsg(setProdukMsg); }}>
              <Save size={15} /> Simpan
            </button>
          </div>
        </form>

        {sortedRtNames.map((rtName) => (
          <div key={rtName} style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--primary-2)' }}>{rtName}</h3>
            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Judul Produk</th><th>NIB</th><th>Penanggung Jawab</th><th>Status</th><th>Aksi</th></tr>
                </thead>
                <tbody>
                  {produkList.filter((p) => p.rt === rtName).map((item) => (
                    <tr key={item.id}>
                      <td><strong>{item.judul}</strong></td>
                      <td>{item.nib || '-'}</td>
                      <td>{item.penanggungJawab || '-'}</td>
                      <td>{item.visible ? 'Tampil' : 'Tersembunyi'}</td>
                      <td className="actions">
                        <button type="button" className="table-action" onClick={() => { setEditingProdukId(item.id); setProdukForm({ rt: item.rt, foto: item.foto, judul: item.judul, deskripsi: item.deskripsi, nib: item.nib, catatan: item.catatan, penanggungJawab: item.penanggungJawab, noWa: item.noWa }); }}><Pencil size={13} /></button>
                        <button type="button" className="table-action" onClick={() => toggleProduk(item.id)}>{item.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
                        <button type="button" className="table-action danger" onClick={() => deleteProduk(item.id)}><Trash2 size={13} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </section>

</Tile>
<Tile id="dokumentasi" title="Dokumentasi Kegiatan" desc="Foto dan cerita kegiatan UMKM yang muncul sebagai pop-up di website.">
      {/* BAGIAN 3: Dokumentasi Kegiatan */}
      <section className="admin-panel">
        <div className="panel-heading">
          <h2>3. Dokumentasi Kegiatan</h2>
          {dokMsg && <span style={{ fontSize: '12px', color: 'var(--primary-2)', fontWeight: 700 }}>{dokMsg}</span>}
        </div>
        <form className="form-grid" onSubmit={submitDok} style={{ marginBottom: '20px' }}>
          <div className="form-two">
            <label>Foto Kegiatan (URL Gambar)
              <input type="url" value={dokForm.foto} onChange={(e) => setDokForm({ ...dokForm, foto: e.target.value })} placeholder="https://..." />
            </label>
            <label>Tanggal Kegiatan
              <input type="date" required value={dokForm.tanggal} onChange={(e) => setDokForm({ ...dokForm, tanggal: e.target.value })} />
            </label>
          </div>
          <label>Judul Kegiatan
            <input type="text" required value={dokForm.judul} onChange={(e) => setDokForm({ ...dokForm, judul: e.target.value })} placeholder="Contoh: Launching BUMRT 2022" />
          </label>
          <label>Deskripsi Singkat (1 kalimat di kartu)
            <input type="text" value={dokForm.deskripsiSingkat} onChange={(e) => setDokForm({ ...dokForm, deskripsiSingkat: e.target.value })} placeholder="Ringkasan singkat kegiatan..." />
          </label>
          <RichEditor label="Deskripsi Lengkap (tampil di popup saat diklik)" value={dokForm.deskripsiLengkap} onChange={(html) => setDokForm((prev) => ({ ...prev, deskripsiLengkap: html }))} />
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="submit" className="primary-button">
              <Plus size={15} /> {editingDokId ? 'Perbarui Dokumentasi' : 'Tambah Dokumentasi'}
            </button>
            <button type="button" className="outline-button" onClick={() => { saveUmkmDokumentasi(dokList); flashMsg(setDokMsg); }}>
              <Save size={15} /> Simpan
            </button>
          </div>
        </form>

        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Judul Kegiatan</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              {dokList.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.judul}</strong></td>
                  <td>{item.tanggal}</td>
                  <td>{item.visible ? 'Tampil' : 'Tersembunyi'}</td>
                  <td className="actions">
                    <button type="button" className="table-action" onClick={() => { setEditingDokId(item.id); setDokForm({ foto: item.foto, judul: item.judul, tanggal: item.tanggal, deskripsiSingkat: item.deskripsiSingkat, deskripsiLengkap: item.deskripsiLengkap }); }}><Pencil size={13} /></button>
                    <button type="button" className="table-action" onClick={() => toggleDok(item.id)}>{item.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
                    <button type="button" className="table-action danger" onClick={() => deleteDok(item.id)}><Trash2 size={13} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
</Tile>
</AdminGrid>
    </div>
  );
}
