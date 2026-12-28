import BlokEditor from '@/components/BlokEditor';
import { CalendarDays, FileCheck2, Store, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '@/components/StatCard';
import ListEditor from '@/components/ListEditor';
import SettingsForm from '@/components/SettingsForm';
import { defaultMenu, defaultPilar, homeDefaults } from '@/lib/content';
import { getBerita } from '@/lib/db';
import { documents, umkms } from '@/lib/mockData';

export default function Beranda() {
  const beritaList = getBerita();

  const hour = new Date().getHours();
  const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : 'Selamat sore';

  return (
    <>
      <div className="admin-heading">
        <div>
          <span className="eyebrow">{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()}</span>
          <h1>{greeting}, Admin.</h1>
          <p>Ringkasan Portal Ekonomi Rakyat & Transparansi Kelurahan Gunung Lingai.</p>
        </div>
      </div>

      <div className="admin-stats">
        <StatCard label="Dokumen PPID & SK/MOU" value={String(documents.length)} icon={FileCheck2} tone="green" />
        <StatCard label="Berita Ekonomi" value={String(beritaList.length)} icon={CalendarDays} tone="blue" />
        <StatCard label="Unit UMKM per RT" value={String(umkms.length)} icon={Store} tone="orange" />
      </div>

      <SettingsForm section="beranda" title="Teks Utama Beranda" defaults={homeDefaults} fields={[
        { key: 'heroTitle', label: 'Judul Utama' }, { key: 'heroHighlight', label: 'Teks Sorotan (Hijau)' },
        { key: 'heroSubtitle', label: 'Subjudul / Deskripsi', area: true },
      ]} />
      <SettingsForm section="beranda" title="Bagian 3 Pilar: Judul" defaults={homeDefaults} fields={[
        { key: 'pilarEyebrow', label: 'Teks kecil di atas judul' }, { key: 'pilarTitle', label: 'Judul bagian' }, { key: 'pilarDesc', label: 'Penjelasan', area: true },
      ]} />
      <ListEditor section="pilar" defaults={defaultPilar} labels={{ heading: 'Isi 3 Pilar (bisa ditambah)', noun: 'Pilar', title: 'Judul pilar', subtitle: 'Penjelasan', subtitleArea: true, meta: 'Tujuan link (contoh: /umkm)' }} />
      <SettingsForm section="beranda" title="Bagian Akses Cepat: Judul" defaults={homeDefaults} fields={[
        { key: 'menuEyebrow', label: 'Teks kecil di atas judul' }, { key: 'menuTitle', label: 'Judul bagian' },
      ]} />
      <ListEditor section="menu" defaults={defaultMenu} labels={{ heading: 'Kartu Akses Cepat', noun: 'Kartu', title: 'Judul kartu', subtitle: 'Penjelasan', subtitleArea: true, meta: 'Tujuan link (contoh: /profil)' }} />
      <SettingsForm section="beranda" title="Bagian Berita Terkini: Judul" defaults={homeDefaults} fields={[
        { key: 'beritaEyebrow', label: 'Teks kecil di atas judul' }, { key: 'beritaTitle', label: 'Judul bagian' },
      ]} />

      <div className="admin-panels">
        <section className="admin-panel">
          <div className="panel-heading">
            <h2>Berita Ekonomi Terbaru</h2>
            <Link to="/admin/agenda">Kelola berita <ArrowRight size={13} /></Link>
          </div>
          <div className="panel-body compact-list">
            {beritaList.slice(0, 3).map((b) => (
              <div className="compact-row" key={b.id}>
                <div>
                  <strong>{b.title}</strong>
                  <small>{b.date} · {b.category}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-panel">
          <div className="panel-heading">
            <h2>Katalog UMKM per RT</h2>
            <Link to="/admin/umkm">Kelola UMKM <ArrowRight size={13} /></Link>
          </div>
          <div className="panel-body compact-list">
            {umkms.slice(0, 3).map((u) => (
              <div className="compact-row" key={u.id}>
                <div>
                  <strong>{u.name}</strong>
                  <small>{u.rt} · {u.entityType} · {u.seller}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <BlokEditor page="beranda" />
    </>
  );
}
