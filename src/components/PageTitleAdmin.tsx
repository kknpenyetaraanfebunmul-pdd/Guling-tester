import SettingsForm from '@/components/SettingsForm';
import { beritaPageDefaults, ppidPageDefaults, skmouPageDefaults, umkmPageDefaults } from '@/lib/content';

type Page = 'berita' | 'ppid' | 'skmou' | 'umkm';
const cfg = {
  berita: { section: 'page-berita', defaults: beritaPageDefaults, fields: [
    { key: 'eyebrow', label: 'Teks kecil di atas judul' }, { key: 'title', label: 'Judul halaman' }, { key: 'desc', label: 'Kalimat di bawah judul', area: true }] },
  ppid: { section: 'page-ppid', defaults: ppidPageDefaults, fields: [
    { key: 'eyebrow', label: 'Teks kecil di atas judul' }, { key: 'title', label: 'Judul halaman' }, { key: 'desc', label: 'Kalimat di bawah judul', area: true },
    { key: 'listEyebrow', label: 'Teks kecil bagian dokumen' }, { key: 'listTitle', label: 'Judul bagian dokumen' }] },
  skmou: { section: 'page-skmou', defaults: skmouPageDefaults, fields: [
    { key: 'eyebrow', label: 'Teks kecil di atas judul' }, { key: 'title', label: 'Judul halaman' }, { key: 'desc', label: 'Kalimat di bawah judul', area: true },
    { key: 'mouEyebrow', label: 'Bagian 1: teks kecil' }, { key: 'mouTitle', label: 'Bagian 1: judul (MOU)' },
    { key: 'skEyebrow', label: 'Bagian 2: teks kecil' }, { key: 'skTitle', label: 'Bagian 2: judul (SK)' }] },
  umkm: { section: 'page-umkm', defaults: umkmPageDefaults, fields: [
    { key: 'eyebrow', label: 'Teks kecil di atas judul' }, { key: 'title', label: 'Judul halaman' }, { key: 'desc', label: 'Kalimat di bawah judul (pilih wilayah RT sampai pesanan)', area: true },
    { key: 'petaEyebrow', label: 'Teks kecil bagian peta RT' }, { key: 'katalogEyebrow', label: 'Teks kecil bagian katalog' }, { key: 'katalogAllTitle', label: 'Judul katalog (semua RT)' },
    { key: 'dokEyebrow', label: 'Teks kecil bagian dokumentasi' }, { key: 'dokTitle', label: 'Judul dokumentasi' }] },
} as const;

export default function PageTitleAdmin({ page }: { page: Page }) {
  const c = cfg[page];
  return <SettingsForm section={c.section} title="Identitas dan Judul Halaman" defaults={c.defaults} fields={[...c.fields]} />;
}
