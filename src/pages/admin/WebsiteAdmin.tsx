import AdminGrid, { Tile } from '@/components/AdminGrid';
import SettingsForm from '@/components/SettingsForm';
import FooterLinksEditor from '@/components/FooterLinksEditor';
import { webDefaults } from '@/lib/content';

export default function WebsiteAdmin() {
  return (
    <>
      <div className="admin-heading"><div><span className="eyebrow">PENGELOLAAN KELURAHAN</span><h1>Pengaturan Website</h1><p>Logo, nama di navbar atas, dan footer. Nama di pojok kiri atas dan footer selalu sama.</p></div></div>
<AdminGrid>
<Tile id="logo" title="Logo" desc="Gambar logo yang tampil di bagian atas dan bawah website.">
      <SettingsForm section="website" title="Logo" defaults={webDefaults} fields={[
        { key: 'logo', label: 'Link Google Drive logo', placeholder: 'https://drive.google.com/...', hint: 'Ukuran: 512 x 512 piksel (persegi), PNG latar transparan, di bawah 200 KB. Atur akses Drive ke "siapa saja yang punya link". Kosongkan untuk memakai ikon daun.' },
      ]} />
</Tile>
<Tile id="navbar" title="Navbar" desc="Nama website dan keterangan kecil di menu bagian atas.">
      <SettingsForm section="website" title="Navbar dan Nama Website" defaults={webDefaults} fields={[
        { key: 'brandName', label: 'Nama website (tebal)', placeholder: 'Portal Ekonomi Gunung Lingai' },
        { key: 'brandSub', label: 'Teks kecil di bawah nama', placeholder: 'Kelurahan Gunung Lingai • Samarinda' },
      ]} />
</Tile>
<Tile id="footer" title="Footer" desc="Teks penjelasan di bagian paling bawah website.">
      <SettingsForm section="website" title="Footer" defaults={webDefaults} fields={[
        { key: 'footerDesc', label: 'Deskripsi di bawah nama', area: true, rows: 4 },
        { key: 'footerCol1', label: 'Judul kolom menu 1' },
        { key: 'footerCol2', label: 'Judul kolom menu 2' },
        { key: 'footerAlamat', label: 'Alamat di kolom menu 2 (Kelurahan, Kecamatan, Kota)', area: true },
        { key: 'copyright', label: 'Teks hak cipta (kiri bawah)', hint: 'Tulisan "Dibuat oleh KKN 53" dan bagian Pengembang tidak bisa diubah dari sini.' },
        { key: 'footerRight', label: 'Teks kanan bawah' },
      ]} />
</Tile>
<Tile id="menu" title="Menu Footer" desc="Daftar link di bagian bawah website. Bisa ditambah, diubah, atau dihapus.">
      <FooterLinksEditor col={1} heading="Menu Kolom 1" />
      <FooterLinksEditor col={2} heading="Menu Kolom 2" />
</Tile>
</AdminGrid>
    </>
  );
}
