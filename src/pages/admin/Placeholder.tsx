import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Eye, EyeOff, HardDrive, Pencil, Plus, Trash2, Upload, Image as ImageIcon, X } from 'lucide-react';
import { getAdminList, getAdminSettings, saveAdminList, saveAdminSettings, type SimpleItem } from '@/lib/db';

const listConfigs: Record<string, { title: string; desc: string; labelTitle: string; labelSub: string; labelMeta: string; defaults: SimpleItem[] }> = {
  data: {
    title: 'Data Desa', desc: 'Kelola statistik penduduk, wilayah, dan ringkasan data desa.',
    labelTitle: 'Judul Indikator', labelSub: 'Nilai / Angka', labelMeta: 'Keterangan',
    defaults: [
      { id: 'd1', title: 'Total Penduduk', subtitle: '4.280 Jiwa', meta: 'Update 2026', visible: true },
      { id: 'd2', title: 'Kepala Keluarga', subtitle: '1.190 KK', meta: 'Update 2026', visible: true },
      { id: 'd3', title: 'Luas Wilayah', subtitle: '12,4 km²', meta: '4 Dusun', visible: true },
    ],
  },
  transparansi: {
    title: 'Transparansi', desc: 'Publikasikan dokumen APBDes dan laporan desa.',
    labelTitle: 'Nama Dokumen', labelSub: 'Tahun / Jenis', labelMeta: 'Ukuran / Link',
    defaults: [
      { id: 't1', title: 'APBDes Tahun 2026', subtitle: 'Anggaran 2026', meta: 'PDF · 1.2 MB', visible: true },
      { id: 't2', title: 'Laporan Realisasi Semester I', subtitle: 'Laporan 2026', meta: 'PDF · 840 KB', visible: true },
    ],
  },
  layanan: {
    title: 'Layanan', desc: 'Atur daftar layanan administrasi dan persyaratannya.',
    labelTitle: 'Nama Layanan', labelSub: 'Persyaratan', labelMeta: 'Estimasi Waktu',
    defaults: [
      { id: 'l1', title: 'Surat Keterangan Domisili', subtitle: 'KTP & KK asli', meta: '1 Hari Kerja', visible: true },
      { id: 'l2', title: 'Surat Pengantar SKCK', subtitle: 'KTP, KK, Pengantar RT/RW', meta: '1 Hari Kerja', visible: true },
    ],
  },
  galeri: {
    title: 'Galeri', desc: 'Kelola dokumentasi foto kegiatan Kelurahan Gunung Lingai.',
    labelTitle: 'Judul Kegiatan', labelSub: 'Foto Kegiatan', labelMeta: 'Tanggal',
    defaults: [
      { id: 'g1', title: 'Kerja Bakti Bersih Desa', subtitle: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800', meta: '2026-12-01', visible: true },
    ],
  },
  umkm: {
    title: 'UMKM', desc: 'Kelola daftar produk unggulan dan pelaku usaha desa.',
    labelTitle: 'Nama Usaha / Produk', labelSub: 'Foto Produk', labelMeta: 'Kontak / Harga',
    defaults: [
      { id: 'u1', title: 'Keripik Singkong Makmur', subtitle: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800', meta: 'Rp 15.000 · 0812xxxx', visible: true },
    ],
  },
};

const settingConfigs: Record<string, { title: string; desc: string; fields: { key: string; label: string; placeholder: string; area?: boolean }[]; defaults: Record<string, string> }> = {
  profil: {
    title: 'Profil Desa', desc: 'Kelola informasi umum, sejarah singkat, dan visi misi desa.',
    fields: [
      { key: 'nama', label: 'Nama Desa', placeholder: 'Kelurahan Gunung Lingai' },
      { key: 'kepala', label: 'Kepala Desa', placeholder: 'Budi Santoso' },
      { key: 'visi', label: 'Visi Desa', placeholder: 'Mewujudkan desa mandiri dan sejahtera...', area: true },
      { key: 'misi', label: 'Misi Desa', placeholder: 'Meningkatkan pelayanan publik...', area: true },
    ],
    defaults: { nama: 'Kelurahan Gunung Lingai', kepala: 'Budi Santoso', visi: 'Mewujudkan Kelurahan Gunung Lingai yang mandiri, transparan, dan sejahtera.', misi: 'Meningkatkan pelayanan warga dan pembangunan berbasis gotong royong.' },
  },
  pengaturan: {
    title: 'Pengaturan', desc: 'Sesuaikan identitas website dan kontak resmi balai desa.',
    fields: [
      { key: 'judul', label: 'Judul Website', placeholder: 'Kelurahan Gunung Lingai — Website Resmi Desa' },
      { key: 'alamat', label: 'Alamat Balai Desa', placeholder: 'Jl. Raya Gunung Lingai No. 1' },
      { key: 'telepon', label: 'Telepon / WhatsApp', placeholder: '0812-3456-7890' },
      { key: 'jam', label: 'Jam Layanan', placeholder: 'Senin - Jumat, 08:00 - 15:00 WIB' },
    ],
    defaults: { judul: 'Kelurahan Gunung Lingai — Website Resmi Desa', alamat: 'Jl. Raya Gunung Lingai No. 1, Kec. Gunung Lingai', telepon: '0812-3456-7890', jam: 'Senin - Jumat, 08:00 - 15:00 WIB' },
  },
};

const defaultWilayah: SimpleItem[] = [
  { id: 'w1', title: 'Lingkungan Gunung Lingai Indah', subtitle: 'Ketua: Pak Ahmad', meta: '420 KK · 6 RT', visible: true },
  { id: 'w2', title: 'Lingkungan Sungai Pinang', subtitle: 'Ketua: Pak Hendra', meta: '310 KK · 4 RT', visible: true },
  { id: 'w3', title: 'Lingkungan Bukit Sejahtera', subtitle: 'Ketua: Bu Rina', meta: '280 KK · 4 RT', visible: true },
];

export default function Placeholder() {
  const { pathname } = useLocation();
  const section = pathname.split('/').pop() || 'profil';
  const isSettings = section in settingConfigs;
  
  const isImageUpload = section === 'galeri' || section === 'umkm';

  // Ref untuk memicu input file secara manual
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [settings, setSettings] = useState<Record<string, string>>({});
  const [savedMsg, setSavedMsg] = useState('');

  const [items, setItems] = useState<SimpleItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [meta, setMeta] = useState('');

  const [wilayah, setWilayah] = useState<SimpleItem[]>([]);
  const [editingWId, setEditingWId] = useState<string | null>(null);
  const [wTitle, setWTitle] = useState('');
  const [wSub, setWSub] = useState('');
  const [wMeta, setWMeta] = useState('');

  useEffect(() => {
    setSavedMsg('');
    if (isSettings) {
      const cfg = settingConfigs[section];
      setSettings(getAdminSettings(section, cfg.defaults));
      if (section === 'profil') setWilayah(getAdminList('wilayah', defaultWilayah));
    } else if (section in listConfigs) {
      const cfg = listConfigs[section];
      setItems(getAdminList(section, cfg.defaults));
    }
  }, [section, isSettings]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran gambar terlalu besar. Maksimal 2MB untuk saat ini.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setSubtitle(reader.result as string);
    };
    reader.readAsDataURL(file);
    
    // Reset value input agar bisa memilih file yang sama jika ingin mengupload ulang
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (isSettings) {
    const cfg = settingConfigs[section];
    const onSave = (e: React.FormEvent) => {
      e.preventDefault();
      saveAdminSettings(section, settings);
      setSavedMsg('Perubahan tersimpan.');
    };
    const addWilayah = (e: React.FormEvent) => {
      e.preventDefault();
      if (!wTitle.trim()) return;
      const next = editingWId
        ? wilayah.map((it) => it.id === editingWId ? { ...it, title: wTitle.trim(), subtitle: wSub.trim(), meta: wMeta.trim() } : it)
        : [{ id: `w-${Date.now()}`, title: wTitle.trim(), subtitle: wSub.trim(), meta: wMeta.trim(), visible: true }, ...wilayah];
      setWilayah(next);
      saveAdminList('wilayah', next);
      setEditingWId(null); setWTitle(''); setWSub(''); setWMeta('');
    };
    const editWilayah = (it: SimpleItem) => { setEditingWId(it.id); setWTitle(it.title); setWSub(it.subtitle); setWMeta(it.meta); };
    const toggleWilayah = (id: string) => {
      const next = wilayah.map((it) => it.id === id ? { ...it, visible: !it.visible } : it);
      setWilayah(next);
      saveAdminList('wilayah', next);
    };
    const removeWilayah = (id: string) => {
      const next = wilayah.filter((it) => it.id !== id);
      setWilayah(next);
      saveAdminList('wilayah', next);
    };

    return (
      <>
        <div className="admin-heading"><div><span className="eyebrow">PENGELOLAAN DESA</span><h1>{cfg.title}</h1><p>{cfg.desc}</p></div></div>
        <div className="admin-panel" style={{ marginBottom: 20 }}>
          <form className="form-grid" onSubmit={onSave}>
            {cfg.fields.map((f) => (
              <label key={f.key}>
                {f.label}
                {f.area ? (
                  <textarea rows={3} value={settings[f.key] || ''} placeholder={f.placeholder} onChange={(e) => setSettings({ ...settings, [f.key]: e.target.value })} />
                ) : (
                  <input type="text" value={settings[f.key] || ''} placeholder={f.placeholder} onChange={(e) => setSettings({ ...settings, [f.key]: e.target.value })} />
                )}
              </label>
            ))}
            {savedMsg && <p className="success-message">{savedMsg}</p>}
            <button className="primary-button" type="submit">Simpan Perubahan</button>
          </form>
        </div>
        {section === 'profil' && (
          <>
            <div className="admin-heading" style={{ marginTop: 28 }}><div><span className="eyebrow">WILAYAH ANAK / LINGKUNGAN</span><h2>Daftar Desa / Lingkungan di Kelurahan</h2></div></div>
            <div className="admin-panel" style={{ marginBottom: 20 }}>
              <form className="form-grid" onSubmit={addWilayah}>
                <label>Nama Desa / Lingkungan<input type="text" value={wTitle} onChange={(e) => setWTitle(e.target.value)} placeholder="Contoh: Lingkungan Gunung Lingai Indah" required /></label>
                <label>Ketua / Kepala<input type="text" value={wSub} onChange={(e) => setWSub(e.target.value)} placeholder="Contoh: Ketua: Pak Ahmad" /></label>
                <label>Keterangan (KK / RT)<input type="text" value={wMeta} onChange={(e) => setWMeta(e.target.value)} placeholder="Contoh: 420 KK · 6 RT" /></label>
                <button className="primary-button" type="submit"><Plus size={16} /> {editingWId ? 'Simpan Wilayah' : 'Tambah Wilayah'}</button>
              </form>
            </div>
            <div className="admin-panel">
              <div className="table-wrap">
                <table className="admin-table">
                  <thead><tr><th>Nama Wilayah</th><th>Ketua / Kepala</th><th>Keterangan</th><th>Status</th><th>Aksi</th></tr></thead>
                  <tbody>
                    {wilayah.map((it) => (
                      <tr key={it.id}>
                        <td><strong>{it.title}</strong></td><td>{it.subtitle}</td><td>{it.meta}</td><td>{it.visible ? 'Tampil' : 'Tersembunyi'}</td>
                        <td style={{ display: 'flex', gap: 8 }}>
                          <button type="button" className="icon-button" onClick={() => editWilayah(it)} title="Edit"><Pencil size={16} /></button>
                          <button type="button" className="icon-button" onClick={() => toggleWilayah(it.id)} title="Tampil/Sembunyi">{it.visible ? <Eye size={16} /> : <EyeOff size={16} />}</button>
                          <button type="button" className="icon-button" onClick={() => removeWilayah(it.id)} title="Hapus"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
        {section === 'pengaturan' && (
          <div className="admin-panel" style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <HardDrive size={18} />
              <strong>Storage Cloudflare R2 (Kuota 10 GB)</strong>
            </div>
            <p style={{ marginBottom: 10, fontSize: 14 }}>Terpakai: <strong>0,00 GB</strong> dari <strong>10 GB</strong> (belum tersambung ke API R2)</p>
            <div style={{ height: 10, borderRadius: 999, background: 'rgba(128,128,128,0.2)', overflow: 'hidden' }}>
              <div style={{ width: '2%', height: '100%', background: 'var(--accent, #2e7d32)' }} />
            </div>
          </div>
        )}
      </>
    );
  }

  const cfg = listConfigs[section] || listConfigs.data;
  
  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (isImageUpload && !subtitle) {
       alert('Silakan pilih gambar terlebih dahulu.');
       return;
    }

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
      <div className="admin-heading"><div><span className="eyebrow">PENGELOLAAN DESA</span><h1>{cfg.title}</h1><p>{cfg.desc}</p></div></div>
      <div className="admin-panel" style={{ marginBottom: 20 }}>
        <form className="form-grid" onSubmit={addItem}>
          <label>{cfg.labelTitle}
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={`Masukkan ${cfg.labelTitle.toLowerCase()}`} required />
          </label>

          {isImageUpload ? (
            <div>
              <label style={{ display: 'block', marginBottom: '8px' }}>{cfg.labelSub}</label>
              
              {/* Area Upload & Preview */}
              <div 
                style={{ 
                  padding: '15px', 
                  border: '2px dashed var(--border)', 
                  borderRadius: '8px', 
                  textAlign: 'center', 
                  background: 'var(--surface-2)',
                  cursor: 'pointer',
                  position: 'relative'
                }}
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={fileInputRef}
                  onChange={handleFileUpload} 
                  style={{ display: 'none' }} 
                />
                
                {!subtitle ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <Upload size={24} style={{ color: 'var(--primary-2)' }} />
                    <span style={{ fontSize: '13px', fontWeight: 'bold' }}>Klik untuk Pilih Gambar</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Maksimal 2MB (JPG/PNG)</span>
                  </div>
                ) : (
                  <div style={{ position: 'relative', display: 'inline-block' }} onClick={(e) => e.stopPropagation()}>
                    <img src={subtitle} alt="Preview" style={{ maxHeight: '120px', borderRadius: '8px', objectFit: 'cover' }} />
                    
                    {/* Tombol X */}
                    <button
                      type="button"
                      onClick={() => setSubtitle('')}
                      style={{
                        position: 'absolute',
                        top: '-8px',
                        right: '-8px',
                        background: 'var(--danger)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '24px',
                        height: '24px',
                        display: 'grid',
                        placeItems: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                      }}
                      title="Hapus Gambar"
                    >
                      <X size={14} />
                    </button>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '10px' }}>Klik kotak untuk mengganti gambar</div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <label>
              {cfg.labelSub}
              <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder={`Masukkan ${cfg.labelSub.toLowerCase()}`} />
            </label>
          )}

          <label>{cfg.labelMeta}
            <input type="text" value={meta} onChange={(e) => setMeta(e.target.value)} placeholder={`Masukkan ${cfg.labelMeta.toLowerCase()}`} />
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
                {isImageUpload && <th>Foto</th>}
                {!isImageUpload && <th>{cfg.labelSub}</th>}
                <th>{cfg.labelMeta}</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id}>
                  <td data-label={cfg.labelTitle}><strong>{it.title}</strong></td>
                  
                  {isImageUpload ? (
                    <td data-label="Foto">
                      {it.subtitle ? (
                        <img src={it.subtitle} alt={it.title} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                      ) : (
                        <ImageIcon size={20} className="muted" />
                      )}
                    </td>
                  ) : (
                    <td data-label={cfg.labelSub}>{it.subtitle}</td>
                  )}

                  <td data-label={cfg.labelMeta}>{it.meta}</td>
                  <td data-label="Status">{it.visible ? 'Tampil' : 'Tersembunyi'}</td>
                  <td data-label="Aksi" style={{ display: 'flex', gap: 8 }}>
                    <button type="button" className="icon-button" onClick={() => editItem(it)} title="Edit"><Pencil size={16} /></button>
                    <button type="button" className="icon-button" onClick={() => toggleItem(it.id)} title="Tampil/Sembunyi">{it.visible ? <Eye size={16} /> : <EyeOff size={16} />}</button>
                    <button type="button" className="icon-button" onClick={() => removeItem(it.id)} title="Hapus"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={isImageUpload ? 6 : 5} style={{ textAlign: 'center', padding: '30px' }} className="muted">Belum ada data.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}