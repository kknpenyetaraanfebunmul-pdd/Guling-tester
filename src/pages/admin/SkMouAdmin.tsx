import AdminGrid, { Tile } from '@/components/AdminGrid';
import { useState } from 'react';
import SettingsForm from '@/components/SettingsForm';
import Placeholder from '@/pages/admin/Placeholder';
import { skmouDefaults } from '@/lib/content';

export default function SkMouAdmin() {
  const [tab, setTab] = useState<'mou' | 'sk'>('mou');
  return (
    <>
      <div className="admin-heading"><div><span className="eyebrow">PENGELOLAAN KELURAHAN</span><h1>SK & MOU</h1><p>Atur judul halaman dan judul bagian, lalu pilih isian MOU atau SK untuk mengelola dokumen.</p></div></div>
<AdminGrid>
<Tile id="judul" title="Judul Halaman" desc="Judul halaman SK & MOU, termasuk judul bagian MOU dan bagian SK.">
      <SettingsForm section="halaman-skmou" title="Identitas dan Judul Halaman" defaults={skmouDefaults} fields={[{ key: 'heroEyebrow', label: 'Teks kecil di atas judul' }, { key: 'heroTitle', label: 'Judul halaman' }, { key: 'heroDesc', label: 'Kalimat pembuka halaman', area: true }]} />
      <SettingsForm section="halaman-skmou" title="Judul Bagian 1 (MOU)" defaults={skmouDefaults} fields={[{ key: 'mouEyebrow', label: 'Teks kecil' }, { key: 'mouTitle', label: 'Judul bagian' }]} />
      <SettingsForm section="halaman-skmou" title="Judul Bagian 2 (SK)" defaults={skmouDefaults} fields={[{ key: 'skEyebrow', label: 'Teks kecil' }, { key: 'skTitle', label: 'Judul bagian' }]} />
</Tile>
<Tile id="dokumen" title="Isi Dokumen" desc="Menambah dan mengedit dokumen. Pilih dulu jenisnya: MOU (kerja sama) atau SK (kelembagaan).">
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {(['mou', 'sk'] as const).map((t) => (
          <button key={t} type="button" className={tab === t ? 'primary-button' : 'outline-button'} onClick={() => setTab(t)}>Isian {t.toUpperCase()}</button>
        ))}
      </div>
      <Placeholder key={tab} section={tab} embedded />
</Tile>
</AdminGrid>
    </>
  );
}
