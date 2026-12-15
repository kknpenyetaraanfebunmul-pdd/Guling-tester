import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { villageOfficials } from '@/lib/mockData';
import { getAdminList, getAdminSettings } from '@/lib/db';

const defaultWilayah = [
  { id: 'w1', title: 'Lingkungan Gunung Lingai Indah', subtitle: 'Ketua: Pak Ahmad', meta: '420 KK · 6 RT', visible: true },
  { id: 'w2', title: 'Lingkungan Sungai Pinang', subtitle: 'Ketua: Pak Hendra', meta: '310 KK · 4 RT', visible: true },
  { id: 'w3', title: 'Lingkungan Bukit Sejahtera', subtitle: 'Ketua: Bu Rina', meta: '280 KK · 4 RT', visible: true },
];

export default function Profil() { 
  const profil = getAdminSettings('profil', { nama: 'Kelurahan Gunung Lingai', kepala: 'Budi Santoso', visi: '“Gunung Lingai yang mandiri, terbuka, dan sejahtera.”', misi: 'Pelayanan publik yang ramah' }); 
  const wilayah = getAdminList('wilayah', defaultWilayah).filter((w) => w.visible); 
  
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">TENTANG DESA</span>
          <h1>Profil {profil.nama}</h1>
          <p>Mengenal lebih dekat {profil.nama}, sejarahnya, dan orang-orang yang mengabdi di dalamnya.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="content-grid">
            <Reveal>
              <article className="content-card prose">
                <h2>Sejarah</h2>
                <p>{profil.nama} berdiri sebagai wilayah yang tumbuh dari semangat gotong royong warga. Sejak awal, kehidupan masyarakat berpusat pada potensi alam dan kearifan lokal yang mempertemukan banyak keluarga.</p>
                <p>Hari ini, {profil.nama} terus bergerak menjaga tradisi sambil membuka ruang baru untuk pelayanan publik, usaha warga, dan generasi muda.</p>
              </article>
            </Reveal>
            <Reveal delay={80}>
              <article className="content-card">
                <h2>Visi dan Misi</h2>
                <p><strong>Visi</strong><br />{profil.visi}</p>
                <p style={{ marginTop: 16 }}><strong>Misi</strong></p>
                <ul className="boundary-list">
                  <li><span>01</span><strong>{profil.misi}</strong></li>
                  <li><span>02</span><strong>Ekonomi warga yang bertumbuh</strong></li>
                  <li><span>03</span><strong>Lingkungan yang terjaga</strong></li>
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WILAYAH</span>
              <h2>Letak dan batas</h2>
            </div>
          </div>
          <div className="content-grid">
            <Reveal>
              <article className="content-card">
                {/* Batas wilayah diperbarui sesuai lokasi asli Samarinda */}
                <ul className="boundary-list">
                  <li><span>Utara</span><strong>Kelurahan Temindung Permai</strong></li>
                  <li><span>Selatan</span><strong>Kelurahan Bandara</strong></li>
                  <li><span>Timur</span><strong>Kelurahan Sungai Pinang Dalam</strong></li>
                  <li><span>Barat</span><strong>Kelurahan Air Putih</strong></li>
                  <li><span>Luas wilayah</span><strong>± 530 Ha</strong></li>
                </ul>
              </article>
            </Reveal>
            
            {/* Google Maps Iframe */}
            <Reveal delay={80}>
              <div style={{ borderRadius: '12px', overflow: 'hidden', minHeight: '290px', border: '1px solid var(--border)' }}>
                <iframe
                  src="https://maps.google.com/maps?q=Gunung%20Lingai,%20Sungai%20Pinang,%20Samarinda&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '290px', display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta Wilayah Gunung Lingai"
                />
              </div>
            </Reveal>
            
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">PEMERINTAHAN</span>
              <h2>Struktur Pemerintahan</h2>
            </div>
          </div>
          <div className="official-list">
            {villageOfficials.map((official, index) => (
              <Reveal key={official.name} delay={index * 80}>
                <article className="official-card">
                  <div className="official-avatar">{official.initials}</div>
                  <h3>{official.name}</h3>
                  <p>{official.role}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">LEMBAGA DESA</span>
              <h2>BPD dan Lembaga Kemasyarakatan</h2>
            </div>
          </div>
          <div className="institution-list">
            {[
              ['BPD Kelurahan Gunung Lingai','Badan permusyawaratan yang menjadi ruang perwakilan dan pengawasan warga.'],
              ['PKK','Menggerakkan keluarga untuk kesehatan, pendidikan, dan kesejahteraan.'],
              ['Karang Taruna','Ruang tumbuh pemuda melalui kegiatan sosial, olahraga, dan kreativitas.'],
              ['LPM dan Posyandu','Mendukung pembangunan lingkungan serta kesehatan ibu dan anak.']
            ].map(([title,text], index) => (
              <Reveal key={title} delay={index * 80}>
                <div className="institution-item">
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WILAYAH ANAK</span>
              <h2>Desa &amp; Lingkungan di {profil.nama}</h2>
            </div>
          </div>
          <div className="institution-list">
            {wilayah.map((w, index) => (
              <Reveal key={w.id} delay={index * 80}>
                <div className="institution-item">
                  <strong>{w.title}</strong>
                  <p>{w.subtitle}{w.meta ? ` · ${w.meta}` : ''}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: 80 }}>
        <Link to="/kontak" className="text-link">Hubungi perangkat desa <ArrowRight size={16} /></Link>
      </div>
    </>
  ); 
}