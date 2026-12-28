import BlokEditor from '@/components/BlokEditor';
import ListEditor from '@/components/ListEditor';
import SettingsForm from '@/components/SettingsForm';
import { defaultBatas, defaultLembaga, defaultMisi, defaultWilayah, profilDefaults } from '@/lib/content';

export default function ProfilAdmin() {
  return (
    <>
      <div className="admin-heading"><div><span className="eyebrow">PENGELOLAAN KELURAHAN</span><h1>Profil Kelurahan</h1><p>Semua teks di halaman Profil Kelurahan bisa diubah dari sini.</p></div></div>
      <SettingsForm section="profil" title="Identitas dan Judul Halaman" defaults={profilDefaults} fields={[
        { key: 'heroTitle', label: 'Judul halaman', placeholder: 'Profil Kelurahan Gunung Lingai' },
        { key: 'heroEyebrow', label: 'Teks kecil di atas judul' },
        { key: 'heroDesc', label: 'Kalimat pembuka halaman', area: true },
      ]} />
      <SettingsForm section="profil" title="Sejarah" defaults={profilDefaults} fields={[
        { key: 'sejarah', label: 'Sejarah Kelurahan', area: true, rows: 8, hint: 'Pisahkan paragraf dengan satu baris kosong.' },
      ]} />
      <SettingsForm section="profil" title="Visi" defaults={profilDefaults} fields={[{ key: 'visi', label: 'Visi Kelurahan', area: true }]} />
      <ListEditor section="misi" defaults={defaultMisi} labels={{ heading: 'Misi (bisa ditambah atau dikurangi)', noun: 'Misi', title: 'Isi misi', titleArea: true }} />
      <SettingsForm section="profil" title="Letak dan Peta Wilayah" defaults={profilDefaults} fields={[
        { key: 'luas', label: 'Luas wilayah', placeholder: '± 530 Ha' },
        { key: 'petaQuery', label: 'Lokasi untuk peta', placeholder: 'Gunung Lingai, Sungai Pinang, Samarinda', hint: 'Isi nama tempat atau alamat, bukan link pendek.' },
      ]} />
      <ListEditor section="batas" defaults={defaultBatas} labels={{ heading: 'Batas Wilayah', noun: 'Batas', title: 'Arah (contoh: Utara)', subtitle: 'Berbatasan dengan' }} />
      <SettingsForm section="profil" title="Struktur Pemerintahan" defaults={profilDefaults} fields={[
        { key: 'strukturEyebrow', label: 'Teks kecil di atas judul' },
        { key: 'strukturTitle', label: 'Judul bagian' },
        { key: 'strukturFoto', label: 'Link Google Drive foto bagan struktur', placeholder: 'https://drive.google.com/...', hint: 'Atur akses Drive ke "siapa saja yang punya link". Kosongkan untuk memakai gambar contoh.' },
        { key: 'strukturCaption', label: 'Keterangan di bawah foto', area: true },
      ]} />
      <ListEditor section="lembaga" defaults={defaultLembaga} labels={{ heading: 'BPD dan Lembaga Kemasyarakatan', noun: 'Lembaga', title: 'Nama lembaga', subtitle: 'Penjelasan singkat', subtitleArea: true }} />
      <SettingsForm section="profil" title="Judul Daftar Lingkungan" defaults={profilDefaults} fields={[{ key: 'wilayahTitle', label: 'Judul bagian lingkungan' }]} />
      <ListEditor section="wilayah" defaults={defaultWilayah} labels={{ heading: 'Lingkungan di Kelurahan', hint: 'Daftar ini tampil di bagian bawah halaman Profil. Sembunyikan semua jika tidak diperlukan.', noun: 'Lingkungan', title: 'Nama lingkungan', subtitle: 'Ketua', meta: 'Keterangan (KK / RT)' }} />
      <BlokEditor page="profil" />
    </>
  );
}
