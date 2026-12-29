import AdminGrid, { Tile } from '@/components/AdminGrid';
import SettingsForm from '@/components/SettingsForm';
import { kontakDefaults } from '@/lib/content';

export default function KontakAdmin() {
  return (
    <>
      <div className="admin-heading"><div><span className="eyebrow">PENGELOLAAN KELURAHAN</span><h1>Kontak</h1><p>Judul website dan semua kontak resmi kelurahan. Tampil di halaman Kontak dan bagian bawah website.</p></div></div>
<AdminGrid>
<Tile id="judul" title="Judul Halaman" desc="Teks di bagian atas halaman Kontak.">
      <SettingsForm section="pengaturan" title="Identitas dan Judul Halaman" defaults={kontakDefaults} fields={[{ key: 'heroEyebrow', label: 'Teks kecil di atas judul' }, { key: 'heroTitle', label: 'Judul halaman' }, { key: 'heroDesc', label: 'Kalimat pembuka halaman', area: true }]} />
</Tile>
<Tile id="website" title="Identitas Website" desc="Judul yang muncul di tab browser dan identitas website.">
      <SettingsForm section="pengaturan" title="Identitas Website" defaults={kontakDefaults} fields={[
        { key: 'judul', label: 'Judul tab browser', placeholder: 'Portal Ekonomi Gunung Lingai' },
      ]} />
</Tile>
<Tile id="resmi" title="Kontak Resmi" desc="Alamat, telepon, WhatsApp, email, jam pelayanan, dan peta kantor kelurahan.">
      <SettingsForm section="pengaturan" title="Kontak Resmi" defaults={kontakDefaults} fields={[
        { key: 'alamat', label: 'Alamat kantor', area: true },
        { key: 'telepon', label: 'Telepon', placeholder: '(0541) 123456' },
        { key: 'whatsapp', label: 'WhatsApp', placeholder: '0812-3456-7890' },
        { key: 'email', label: 'Email', placeholder: 'halo@kelurahan.id' },
        { key: 'jam', label: 'Jam pelayanan', placeholder: 'Senin–Kamis, 08.00–15.00 WITA' },
        { key: 'mapJudul', label: 'Judul bagian peta' },
        { key: 'mapsLink', label: 'Link direct Google Maps (tombol Buka Maps)', placeholder: 'https://maps.app.goo.gl/...' },
        { key: 'petaQuery', label: 'Lokasi kantor untuk peta', hint: 'Isi nama tempat atau alamat, bukan link pendek.' },
      ]} />
</Tile>
</AdminGrid>
    </>
  );
}
