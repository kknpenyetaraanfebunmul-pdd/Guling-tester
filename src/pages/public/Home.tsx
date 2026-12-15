import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, ChevronRight, FileCheck2, Landmark, Leaf, MapPin, ShieldCheck, Users, Wheat } from 'lucide-react';
import { Link } from 'react-router-dom';
import IntroLoader from '@/components/IntroLoader';
import HeroRotator from '@/components/HeroRotator';
import FlipButton from '@/components/FlipButton';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import { villageOfficials } from '@/lib/mockData';
import { listAgenda } from '@/lib/db';
import type { Agenda } from '@/lib/types';

const menu = [
  { icon: Landmark, title: 'Profil Desa', text: 'Kenali sejarah dan arah pembangunan desa.', to: '/profil' },
  { icon: Users, title: 'Data Desa', text: 'Lihat data penduduk dan informasi wilayah.', to: '/data' },
  { icon: ShieldCheck, title: 'Transparansi', text: 'Akses anggaran dan dokumen publik.', to: '/transparansi' },
  { icon: FileCheck2, title: 'Layanan', text: 'Urus kebutuhan administrasi dengan mudah.', to: '/layanan' },
  { icon: Wheat, title: 'Ekonomi & UMKM', text: 'Dukung produk unggulan warga.', to: '/umkm' },
  { icon: CalendarDays, title: 'Agenda & Galeri', text: 'Ikuti kegiatan dan cerita dari desa.', to: '/agenda' }
];

const stats = [
  ['Jumlah Penduduk', 4820], 
  ['Kepala Keluarga', 1390], 
  ['Dusun', 6], 
  ['RT', 18], 
  ['RW', 6]
];

export default function Home() {
  const [agendas, setAgendas] = useState<Agenda[]>([]);

  useEffect(() => {
    listAgenda().then((data) => {
      setAgendas(data.filter((a) => a.status === 'Tampil'));
    });
  }, []);

  return (
    <>
      <IntroLoader />
      
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <div className="hero-card liquid-panel">
            <div className="hero-content">
              <h1><HeroRotator /><br /><em>Dalam satu ruang.</em></h1>
              <p className="hero-subtitle">Informasi, layanan, dan cerita warga Kelurahan Gunung Lingai yang terbuka untuk semua.</p>
              <div className="hero-actions">
                <FlipButton to="/layanan">Ajukan Layanan</FlipButton>
                <FlipButton to="/agenda" secondary>Lihat Agenda</FlipButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <div className="container">
        <Reveal>
          <div className="stats-strip">
            {stats.map(([label, value]) => (
              <div className="stat-item" key={String(label)}>
                <strong><CountUp value={Number(value)} /></strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* MENU SECTION */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">JELAJAHI DESA</span>
              <h2>Semua yang Anda cari, lebih dekat.</h2>
            </div>
            <p>Satu tempat untuk mengenal desa, mengurus layanan, dan ikut bergerak bersama.</p>
          </div>
          <div className="menu-grid">
            {menu.map(({ icon: Icon, title, text, to }, index) => (
              <Reveal key={title} delay={index * 80}>
                <Link to={to} className="menu-card liquid-panel">
                  <Icon size={25} />
                  <div>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                  <ChevronRight className="arrow" size={18} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AGENDA SECTION */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">JANGAN LEWATKAN</span>
              <h2>Agenda terdekat</h2>
            </div>
            <Link to="/agenda" className="text-link">Lihat semua <ArrowRight size={16} /></Link>
          </div>
          <div className="agenda-grid">
            {agendas.slice(0, 3).map((agenda, index) => {
              const date = new Date(agenda.start);
              return (
                <Reveal key={agenda.id} delay={index * 80}>
                  <article className="agenda-card">
                    <div className="date-box">
                      <strong>{date.getDate()}</strong>
                      <span>{date.toLocaleDateString('id-ID', { month: 'short' })}</span>
                    </div>
                    <div>
                      <span className="eyebrow">{agenda.category}</span>
                      <h3>{agenda.title}</h3>
                      <p><MapPin size={13} style={{ verticalAlign: 'middle' }} /> {agenda.location}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          {agendas.length === 0 && (
             <p className="muted" style={{ marginTop: 16 }}>Belum ada agenda terdekat saat ini.</p>
          )}
        </div>
      </section>

      {/* STEPS SECTION */}
      <section className="section steps-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">LAYANAN TANPA RIBET</span>
              <h2>Langkah layanan dalam 4 langkah</h2>
            </div>
          </div>
          <div className="steps">
            {[
              ['01','Pilih Layanan','Temukan layanan sesuai kebutuhan Anda.'],
              ['02','Isi Formulir','Lengkapi data dengan jelas dan benar.'],
              ['03','Unggah Berkas','Siapkan dokumen pendukung yang diminta.'],
              ['04','Ambil Surat','Terima kabar saat surat siap diambil.']
            ].map(([number,title,text]) => (
              <Reveal key={number}>
                <div className="step">
                  <div className="step-number">{number}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIALS SECTION */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">PELAYANAN WARGA</span>
              <h2>Perangkat desa siap membantu.</h2>
            </div>
          </div>
          <div className="official-grid">
            {villageOfficials.map((official, index) => (
              <Reveal key={official.name} delay={index * 80}>
                <article className="official-card">
                  <div className="official-avatar">{official.initials}</div>
                  <h3>{official.name}</h3>
                  <p>{official.role}</p>
                  <a href="tel:+62274123456">Hubungi</a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTES SECTION */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CERITA WARGA</span>
              <h2>Suara Warga</h2>
            </div>
          </div>
          <div className="quote-grid">
            {[
              ['“Layanan surat sekarang lebih jelas dan cepat. Saya tidak perlu bingung lagi.”','Rina, Dusun Krajan'],
              ['“Informasi agenda desa mudah ditemukan. Kami jadi lebih sering ikut kegiatan.”','Doni, Dusun Sumberrejo'],
              ['“Produk UMKM warga semakin dikenal. Semoga terus berkembang.”','Maya, Dusun Tegalrejo']
            ].map(([quote,author], index) => (
              <Reveal key={author} delay={index * 80}>
                <article className="quote-card">
                  <blockquote>{quote}</blockquote>
                  <cite>{author}</cite>
                  <p className="example-note">Contoh, akan diganti dengan testimoni yang sudah mendapat izin.</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Punya aspirasi atau keluhan?</h2>
            <p>Suara Anda membantu Kelurahan Gunung Lingai tumbuh lebih baik.</p>
          </div>
          <FlipButton to="/layanan#pengaduan" secondary>Sampaikan Aspirasi</FlipButton>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="public-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="brand">
                <span className="brand-mark"><Leaf size={18} /></span>
                <span>
                  <strong>Kelurahan Gunung Lingai</strong>
                  <small>Ruang tumbuh bersama</small>
                </span>
              </Link>
              <p>Portal informasi dan layanan resmi Pemerintah Kelurahan Gunung Lingai.</p>
            </div>
            <div className="footer-col">
              <h3>Jelajahi</h3>
              <Link to="/">Beranda</Link>
              {menu.slice(0, 4).map((item) => (
                <Link key={item.to} to={item.to}>{item.title}</Link>
              ))}
            </div>
            <div className="footer-col">
              <h3>Informasi</h3>
              <Link to="/agenda">Agenda</Link>
              <Link to="/galeri">Galeri</Link>
              <Link to="/kontak">Kontak</Link>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            </div>
            <div className="footer-col">
              <h3>Hubungi</h3>
              <p>Jl. Raya Gunung Lingai No. 1<br />Kec. Sukamakmur, Jawa Tengah</p>
              <p>(0274) 123456<br />WhatsApp 0812 3456 7890</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Pemerintah Kelurahan Gunung Lingai</span>
            <span>Terbuka · Melayani · Bersama</span>
          </div>
        </div>
      </footer>
    </>
  );
}