import BlokRender from '@/components/BlokRender';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Layers } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { getBerita } from '@/lib/db';
import { getHome, getMenu, getPilar } from '@/lib/content';


export default function Home() {
  const beritaList = getBerita().slice(0, 4);
  const cfg = getHome();
  const pillars = getPilar();
  const quickMenus = getMenu();

  return (
    <div>
      <section className="hero">
        <div className="container">
          <Reveal>
            <div className="hero-card liquid-panel">
              <div className="hero-content">
                <span className="eyebrow">KELURAHAN GUNUNG LINGAI • KEC. SUNGAI PINANG</span>
                <h1>
                  {cfg.heroTitle} <em>{cfg.heroHighlight}</em>
                </h1>
                <p className="hero-subtitle">
                  {cfg.heroSubtitle}
                </p>
                <div className="hero-actions">
                  <Link to="/umkm" className="flip-button">
                    <span className="flip-face flip-front">Jelajahi UMKM</span>
                    <span className="flip-face flip-back">Buka Katalog</span>
                  </Link>
                  <Link to="/berita" className="flip-button flip-secondary">
                    <span className="flip-face flip-front">Berita Ekonomi</span>
                    <span className="flip-face flip-back">Lihat Kegiatan</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">{cfg.pilarEyebrow}</span>
                <h2>{cfg.pilarTitle}</h2>
              </div>
              <p>{cfg.pilarDesc}</p>
            </div>
          </Reveal>
          <div className="menu-grid">
            {pillars.map((item, idx) => {
              return (
                <Reveal key={item.id} delay={idx * 70}>
                  <Link to={item.meta || '/umkm'} className="menu-card">
                    <Layers size={24} />
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.subtitle}</p>
                    </div>
                    <span className="arrow"><ArrowRight size={18} /></span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">{cfg.menuEyebrow}</span>
                <h2>{cfg.menuTitle}</h2>
              </div>
            </div>
          </Reveal>
          <div className="menu-grid">
            {quickMenus.map((item, idx) => {
              return (
                <Reveal key={item.id} delay={idx * 60}>
                  <Link to={item.meta || '/'} className="menu-card">
                    <Layers size={22} />
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.subtitle}</p>
                    </div>
                    <span className="arrow"><ArrowRight size={18} /></span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">{cfg.beritaEyebrow}</span>
                <h2>{cfg.beritaTitle}</h2>
              </div>
              <Link to="/berita" className="text-link">
                Semua Berita <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div
            className="content-card liquid-panel"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '20px',
              alignItems: 'start',
            }}
          >
            {beritaList[0] && (
              <Link
                to={`/berita/${beritaList[0].id}`}
                className="umkm-card"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <div style={{ position: 'relative' }}>
                  <img
                    src={beritaList[0].image}
                    alt={beritaList[0].title}
                    style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    className="badge"
                    style={{ position: 'absolute', bottom: '12px', left: '12px', background: 'var(--primary-2)', color: '#fff' }}
                  >
                    <Calendar size={13} /> {beritaList[0].date}
                  </span>
                </div>
                <div className="umkm-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span className="eyebrow">{beritaList[0].category}</span>
                  <h3 style={{ fontSize: '1.25rem', lineHeight: 1.35 }}>{beritaList[0].title}</h3>
                  <p style={{ flex: 1 }}>{beritaList[0].summary}</p>
                  <div className="umkm-footer">
                    <span className="text-link">
                      Baca Selengkapnya <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {beritaList.slice(1).map((item) => (
                <Link
                  key={item.id}
                  to={`/berita/${item.id}`}
                  className="doc-row"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    textAlign: 'left',
                    width: '100%',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '96px', height: '68px', objectFit: 'cover', borderRadius: '10px', flexShrink: 0 }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <span style={{ fontSize: '0.78rem', opacity: 0.75, display: 'block', marginBottom: '2px' }}>
                      {item.date} • {item.category}
                    </span>
                    <strong style={{ display: 'block', fontSize: '0.96rem', lineHeight: 1.3 }}>{item.title}</strong>
                    <span
                      style={{
                        fontSize: '0.82rem',
                        opacity: 0.8,
                        display: '-webkit-box',
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {item.summary}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <BlokRender page="beranda" />
    </div>
  );
}
