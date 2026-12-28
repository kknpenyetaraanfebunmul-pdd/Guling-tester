import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import BlokRender from '@/components/BlokRender';
import Reveal from '@/components/Reveal';
import { toImageUrl } from '@/lib/media';
import { getAdminList } from '@/lib/db';
import { defaultBatas, defaultLembaga, defaultMisi, defaultWilayah, getProfil, mapsEmbed } from '@/lib/content';

export default function Profil() { 
  const profil = getProfil();
  const wilayah = getAdminList('wilayah', defaultWilayah).filter((w) => w.visible);
  const misi = getAdminList('misi', defaultMisi).filter((m) => m.visible);
  const batas = getAdminList('batas', defaultBatas).filter((b) => b.visible);
  const lembaga = getAdminList('lembaga', defaultLembaga).filter((l) => l.visible);
  
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{profil.heroEyebrow}</span>
          <h1>{profil.heroTitle}</h1>
          <p>{profil.heroDesc}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="content-grid">
            <Reveal>
              <article className="content-card prose">
                <h2>Sejarah</h2>
                {profil.sejarah.split(/\n\s*\n/).map((para, i) => <p key={i}>{para}</p>)}
              </article>
            </Reveal>
            <Reveal delay={80}>
              <article className="content-card">
                <h2>Visi dan Misi</h2>
                <p><strong>Visi</strong><br />{profil.visi}</p>
                <p style={{ marginTop: 16 }}><strong>Misi</strong></p>
                <ul className="boundary-list">
                  {misi.map((m, i) => <li key={m.id}><span>{String(i + 1).padStart(2, '0')}</span><strong>{m.title}</strong></li>)}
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
                <ul className="boundary-list">
                  {batas.map((b) => <li key={b.id}><span>{b.title}</span><strong>{b.subtitle}</strong></li>)}
                  <li><span>Luas wilayah</span><strong>{profil.luas}</strong></li>
                </ul>
              </article>
            </Reveal>
            
            {/* Google Maps Iframe */}
            <Reveal delay={80}>
              <div style={{ borderRadius: '12px', overflow: 'hidden', minHeight: '290px', border: '1px solid var(--border)' }}>
                <iframe
                  src={mapsEmbed(profil.petaQuery)}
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
              <span className="eyebrow">{profil.strukturEyebrow}</span>
              <h2>{profil.strukturTitle}</h2>
            </div>
          </div>
          <Reveal>
            <div className="content-card liquid-panel" style={{ padding: '16px', textAlign: 'center' }}>
              <img
                src={toImageUrl(profil.strukturFoto) || 'https://picsum.photos/seed/struktur-kelurahan/1200/680'}
                referrerPolicy="no-referrer"
                alt="Bagan Struktur Organisasi Kelurahan Gunung Lingai"
                style={{ width: '100%', maxHeight: '560px', objectFit: 'contain', borderRadius: '14px', margin: '0 auto' }}
                loading="lazy"
              />
              <p className="muted" style={{ marginTop: '12px', fontSize: '0.9rem' }}>
                {profil.strukturCaption}
              </p>
            </div>
          </Reveal>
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
            {lembaga.map((l, index) => (
              <Reveal key={l.id} delay={index * 80}>
                <div className="institution-item">
                  <strong>{l.title}</strong>
                  <p>{l.subtitle}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {wilayah.length > 0 && <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WILAYAH</span>
              <h2>{profil.wilayahTitle}</h2>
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
      </section>}

      <BlokRender page="profil" />

      <div className="container" style={{ paddingBottom: 80 }}>
        <Link to="/kontak" className="text-link">Hubungi perangkat kelurahan <ArrowRight size={16} /></Link>
      </div>
    </>
  ); 
}